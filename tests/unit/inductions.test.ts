import { test } from "node:test";
import assert from "node:assert/strict";
import { bySoonest, dueStage, dueText, inductionsHint, mergeInductions, toFolders, type Induction, type InductionGroup } from "../../src/lib/inductions";

const now = new Date(2026, 10, 26, 15, 30); // 26 Nov 2026, mid-afternoon


test("cut-offs: more than 60, 31–60, 8–30, 1–7, today or gone", () => {
  const on = (days: number) => {
    const d = new Date(2026, 10, 26 + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  assert.equal(dueStage(on(61), now), "far");
  assert.equal(dueStage(on(60), now), "60");
  assert.equal(dueStage(on(31), now), "60");
  assert.equal(dueStage(on(30), now), "30");
  assert.equal(dueStage(on(8), now), "30");
  assert.equal(dueStage(on(7), now), "7");
  assert.equal(dueStage(on(1), now), "7");
  assert.equal(dueStage(on(0), now), "gone");
  assert.equal(dueStage(on(-8), now), "gone");
  assert.equal(dueText(on(61), now), `Until ${new Date(2026, 10, 26 + 61).getDate()} Jan 2027`);
  assert.equal(dueText(on(48), now), "48 days left");
  assert.equal(dueText(on(1), now), "Tomorrow");
  assert.equal(dueText(on(0), now), "Due today");
  assert.equal(dueText(on(-1), now), "Expired 1 day ago");
  assert.equal(dueText(on(-8), now), "Expired 8 days ago");
  assert.equal(dueText(undefined, now), "No expiry");
});

const group = (id: string, code = "", expires?: string): InductionGroup => ({ id, name: id, colour: "#fff", code, expires, createdAt: 1, updatedAt: 1 });
const code = (id: string, o: Partial<Induction> = {}): Induction => ({ id, name: id, code: "X", createdAt: 1, updatedAt: 1, ...o });

test("old groups with a shared code become folders, nothing lost", () => {
  const groups = [group("mirvac", "MIR-1", "2027-01-01"), group("lend")];
  const sites = [code("a", { groupId: "mirvac", useGroup: true, code: "" }), code("b", { groupId: "mirvac", code: "OWN-2" }), code("c", { groupId: "lend", useGroup: true, code: "L-3" })];
  const out = toFolders(groups, sites, 9);
  assert.deepEqual(out.groups.map((g) => [g.id, g.code, g.expires]), [["mirvac", "", undefined]]);
  assert.deepEqual(
    out.sites.map((s) => [s.id, s.name, s.groupId, s.code, s.expires, s.useGroup]),
    [
      ["a", "a", "mirvac", "MIR-1", "2027-01-01", false],
      ["c", "c", "lend", "L-3", undefined, false],
      ["mirvac-code", "mirvac", "mirvac", "MIR-1", "2027-01-01", undefined],
    ],
  );
  // already folders: nothing to do
  assert.deepEqual(toFolders([group("lend")], [code("b", { groupId: "lend" })]), { groups: [], sites: [] });
});

test("Settings hint counts codes, and what's due or expired", () => {
  const codes = [code("a", { expires: "2026-11-26" }), code("b", { expires: "2026-12-10" }), code("c")];
  // due today counts as expired, like its red badge
  assert.deepEqual(inductionsHint(codes, now), { text: "3 codes · 1 expired", expired: 1 });
  assert.deepEqual(inductionsHint([code("c", { expires: "2026-12-10" })], now), { text: "1 code · 1 due within 30 days", expired: 0 });
  assert.deepEqual(inductionsHint([], now), { text: "None yet", expired: 0 });
});

test("codes sort soonest first, then by title; no expiry last", () => {
  const list = [code("z"), code("b", { expires: "2027-01-01" }), code("a", { expires: "2027-01-01" }), code("m", { expires: "2026-12-01" })];
  assert.deepEqual(bySoonest(list, now).map((c) => c.id), ["m", "a", "b", "z"]);
});

test("restore merge: new ones added, the later edit of one on both wins", () => {
  const mine = [{ id: "a", updatedAt: 5 }, { id: "b", updatedAt: 5 }];
  const theirs = [{ id: "a", updatedAt: 9 }, { id: "b", updatedAt: 1 }, { id: "c", updatedAt: 1 }];
  assert.deepEqual(mergeInductions(mine, theirs), { write: [{ id: "a", updatedAt: 9 }, { id: "c", updatedAt: 1 }], changed: 2 });
});
