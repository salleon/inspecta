import { test } from "node:test";
import assert from "node:assert/strict";
import { applyLevelEdits, fanName, levelEditLabel, levelEdits, levelEditsFitLabel, levelsRead, nextStairNo, renameDoorLevels, reorderStairs } from "../../src/lib/stairTest";
import { doorFails, doorMarginal, doorValue, fanIsDefault, kindsFor, latestDoor, newRun, stairDoors, stairLabel, wellIsDefault } from "../../src/lib/stairTest";
import { adjacentDoor, openWith, doorsOpen, doorStats, isCustomLevel, joinLevel, levelChanges, levelChip, levelName, levelsEdited, limits, onceStatus, sectionsFor, splitLevel, stairLevels, stairTestHasData, stairTestSummary, typeFor } from "../../src/lib/stairTest";
import { lowerTables, stairPages } from "../../src/lib/stairPrint";
import type { SpfStair, SpfSystem, StairTest } from "../../src/db/types";

const sys = (edition: SpfSystem["edition"], type: SpfSystem["type"] = "Purge"): SpfSystem => ({
  edition,
  type,
  notes: "",
  stairs: [{ id: "s1", name: "Front", from: "G", to: "3", extra: [], fan: "SPF-1" }],
});
const test0 = (over: Partial<StairTest> = {}): StairTest => ({
  id: "t",
  siteId: "x",
  kind: "annual",
  sections: sectionsFor("annual"),
  testedAt: 0,
  doors: {},
  once: {},
  notes: [],
  order: 0,
  createdAt: 0,
  updatedAt: 0,
  ...over,
});

test("a stair's doors run from the top down, extra doors first", () => {
  assert.deepEqual(stairLevels({ from: "G", to: "3", extra: [] }), ["3", "2", "1", "G"]);
  assert.deepEqual(stairLevels({ from: "B2", to: "1", extra: ["Plant room"] }), ["Plant room", "1", "G", "B1", "B2"]);
  assert.deepEqual(stairLevels({ from: "3", to: "1", extra: [] }), ["3", "2", "1"], "either way round");
});

test("the other door open: the level above, the top one below; none for zone", () => {
  const levels = ["3", "2", "1", "G"];
  assert.equal(adjacentDoor(levels, 0, { type: "Purge" }), "2");
  assert.equal(adjacentDoor(levels, 2, { type: "Purge" }), "2");
  assert.equal(adjacentDoor(levels, 2, { type: "Zone" }), "");
  // the Open box: what's typed wins, the latest run first; blank falls back to the app's pick
  assert.equal(openWith(levels, 2, { type: "Purge" }, { open: " Lobby " }), "Lobby");
  assert.equal(openWith(levels, 2, { type: "Purge" }, { open: "" }, { open: "4" }), "4");
  assert.equal(openWith(levels, 2, { type: "Purge" }, undefined, {}), "2");
});

test("the edition sets the limits", () => {
  assert.deepEqual(limits({ edition: "1979" }), { vel: 1, force: 110, rest: 60, noiseStair: 80, noiseOcc: null, pa: 50 });
  assert.equal(limits({ edition: "1991" }).noiseOcc, null);
  assert.equal(limits({ edition: "1998" }).noiseOcc, 65);
  assert.equal(limits({ edition: "2015" }).pa, null);
});

test("the edition's types and doors open", () => {
  assert.equal(typeFor("1979", "Purge"), "One test");
  assert.equal(typeFor("2015", "Shutdown"), "Shutdown");
  assert.equal(typeFor("1991", "Shutdown"), "Purge");
  assert.match(doorsOpen({ edition: "1998", type: "Purge" }).join(" "), /Compartment above/);
  assert.match(doorsOpen({ edition: "1991", type: "Zone" }).join(" "), /Fire floor only/);
  assert.match(doorsOpen({ edition: "2015", type: "Purge" }).join(" "), /Every stair serving it/);
});

test("doors done and failing; once-a-stair results", () => {
  const s = sys("1998");
  const t = test0({ doors: { s1: { "3": { vel: "0.8", force: "120", latch: "y" }, "2": { vel: "1.2" } } }, once: { s1: { restTime: "12", fan: { off: "y", relief: "n" } } } });
  assert.deepEqual(doorStats(t, s.stairs[0], "vel", s), { done: 2, fails: 1, marginal: 0, total: 4 });
  assert.deepEqual(doorStats(t, s.stairs[0], "force", s), { done: 1, fails: 1, marginal: 0, total: 4 });
  assert.deepEqual(onceStatus("rest", t.once.s1, s), { done: true, text: "12 s ✗", fail: true });
  assert.equal(onceStatus("fan", t.once.s1, s).text, "1 failed");
  assert.deepEqual(stairTestSummary(t, s), { text: "2 of 4 doors · 1 fail", fail: true });
  assert.ok(stairTestHasData(t));
  assert.ok(!stairTestHasData(test0()));
});

test("the report leaves out what isn't tested; Yes / No for latching", () => {
  const s = sys("1998");
  // custom: velocities only
  const t = test0({ kind: "custom", sections: ["vel"], doors: { s1: { "3": { vel: "0.9", force: "200" } } } });
  const [page] = stairPages(t, s, { name: "Site", address: "" });
  const [doors] = page.tables;
  assert.deepEqual(doors.head, ["Level", "Adjacent door open", "Average velocity m/s (min 1)"], "force and latching aren't in this test");
  assert.deepEqual(doors.rows[0].cells, ["3", "2", "0.9"]);
  assert.deepEqual(doors.rows[0].fails, [false, false, true]);
  assert.deepEqual(page.tiles, [], "no once-a-stair readings tested: no tiles");
  assert.equal(page.checks, null);
  assert.equal(page.stair, "SPF-1 · Front");
  assert.match(doors.key!, /red: fail/);
  const annual = stairPages(test0({ doors: { s1: { "3": { latch: "n" } } } }), s, { name: "Site", address: "" })[0];
  assert.deepEqual(annual.tables[0].head!.slice(2), ["Average velocity m/s (min 1)", "Door closes and latches", "Door opening force N (max 110)"]);
  assert.equal(annual.tables[0].rows[0].cells[3], "No");
  assert.deepEqual(annual.tiles.map((x) => x.label), ["Noise, stair (average)", "Noise, occupied space (average)", "Pressure restoration", "Fan checks"]);
  assert.equal(annual.checks!.list.length, 9, "the fan's nine checks, one row each");
});

test("levels are a type and a number; ground in any range across it, the others only at the ends", () => {
  assert.deepEqual(stairLevels({ from: "B2", to: "3", extra: [] }), ["3", "2", "1", "G", "B1", "B2"]);
  assert.deepEqual(stairLevels({ from: "LG", to: "2", extra: [] }), ["2", "1", "G", "LG"]);
  assert.deepEqual(stairLevels({ from: "G", to: "UG", extra: [] }), ["UG", "G"]);
  assert.deepEqual(stairLevels({ from: "B1", to: "M", extra: [] }), ["M", "G", "B1"]);
  assert.deepEqual(splitLevel("B2"), { type: "B", num: "2" });
  assert.deepEqual(splitLevel("26"), { type: "", num: "26" });
  assert.equal(joinLevel("B", "3"), "B3");
  assert.equal(joinLevel("G", "4"), "G", "ground has no number");
  assert.equal(levelName("B2"), "Basement 2");
  assert.equal(levelName("R"), "Roof");
});

test("car parks, typed level names and a reviewed layout", () => {
  assert.deepEqual(stairLevels({ from: "P2", to: "2", extra: [] }), ["2", "1", "G", "P1", "P2"], "below ground as the bottom end is");
  assert.deepEqual(splitLevel("P3"), { type: "P", num: "3" });
  assert.equal(levelName("P1"), "Car park 1");
  assert.equal(levelName("Plant room"), "Plant room");
  assert.ok(isCustomLevel("Plant room") && !isCustomLevel("B2") && !isCustomLevel("26"));
  assert.equal(levelChip("Plant room"), "PR");
  assert.equal(levelChip("Podium"), "POD");
  assert.equal(levelChip("12A"), "12A");
  const stair = { from: "G", to: "3", extra: [], levels: ["Plant room", "3", "1", "G"] };
  assert.deepEqual(stairLevels(stair), ["Plant room", "3", "1", "G"], "the reviewed layout");
  assert.deepEqual(levelChanges(stair), ["no 2", "added Plant room"]);
  assert.ok(levelsEdited(stair));
  assert.ok(!levelsEdited({ from: "G", to: "3", levels: ["3", "2", "1", "G"] }));
});

test("a level has one door unless more are set: on every level, or added at one", () => {
  const st = { from: "P3", to: "P1", extra: [] };
  assert.deepEqual(stairDoors(st).map((d) => d.label), ["P1", "P2", "P3"]);
  assert.deepEqual(stairDoors({ ...st, more: { P2: 1 } }).map((d) => d.label), ["P1", "P2 A", "P2 B", "P3"]);
  const two = stairDoors({ ...st, doors: 2, more: { P3: 1 } });
  assert.deepEqual(two.map((d) => d.label), ["P1 A", "P1 B", "P2 A", "P2 B", "P3 A", "P3 B", "P3 C"]);
  // the first door keeps the level as its key, so old readings stay where they were
  assert.deepEqual(two.slice(0, 2).map((d) => d.key), ["P1", "P1\tB"]);
});

test("an unnamed stair goes by placeholders from its place in the list", () => {
  const st = (id: string, fan: string, name = "") => ({ id, name, from: "G", to: "1", extra: [], fan });
  assert.equal(stairLabel(st("a", "SPF 2", "East stairwell"), 0), "SPF 2 · East stairwell");
  assert.equal(stairLabel(st("a", "SPF 2"), 0), "SPF 2 · Stair 1");
  assert.equal(stairLabel(st("a", "SPF-", "East"), 2), "SPF-3 · East");
  assert.equal(stairLabel(st("a", ""), 1), "SPF-2 · Stair 2");
  assert.ok(fanIsDefault(st("a", "SPF-")) && fanIsDefault(st("a", "")) && !fanIsDefault(st("a", "SPF-4")));
  assert.ok(wellIsDefault(st("a", "SPF-1")) && !wellIsDefault(st("a", "SPF-1", "North")));
});

test("a pass within 0.1 m/s or 5 N of the limit is marginal; below the meter fails", () => {
  const s = sys("2015");
  const m = (vel: string) => [doorFails("vel", { vel }, s), doorMarginal("vel", { vel }, s)];
  assert.deepEqual(m("0.99"), [true, false]);
  assert.deepEqual(m("1"), [false, true]);
  assert.deepEqual(m("1.1"), [false, true]);
  assert.deepEqual(m("1.11"), [false, false]);
  assert.deepEqual(m("<0.25"), [true, false]);
  assert.equal(doorMarginal("force", { force: "104" }, s), false);
  assert.equal(doorMarginal("force", { force: "105" }, s), true);
  assert.equal(doorMarginal("force", { force: "110" }, s), true);
  assert.equal(doorFails("force", { force: "111" }, s), true);
});

test("a negative velocity (air flowing back) fails, and shows with a proper minus", () => {
  const s = sys("2015");
  assert.equal(doorFails("vel", { vel: "-0.6" }, s), true);
  assert.equal(doorMarginal("vel", { vel: "-0.6" }, s), false);
  assert.equal(doorValue("vel", { vel: "-0.6" }), "−0.6");
  assert.equal(doorValue("vel", { vel: "1.2" }), "1.2");
});

test("general system testing: any tests, none forced; runs, and each door's latest reading", () => {
  assert.deepEqual(sectionsFor("general"), []);
  assert.deepEqual(sectionsFor("general", ["noise", "force"]), ["force", "noise"]);
  assert.deepEqual(sectionsFor("general", ["fan"]), ["fan"]);
  // Custom is gone; Commissioning for everyone, last; the three-monthly check on Contractor phones
  assert.deepEqual(kindsFor("enfact"), ["general", "annual", "comm"]);
  assert.deepEqual(kindsFor("contractor"), ["general", "annual", "quick", "comm"]);
  const s = sys("2015");
  const t = test0({ kind: "general", sections: ["vel"], doors: { s1: { "3": { vel: "0.4" }, "2": { vel: "1.5" } } }, runs: [{ ...newRun(" damper shut "), doors: { s1: { "3": { vel: "1.2" } } } }] });
  assert.equal(t.runs![0].change, "damper shut");
  assert.equal(latestDoor(t, "s1", "3", "vel")?.vel, "1.2");
  assert.equal(latestDoor(t, "s1", "3", "vel", 0)?.vel, "0.4", "as it was before run 2");
  assert.equal(latestDoor(t, "s1", "2", "vel")?.vel, "1.5", "not read again: run 1's stands");
  assert.deepEqual(doorStats(t, s.stairs[0], "vel", s), { done: 2, fails: 0, marginal: 0, total: 4 });
  assert.equal(stairTestSummary(t, s).text, "2 of 4 doors · all pass");
  assert.ok(stairTestHasData(test0({ kind: "general", runs: [{ at: 0, change: "", doors: { s1: { "1": { vel: "1" } } } }] })));
  // the report: a summary page per stair first, then a runs page per stair: what changed, then a table per door reading with its runs across
  const [summary, page] = stairPages(t, s, { name: "Site", address: "" });
  assert.equal(page.title, "Stair pressurisation · System testing");
  assert.equal(page.stair, "SPF-1 · Front");
  assert.deepEqual(page.tables.map((x) => x.title), ["Runs", "Average velocity m/s (min 1), run by run"]);
  assert.deepEqual(page.tables[0].rows.map((r) => [r.cells[0], r.cells[2]]), [["1", "As found"], ["2", "damper shut"]]);
  assert.deepEqual(page.tiles, [], "no tiles on the runs pages");
  const table = page.tables[1];
  assert.deepEqual(table.head!.map((h) => h.replace(/\d\d:\d\d/, "T")), ["Level", "Adjacent door open", "Run 1\nT", "Run 2\nT"]);
  const [three, two] = table.rows;
  assert.deepEqual([three.cells[0], three.cells[2], three.cells[3]], ["3", "0.4", "1.2"]);
  assert.deepEqual(three.fails, [false, false, true, false]);
  assert.deepEqual([two.cells[0], two.cells[2], two.cells[3]], ["2", "1.5", "–"], "not re-read in run 2: a dash");
  assert.match(table.key!, /– not read in that run · red: fail · yellow/);
  // the summary: each door's latest reading
  assert.equal(summary.title, "Stair pressurisation · System testing · Summary");
  assert.equal(summary.note, "Latest reading at each door");
  assert.deepEqual(summary.tables[0].rows.slice(0, 2).map((x) => [x.cells[0], x.cells[2]]), [["3", "1.2"], ["2", "1.5"]]);
});

test("general system testing's report: door force under velocity, and the fan checks as a box", () => {
  const s = sys("2015");
  const t = test0({
    kind: "general",
    sections: ["vel", "force", "fan"],
    doors: { s1: { "3": { vel: "1.4", force: "120" } } },
    once: { s1: { fan: { off: "y", reset: "n" } } },
  });
  const [summary, page] = stairPages(t, s, { name: "Site", address: "" });
  assert.deepEqual(page.tables.map((x) => x.title), ["Runs", "Average velocity m/s (min 1), run by run", "Door opening force N (max 110), run by run"]);
  const force = page.tables[2];
  assert.deepEqual(force.head!.slice(0, 2), ["Level", "Run 1\n" + force.head![1].split("\n")[1]], "no adjacent door column for force");
  assert.deepEqual(force.rows[0].cells, ["3", "120"]);
  assert.equal(force.rows[0].fails[1], true);
  const fan = summary.tiles.find((b) => b.label === "Fan checks")!;
  assert.deepEqual([fan.value, fan.fail, fan.lines], ["1 failed", true, ["1 of 9 Yes", "No: Restarts by itself when the smoke clears"]]);
  assert.equal(summary.tiles.some((b) => b.label.startsWith("Noise")), false, "only the tests being done");
  assert.deepEqual(summary.checks!.list.slice(0, 4).map((c) => c.value), ["Yes", "", "", "No"]);
  // the checks two to a row, or one
  assert.equal(lowerTables(summary, true)[0].rows.length, 5);
  assert.equal(lowerTables(summary, false)[0].rows.length, 9);
});

test("a level with two doors has a report row for each", () => {
  const s = sys("1998");
  s.stairs[0].more = { "2": 1 };
  const [page] = stairPages(test0({ doors: { s1: { "2": { vel: "1.05" }, "2\tB": { vel: "0.5" } } } }), s, { name: "Site", address: "" });
  const rows = page.tables[0].rows;
  assert.deepEqual(rows.map((r) => r.cells[0]), ["3", "2 A", "2 B", "1", "G"]);
  assert.deepEqual([rows[1].cells[2], rows[1].warns![2], rows[2].cells[2], rows[2].fails[2]], ["1.05", true, "0.5", true]);
});

test("a renamed level takes its readings with it: every door, every run", () => {
  const t = test0({ kind: "general", doors: { s1: { P1: { vel: "1.2" }, "P1\tB": { vel: "0.9" }, P2: { vel: "1" } }, s2: { P1: { vel: "2" } } }, runs: [{ at: 0, change: "", doors: { s1: { P1: { vel: "1.4" } } } }] });
  assert.deepEqual([...levelsRead([t], "s1")].sort(), ["P1", "P2"]);
  const next = renameDoorLevels(t, "s1", { P1: "B1" })!;
  assert.deepEqual(Object.keys(next.doors.s1).sort(), ["B1", "B1\tB", "P2"]);
  assert.equal(next.runs![0].doors.s1.B1.vel, "1.4");
  assert.deepEqual(next.doors.s2, { P1: { vel: "2" } }, "other stairs are left alone");
  assert.equal(renameDoorLevels(t, "s1", { P9: "B9" }), null, "nothing to move");
  // a name that already has readings keeps its own
  assert.equal(renameDoorLevels(t, "s1", { P1: "P2" }), null);
});

test("reordering keeps each stair's placeholder names; a stair added after takes the next number", () => {
  const st = (id: string, fan = "", name = ""): SpfStair => ({ id, name, from: "G", to: "3", extra: [], fan });
  const before = [st("a"), st("b", "SPF 7", "North"), st("c")];
  assert.deepEqual(before.map((s, i) => stairLabel(s, i)), ["SPF-1 · Stair 1", "SPF 7 · North", "SPF-3 · Stair 3"]);
  const after = reorderStairs(before, ["c", "a", "b"]);
  assert.deepEqual(after.map((s, i) => stairLabel(s, i)), ["SPF-3 · Stair 3", "SPF-1 · Stair 1", "SPF 7 · North"]);
  // still placeholders, so still asked for real names
  assert.equal(fanIsDefault(after[0]), true);
  // again: numbers already kept stay put
  assert.deepEqual(reorderStairs(after, ["a", "b", "c"]).map((s, i) => fanName(s, i)), ["SPF-1", "SPF 7", "SPF-3"]);
  // a removed stair leaves its number unused; the next one goes above the highest
  const two = after.filter((s) => s.id !== "c");
  assert.equal(nextStairNo(two), 3);
  assert.equal(nextStairNo(before), undefined);
});

test("level changes made in a review, and how they fit other stairs", () => {
  const start = ["26", "25", "14", "13", "12", "P1", "P2", "P3"];
  const now = ["Plant room", "26", "25", "14", "12", "B1", "B2", "B3"];
  // P1 edited by hand, then "change the rest to match": one change
  const edits = levelEdits(start, now, [{ P1: "B1" }, { P2: "B2", P3: "B3" }]);
  assert.deepEqual(edits.map(levelEditLabel), ["P1–P3 as B1–B3", "No level 13", "Plant room above 26"]);
  // a stair like it takes them all
  const same = applyLevelEdits(start, edits);
  assert.deepEqual(same.levels, now);
  assert.deepEqual(same.names, { P1: "B1", P2: "B2", P3: "B3" });
  assert.equal(levelEditsFitLabel(same), "All 3");
  // a shorter stair with no car parks: only what fits
  const short = applyLevelEdits(["20", "14", "13", "12", "G"], edits);
  assert.deepEqual(short.levels, ["20", "14", "12", "G"]);
  assert.equal(levelEditsFitLabel(short), "1 of 3 · no P1");
  // a level with readings isn't removed
  assert.equal(levelEditsFitLabel(applyLevelEdits(start, edits, new Set(["13"]))), "2 of 3 · readings at 13");
  // already so: nothing to do
  assert.equal(levelEditsFitLabel(applyLevelEdits(now, edits)), "Already the same");
  // renamed and then put back (Reset): no change
  assert.deepEqual(levelEdits(start, start, [{ P1: "B1" }]), []);
  // a level added at the very bottom goes below the one above it
  assert.deepEqual(levelEdits(["2", "1"], ["2", "1", "Pit"], []), [{ kind: "add", level: "Pit", above: undefined, below: "1" }]);
});

test("the photo appendix: each photo numbered, labelled with its stair, level, location, run and note", async () => {
  const { appendixPhotos } = await import("../../src/lib/stairPhotos");
  const s = sys("2015");
  const f = (o: object) => ({ id: "f", siteId: "x", note: "Seal torn", location: "Stair door", level: "Level 2", order: 0, createdAt: 0, updatedAt: 0, ...o });
  const photo = { id: "p" } as never;
  const items = [
    { n: 1, place: "", note: "", finding: f({ stairId: "s1", run: 1 }), photos: [photo, photo] },
    { n: 2, place: "", note: "", finding: f({ note: "Fan room locked" }), photos: [] },
  ];
  const general = appendixPhotos(items, { kind: "general" }, s);
  assert.deepEqual(general.map((p) => p.n), [1, 2, 3], "a photo each, and the note with none");
  assert.deepEqual(general[0].rows, [["Stair", "SPF-1 · Front"], ["Level", "Level 2"], ["Location", "Stair door"], ["Run", "Run 2"], ["Note", "Seal torn"]]);
  assert.deepEqual([general[2].photo, general[2].rows[0][1], general[2].rows[3][1]], [null, "–", "–"], "an older photo: no stair or run kept");
  assert.equal(appendixPhotos(items, { kind: "annual" }, s)[0].rows.some(([k]) => k === "Run"), false, "runs only on system testing");
});
