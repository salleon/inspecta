// FFCP testing (pages/FfcpTest, components/FfcpList): a fire fan control
// panel job from New job; a panel test asks for its fans first (a type, then
// one number at a time or a batch), then each fan's checks are ticked or
// crossed, a cross asking why (or later), in normal and fire mode.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { startApp, openPage, go, seed, download } from "./helpers.mjs";

let app;
let page;
let errors;

before(async () => {
  app = await startApp(import.meta.url);
  ({ page, errors } = await openPage(app));
  await seed(page, { sites: [{ id: "site", name: "Westfield Tower", kind: "afss", createdAt: Date.now(), updatedAt: Date.now() }] });
});

after(async () => {
  await app?.close();
});

const tile = (name) => page.locator(".ff-tile", { hasText: name });

test("New job has an FFCP tile; home has an FFCP chip", async () => {
  await go(page, app, "/");
  await page.click('button[aria-label="New job"]');
  await page.click('button:has-text("Fire fan control panel")');
  await page.fill('input[placeholder="Site name"]', "Harbour Plaza");
  await page.click('button:has-text("Start FFCP testing")');
  await page.waitForTimeout(800);
  assert.equal(await page.getByText("No panel tests yet.").count(), 1);
  await go(page, app, "/");
  assert.equal(await page.locator('[aria-label="Show job types"] button:has-text("FFCP")').count(), 1);
});

test("a panel test from a site's Other tests: add fans one at a time and as a batch", async () => {
  await go(page, app, "/site/site/findings?tab=flow");
  await page.click('button:has-text("+ Add a test")');
  await page.click('button:has-text("Fire fan control panel (FFCP)")');
  await page.waitForTimeout(800);
  // the fans come first
  await page.locator(".ff-sheet").waitFor();
  await page.click('.ff-sheet button:has-text("SAF")');
  await page.click('button:has-text("+ Add SAF-01")');
  await page.click('button:has-text("+ Add SAF-02")');
  const key = (k) => page.locator(`.np-key[aria-label="${k}"]`).dispatchEvent("pointerdown");
  // One takes a decimal point (SAF-05.1); + steps the decimal, a whole number clears it
  await page.click(".ff-nbox:has-text('NUMBER')");
  for (const c of ["5", ".", "1"]) await key(c);
  await page.waitForTimeout(200);
  assert.equal(await page.locator('button:has-text("+ Add SAF-05.1")').count(), 1, "the name follows the keys, before Done");
  await key("Done");
  await page.waitForTimeout(300);
  assert.equal(await page.locator('button:has-text("+ Add SAF-05.1")').count(), 1, "decimal typed");
  await page.click('[aria-label="One more"]');
  assert.equal(await page.locator('button:has-text("+ Add SAF-05.2")').count(), 1, "+ steps the decimal");
  await page.click(".ff-nbox:has-text('NUMBER')");
  for (const c of ["3", "Done"]) await key(c);
  await page.waitForTimeout(300);
  assert.equal(await page.locator('button:has-text("+ Add SAF-03")').count(), 1, "a whole number clears the decimal");
  await page.click('.ff-nmode button:has-text("Batch")');
  await page.click('.ff-sheet button:has-text("SEF")');
  // the types: CPSF in, ZPF out
  assert.equal(await page.locator('.ff-sheet .ff-chips button:has-text("CPSF")').count(), 1);
  assert.equal(await page.locator('.ff-sheet .ff-chips button:has-text("ZPF")').count(), 0);
  // Batch is whole numbers only
  await page.click(".ff-nbox:has-text('FROM')");
  assert.equal(await page.locator('.np-key[aria-label="."]').count(), 0, "no decimal point in a batch");
  await key("Done");
  // tapping the To box keeps what was typed in From (no To › key on the pad)
  await page.click(".ff-nbox:has-text('FROM')");
  assert.equal(await page.locator('.np-key[aria-label="To ›"], .np-key[aria-label="‹ From"]').count(), 0);
  await key("2");
  await page.click(".ff-nbox:has-text('TO')");
  await key("3");
  await key("Done");
  await page.waitForTimeout(300);
  assert.equal(await page.locator('button:has-text("+ Add SEF-02 – SEF-03")').count(), 1, "From kept when To was tapped");
  await page.click(".ff-nbox:has-text('FROM')");
  await key("1");
  await key("Done");
  await page.waitForTimeout(300);
  await page.click('button:has-text("+ Add SEF-01 – SEF-03")');
  await page.click('button:has-text("Add 5 fans to the test")');
  await page.waitForTimeout(300);
  for (const n of ["SAF-01", "SAF-02", "SEF-01", "SEF-02", "SEF-03"]) assert.equal(await tile(n).count(), 1, n);
  assert.match(await tile("SAF-01").getAttribute("class"), /\bon\b/, "the first new fan is picked");
});

test("a cross just marks the fail; its reason is added from the box under it, any time", async () => {
  await page.click('[aria-label="Run pass"]');
  await page.click('[aria-label="Fault fail"]');
  await page.click('[aria-label="Off fail"]');
  // nothing pops up, and the fan stays picked
  assert.equal(await page.locator(".sheet-panel").count(), 0);
  assert.match(await tile("SAF-01").getAttribute("class"), /\bon\b/);
  assert.match(await tile("SAF-01").innerText(), /2 fails · no note/);
  assert.equal(await page.locator(".ff-why.add").count(), 2);
  // the reason, when you like: a quick one or typed
  await page.locator(".ff-why.add").first().click();
  await page.click('.ff-chips button:has-text("Incorrect indication")');
  await page.click('.sheet-panel button:has-text("Save")');
  assert.equal(await page.locator(".ff-why", { hasText: "Incorrect indication" }).count(), 1);
  assert.equal(await page.locator(".ff-why.add").count(), 1);
  // a quick note on the fan itself
  await page.fill(".ff-notes textarea", "Label faded");
  // jump to any fan, and normal mode is its own set of checks
  await tile("SEF-02").click();
  await page.click('[aria-label="Stop pass"]');
  // fire mode first, and the mode being tested is the wide one
  assert.match(await page.locator(".ff-mode button.on").innerText(), /Fire mode/);
  await page.click('.ff-mode button:has-text("Normal mode")');
  assert.equal(await page.locator(".ff-mode button:not(.on)", { hasText: "Fire mode" }).count(), 1, "fire is the small one now");
  // normal mode starts blank: fire mode's fans are a tap away, one or all
  assert.match(await page.locator(".ff-mode button.on").innerText(), /Normal mode[\s\S]*0 of 0/);
  assert.equal(await page.locator(".ff-tile:not(.add)").count(), 0, "no fans in normal mode yet");
  await page.click('[aria-label="Add SEF-02 to Normal mode"]');
  assert.equal(await tile("SEF-02").count(), 1);
  assert.match(await tile("SEF-02").innerText(), /to do/, "normal mode has its own checks");
  assert.match(await page.locator(".ff-mode button.on").innerText(), /0 of 5/);
  await page.click('button:has-text("+ All from fire mode")');
  assert.match(await page.locator(".ff-mode button.on").innerText(), /0 of 25/);
  assert.equal(await page.locator('.ff-tile.add:has-text("All from")').count(), 0);
  // taken out of normal mode only: still in fire mode
  await tile("SEF-03").click();
  await page.click('[aria-label="Edit fan"]');
  await page.click('button:has-text("Remove from Normal mode")');
  assert.equal(await page.locator('.ff-tile:not(.add)', { hasText: "SEF-03" }).count(), 0);
  assert.match(await page.locator(".ff-mode button.on").innerText(), /0 of 20/);
  await page.click('.ff-mode button:has-text("Fire mode")');
  assert.equal(await tile("SEF-03").count(), 1, "still in fire mode");
});

test("it's kept: back on the job, the test's summary", async () => {
  await page.reload();
  await page.waitForTimeout(1500);
  assert.match(await tile("SAF-01").innerText(), /2 fails/);
  await page.click('button:has-text("Done")');
  await page.waitForTimeout(800);
  assert.equal(await page.getByText(/5 fans · 2 fails/).count(), 1);
});

test("Export: the job's panel tests as a PDF, and as one Excel sheet", async () => {
  await page.click('button:has-text("Export")');
  await page.click('button[aria-pressed]:has-text("PDF")');
  const pdf = await download(page, () => page.click('.sheet-panel button:has-text("Export")'));
  const text = readFileSync(pdf.path, "latin1");
  assert.match(text, /^%PDF/);
  assert.match(text, /Fire fan control panel/);
  assert.match(text, /FIRE MODE/);
  assert.doesNotMatch(text, /NORMAL MODE/, "normal mode had nothing ticked: no table");
  assert.doesNotMatch(text, /Normal mode|Not tested/, "nor a Result box for it");
  assert.match(text, /Page 1/, "its own footer");
  await page.waitForTimeout(800);
  await page.click('button:has-text("Export")');
  await page.click('button[aria-pressed]:has-text("Excel")');
  const xlsx = await download(page, () => page.click('.sheet-panel button:has-text("Export")'));
  assert.equal(readFileSync(xlsx.path).subarray(0, 2).toString(), "PK", "an Excel file");
  assert.deepEqual(errors, []);
});
