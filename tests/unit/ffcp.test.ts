import { test } from "node:test";
import assert from "node:assert/strict";
import { addFansTo, modeFans, modeStats, newFan, newFfcpTest, removeFromMode, reportResults, seriesNames, testSummary } from "../../src/lib/ffcp";

test("names a series with at least two digits", () => {
  assert.deepEqual(seriesNames("SPF-", 1, 4), ["SPF-01", "SPF-02", "SPF-03", "SPF-04"]);
  assert.deepEqual(seriesNames("SAF-", 99, 100), ["SAF-099", "SAF-100"]);
  assert.deepEqual(seriesNames("KEF-", 3, 3), ["KEF-03"]);
});

test("a decimal part goes after the number", () => {
  assert.deepEqual(seriesNames("SEF-", 5, 5, "1"), ["SEF-05.1"]);
  assert.deepEqual(seriesNames("SEF-", 5, 5, "12"), ["SEF-05.12"]);
  assert.deepEqual(seriesNames("SEF-", 5, 5, ""), ["SEF-05"]);
});

test("counts each mode, and fails without a note", () => {
  const t = newFfcpTest();
  const a = newFan("SPF-01");
  a.marks = { "normal.run": "y", "normal.fault": "n", "fire.off": "n" };
  a.notes = { "fire.off": "Fan didn't stop" };
  t.fans = [a, newFan("SPF-02")];
  assert.deepEqual(modeStats(t, "normal"), { done: 2, total: 10, fails: 1, noNote: 1 });
  assert.deepEqual(modeStats(t, "fire"), { done: 1, total: 10, fails: 1, noNote: 0 });
  assert.deepEqual(testSummary(t), { text: "2 fans · 2 fails · 17 to do", tone: "fail" });
});

test("says when everything passed", () => {
  const t = newFfcpTest();
  const f = newFan("SEF-01");
  for (const m of ["normal", "fire"]) for (const k of ["run", "stop", "fault", "on", "off"]) f.marks[`${m}.${k}`] = "y";
  t.fans = [f];
  assert.deepEqual(testSummary(t), { text: "1 fan · all passed", tone: "pass" });
});

test("the Result leaves normal mode out when it was never ticked", () => {
  const t = newFfcpTest();
  const f = newFan("SEF-01");
  f.marks = { "fire.run": "y" };
  t.fans = [f];
  assert.deepEqual(reportResults(t).map((x) => x.name), ["Fire mode", "The panel test"]);
  f.marks["normal.run"] = "y";
  assert.deepEqual(reportResults(t).map((x) => x.name), ["Normal mode", "Fire mode", "The panel test"]);
});

test("fans go in the mode they're added in; the other mode stays blank till they're added there", () => {
  const t = newFfcpTest();
  t.fans = addFansTo(t, ["SPF-01", "SPF-02"], "fire").fans;
  assert.deepEqual(modeFans(t, "fire").map((f) => f.name), ["SPF-01", "SPF-02"]);
  assert.equal(modeFans(t, "normal").length, 0);
  assert.deepEqual(modeStats(t, "normal"), { done: 0, total: 0, fails: 0, noNote: 0 });
  t.fans[0].marks = { "fire.run": "y" };
  // quick add into normal: the same fan, its fire checks kept, no duplicate
  const r = addFansTo(t, ["SPF-01"], "normal");
  t.fans = r.fans;
  assert.equal(t.fans.length, 2);
  assert.equal(r.first, t.fans[0].id);
  assert.equal(t.fans[0].notIn, undefined);
  assert.equal(t.fans[0].marks["fire.run"], "y");
  assert.deepEqual(modeFans(t, "normal").map((f) => f.name), ["SPF-01"]);
  assert.equal(modeStats(t, "normal").total, 5);
});

test("a fan removed from normal mode keeps its fire checks and isn't reported in normal", () => {
  const t = newFfcpTest();
  const a = newFan("SEF-01");
  a.marks = { "normal.run": "y", "normal.stop": "y", "normal.fault": "y", "normal.on": "y", "normal.off": "y", "fire.run": "y" };
  const b = newFan("SEF-02");
  b.marks = { "normal.run": "n", "fire.run": "y" };
  b.notes = { "normal.run": "No light" };
  t.fans = [a, removeFromMode(b, "normal")];
  assert.deepEqual(t.fans[1].marks, { "fire.run": "y" });
  assert.deepEqual(t.fans[1].notes, {});
  assert.deepEqual(modeFans(t, "normal").map((f) => f.name), ["SEF-01"]);
  assert.deepEqual(modeStats(t, "normal"), { done: 5, total: 5, fails: 0, noNote: 0 });
  // normal: all pass, nothing "not checked" from the removed fan
  assert.deepEqual(reportResults(t)[0], { name: "Normal mode", tone: "pass", value: "All pass", line: "5 of 5 checks pass" });
});
