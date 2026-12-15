import { test } from "node:test";
import assert from "node:assert/strict";
import { parentRoute, setParentOverride } from "../../src/lib/backButton";

test("Android back: an attached job goes to its site's Other tests while open, else home", () => {
  assert.equal(parentRoute("/site/j1/spf/t1"), "/site/j1/findings?tab=flow");
  assert.equal(parentRoute("/site/j1/findings"), "/");
  setParentOverride("/site/j1/findings", "/site/a1/findings?tab=flow");
  assert.equal(parentRoute("/site/j1/findings"), "/site/a1/findings?tab=flow");
  assert.equal(parentRoute("/site/a1/findings"), "/", "only that job's page");
  setParentOverride("/site/j1/findings", null);
  assert.equal(parentRoute("/site/j1/findings"), "/");
});
