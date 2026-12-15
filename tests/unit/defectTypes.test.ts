import { test } from "node:test";
import assert from "node:assert/strict";
import { pickerDefectTypes } from "../../src/lib/defectTypes";

const values = (isProject: boolean, enfact: boolean) => pickerDefectTypes(isProject, enfact).map((t) => t.value);

test("defect type picker: AFSS Critical / Non-critical on EnFact AFSS sites only, before the previous-inspection ones", () => {
  assert.deepEqual(values(false, true), [
    "critical", "non-critical", "non-compliance", "recommend", "note-only",
    "afss-critical", "afss-non-critical", "rectified", "outstanding",
  ]);
  assert.deepEqual(values(false, false), ["critical", "non-critical", "non-compliance", "recommend", "note-only", "rectified", "outstanding"], "not in Site Inspections");
  const project = ["critical", "non-critical", "non-compliance", "recommend", "note-only"];
  assert.deepEqual(values(true, true), project, "not on Project sites");
  assert.deepEqual(values(true, false), project);
});
