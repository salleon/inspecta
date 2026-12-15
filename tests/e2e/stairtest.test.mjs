// Stair pressurisation (canvas StairTestSimple, SiteTests, SpfTidy,
// SpfStairPad): a Stair
// pressurisation site from + New job, the system set up once, a test
// picked, a velocity typed at a level with the keypad (Done saves and
// closes: the app never moves you on), the report; and on an AFSS site the
// Other tests tab, + Add a test and the export chooser.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { startApp, openPage, go, seed } from "./helpers.mjs";

let app;
let page;
let errors;

before(async () => {
  app = await startApp(import.meta.url);
  ({ page, errors } = await openPage(app));
  await go(page, app, "/", 1500);
  await seed(page, {
    sites: [{ id: "a1", name: "155 Kent St", kind: "afss" }],
    flowTests: [{ id: "f1", siteId: "a1", kind: "sprinkler", name: "Sprinkler" }],
  });
  await go(page, app, "/", 1500);
});

after(async () => {
  await app?.close();
});

test("a Stair pressurisation site from + New job", async () => {
  await page.getByRole("button", { name: /new job/i }).first().click();
  await page.getByRole("button", { name: "Stair pressurisation" }).click();
  assert.doesNotMatch(await page.locator("form").innerText(), /Just stair pressurisation tests/); // no tip text under the kinds
  await page.getByPlaceholder("Site name").fill("Harbour Tower");
  await page.getByRole("button", { name: "Start stair testing" }).click();
  await page.getByText("No stair tests on this site yet.").waitFor();
  assert.equal(await page.getByText("SPF", { exact: true }).count(), 1);
});

test("the system is set once: edition, type, stairs; the rules follow the edition", async () => {
  await page.getByRole("button", { name: "+ New stair test" }).click();
  await page.getByRole("button", { name: "Set up the system ›" }).waitFor();
  // the steps: 1 · set up the system, 2 · the test kinds, greyed out until then
  assert.match(await page.locator("body").innerText(), /1\s*Set up the system[\s\S]*2\s*What are you testing\?\s*After the system is set up/);
  assert.ok(await page.getByRole("button", { name: "Set up the system first" }).isDisabled());
  // EnFact mode: General system testing, Annual Testing and Custom
  assert.equal(await page.locator('[aria-disabled="true"] [role="radio"]').count(), 3);
  await page.getByRole("button", { name: "Set up the system ›" }).click();
  await page.getByRole("radiogroup", { name: "AS 1668.1 edition" }).waitFor();
  assert.match(await page.getByTestId("spf-rules").innerText(), /AS 1668.1-1998 · PURGE[\s\S]*Compartment above[\s\S]*≤ 65 dB\(A\)/i);
  await page.getByRole("radio", { name: "1979" }).click();
  assert.match(await page.getByTestId("spf-rules").innerText(), /≤ 50 Pa/);
  await page.getByRole("radio", { name: "1998" }).click();
  // no stairs to start: add them one by one; nothing to save until there's one
  await page.getByText("No stairs yet").waitFor();
  assert.ok(await page.getByRole("button", { name: "Add a stair to continue" }).isDisabled());
  await page.getByRole("button", { name: "+ Add a stair" }).click();
  // the new stair starts blank, its names as placeholders from its place: Stair 1, SPF-1
  assert.equal(await page.getByLabel("Stair name").getAttribute("placeholder"), "Stair 1");
  assert.equal(await page.getByLabel("Fan name").getAttribute("placeholder"), "SPF-1");
  assert.equal(await page.getByText("Extra doors").count(), 0);
  // names can come later: nothing blocks saving without a fan name
  assert.equal(await page.getByText("Add a fan name to continue").count(), 0);
  await page.getByLabel("Stair name").fill("Front");
  // tapping the fan name starts it at SPF-, for its number
  await page.getByLabel("Fan name").focus();
  assert.equal(await page.getByLabel("Fan name").inputValue(), "SPF-");
  await page.getByLabel("Fan name").fill("SPF-1");
  // highest level first, typed on the purple pad; Next › goes down to the lowest
  await page.getByRole("button", { name: "Highest level", exact: true }).click();
  const pad = page.getByTestId("level-pad");
  await pad.getByRole("button", { name: "3", exact: true }).dispatchEvent("pointerdown");
  await pad.getByRole("button", { name: "Next", exact: true }).dispatchEvent("pointerdown");
  assert.match(await pad.innerText(), /Lowest level/);
  // a level is a type and a number: Ground needs no number; the types go roof to basement
  await page.getByRole("button", { name: "Lowest level type" }).click();
  assert.deepEqual(
    (await page.getByRole("option").allInnerTexts()).map((t) => t.split("\n")[0]),
    ["Roof", "Level", "Mezzanine", "Upper ground", "Ground", "Lower ground", "Car park", "Basement"],
  );
  await page.getByRole("option", { name: /^Ground/ }).click();
  // the range set: still on the page (no jump to the review mid-entry)
  await page.waitForTimeout(300);
  assert.equal(await page.getByTestId("level-list").count(), 0);
  await page.getByLabel("Stair name").waitFor();
  // closed, it folds to one line; opened again, it can be closed again
  await page.getByRole("button", { name: "Close the stair" }).click();
  assert.match(await page.locator("[data-stair]").first().innerText(), /SPF-1 · Front[\s\S]*G to 3 · 4 doors[\s\S]*Edit/);
  await page.locator("[data-stair]").first().click();
  await page.getByLabel("Stair name").waitFor();
  await page.getByRole("button", { name: "Close the stair" }).click();
  assert.equal(await page.getByLabel("Stair name").count(), 0);
  // the levels are looked over on the way out, stair by stair, top to bottom, in their group
  await page.getByRole("button", { name: "Save and review levels ›" }).click();
  const list = page.getByTestId("level-list");
  await list.waitFor();
  assert.match(await page.locator("body").innerText(), /Review level layout\s*1 of 1 · SPF-1 · Front · 4 doors/);
  assert.match(await list.innerText(), /Levels\s*3 to G · 4 levels[\s\S]*3[\s\S]*2[\s\S]*1[\s\S]*G/);
  // a level with a name of its own, above 3, then removed again
  await list.locator('[data-level="3"]').click();
  await page.getByRole("button", { name: "+ Custom name…" }).click();
  await page.getByLabel("Level name").fill("Plant room");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  assert.match(await list.innerText(), /PR\s*Plant room[\s\S]*3/);
  assert.match(await page.locator("body").innerText(), /5 doors/);
  // swiped left, Remove, asked first
  {
    const box = await page.locator('[data-level="Plant room"]').boundingBox();
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width - 30, y);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(box.x + box.width - 30 - i * 15, y);
    await page.mouse.up();
  }
  await page.getByRole("button", { name: "Remove Plant room" }).click();
  await page.locator(".lr-dlg").getByRole("button", { name: "Remove", exact: true }).click();
  assert.match(await page.locator("body").innerText(), /SPF-1 · Front · 4 doors/);
  // Edit a level: a real tap on Done saves it and stays on the review (the
  // tap mustn't carry through to Looks right ✓ underneath the pad)
  await list.locator('[data-level="2"]').click();
  await page.getByRole("button", { name: "Edit", exact: true }).click();
  const edit = page.getByTestId("edit-level-pad");
  await edit.getByRole("button", { name: "Backspace" }).click();
  await edit.getByRole("button", { name: "9", exact: true }).click();
  await edit.getByRole("button", { name: "Done" }).click();
  await page.waitForTimeout(300);
  assert.equal(await edit.count(), 0, "the pad closes");
  assert.match(await list.innerText(), /3[\s\S]*9[\s\S]*1/, "2 is now 9, still on the review");
  // 9 is still picked
  await page.getByRole("button", { name: "Edit", exact: true }).click();
  await edit.getByRole("button", { name: "Backspace" }).click();
  await edit.getByRole("button", { name: "2", exact: true }).click();
  await edit.getByRole("button", { name: "Done" }).click();
  await page.waitForTimeout(300);
  assert.match(await list.innerText(), /3[\s\S]*2[\s\S]*1/);
  // the last stair: Looks right ✓ saves and goes on
  await page.getByRole("button", { name: "Looks right ✓" }).click();
  await page.getByText("Purge · built to AS 1668.1-1998 · 1 stair").waitFor();
});

test("pick Annual Testing: only its sections", async () => {
  assert.equal(await page.getByRole("radio", { name: /General system testing/ }).getAttribute("aria-checked"), "true", "General to start with");
  await page.getByRole("radio", { name: /Annual Testing/ }).click({ position: { x: 30, y: 16 } });
  await page.getByRole("button", { name: "Start ›" }).click();
  await page.getByRole("button", { name: /^≋ Velocity/ }).waitFor();
  const text = await page.locator("body").innerText();
  for (const s of ["Door force", "Door closes & latches", "Noise", "Pressure restoration", "Fan checks"]) assert.ok(text.includes(s), s);
  assert.ok(!text.includes("Three-monthly check"));
});

test("a velocity at one level: Done saves it and closes the keypad", async () => {
  await page.getByRole("button", { name: /^≋ Velocity/ }).click();
  await page.locator('[data-i="1"]').click();
  for (const k of ["0", ".", "8"]) await page.getByRole("button", { name: k, exact: true }).dispatchEvent("pointerdown");
  assert.equal((await page.getByTestId("spf-value").innerText()).replace(/\s+/g, ""), "0.8m/s");
  await page.getByRole("button", { name: "Done" }).dispatchEvent("pointerdown");
  await page.waitForTimeout(300);
  assert.equal(await page.getByTestId("spf-value").count(), 0, "the keypad closes; it doesn't move on to the next level");
  const row = await page.locator('[data-i="1"]').innerText();
  assert.match(row, /2[\s\S]*0\.8[\s\S]*Fail/, "level 2, 0.8 m/s fails");
  assert.match(await page.locator("body").innerText(), /1 of 4 · 1 fail/);
});

test("a velocity can go negative: − in place of ▲ flips the sign", async () => {
  await page.locator('[data-i="1"]').click();
  assert.equal(await page.getByRole("button", { name: "Level above" }).count(), 0, "no ▲ on the velocity pad");
  const minus = page.getByRole("button", { name: "Minus" });
  await minus.dispatchEvent("pointerdown");
  assert.equal((await page.getByTestId("spf-value").innerText()).replace(/\s+/g, ""), "−0.8m/s");
  await page.getByRole("button", { name: "Done" }).dispatchEvent("pointerdown");
  await page.waitForTimeout(300);
  assert.match(await page.locator('[data-i="1"]').innerText(), /−0\.8[\s\S]*Fail/, "air flowing back fails");
  // and back again
  await page.locator('[data-i="1"]').click();
  await minus.dispatchEvent("pointerdown");
  assert.equal((await page.getByTestId("spf-value").innerText()).replace(/\s+/g, ""), "0.8m/s");
  await page.getByRole("button", { name: "Done" }).dispatchEvent("pointerdown");
  await page.waitForTimeout(300);
});

test("the other open door: the app's pick, typed over if need be", async () => {
  const open = page.getByLabel("Other door open with 2");
  assert.equal(await open.inputValue(), "3", "the level above, to start");
  await open.fill("Lobby");
  await open.press("Enter");
  await page.locator('[data-i="1"]').click();
  assert.match(await page.locator("body").innerText(), /Open: 2 \+ Lobby \+ discharge/);
  await page.getByRole("button", { name: "Done" }).dispatchEvent("pointerdown");
  // cleared, it goes back to the app's pick; typed again, it stays
  await open.fill("");
  await open.press("Enter");
  assert.equal(await open.inputValue(), "3");
  await open.fill("Lobby");
  await open.press("Enter");
});

test("ambient: one plain reading per stair, no noisiest door", async () => {
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByText("1 fail").first().waitFor();
  await page.getByRole("button", { name: /^\S+ Noise/ }).click();
  assert.equal(await page.getByLabel("Noisiest door").count(), 0);
  await page.getByRole("button", { name: "Ambient, fan off" }).click();
  for (const k of ["6", "4"]) await page.getByRole("button", { name: k, exact: true }).dispatchEvent("pointerdown");
  await page.getByRole("button", { name: "Done" }).dispatchEvent("pointerdown");
  assert.match(await page.getByRole("button", { name: "Ambient, fan off" }).innerText(), /64/);
  assert.equal(await page.getByRole("button", { name: /Re-record ambient/ }).count(), 0);
  await page.getByRole("button", { name: "Done ›" }).click();
});

test("the report: every column, blanks where not tested", async () => {
  await page.getByText("1 fail").first().waitFor();
  await page.getByRole("button", { name: "Preview the report" }).click();
  const sheet = await page.getByTestId("spf-page").innerText();
  assert.match(sheet, /Stair pressurisation · Annual Testing/);
  assert.match(sheet, /SPF-1 · Front/);
  assert.match(sheet, /Door opening force N \(max 110\)/);
  assert.match(sheet, /2\s+Lobby\s+0\.8/);
  assert.match(sheet, /Noise, stair \(average\)[\s\S]*ambient 64 dB\(A\)(?! at)/);
});

test("an AFSS site: Other tests, + Add a test, and the export chooser", async () => {
  await go(page, app, "/site/a1/findings", 1200);
  await page.getByRole("button", { name: /Other tests · 1/ }).click();
  await page.getByRole("button", { name: "+ Add a test" }).click();
  const sheet = await page.locator(".sheet-panel").innerText();
  assert.match(sheet, /Flow test/);
  assert.match(sheet, /Stair pressurisation \(SPF\)/);
  assert.ok(!sheet.includes("Set to Annual Testing"));
  await page.getByRole("button", { name: "Cancel" }).click();
  // the attached jobs' tests can be sent on their own
  await page.getByRole("button", { name: "Export Other Tests Only" }).click();
  assert.match(await page.locator(".sheet-panel").innerText(), /Export tests[\s\S]*All tests[\s\S]*Sprinkler/);
  await page.getByRole("checkbox", { name: /Sprinkler/ }).click();
  assert.equal(await page.getByRole("button", { name: "Pick a test to export" }).count(), 1);
  await page.getByRole("button", { name: "Cancel" }).click();
  // a stair test is made in the site's stair job, named after it and attached
  await page.getByRole("button", { name: "+ Add a test" }).click();
  await page.getByRole("button", { name: "Stair pressurisation (SPF)" }).click();
  await page.waitForURL(/\/site\/a1-spf\/spf\/new/);
  await go(page, app, "/site/a1/findings?tab=flow", 1200);
  await page.getByRole("button", { name: /Other tests · 2/ }).waitFor();
  await page.getByRole("button", { name: /Stair pressurisation/ }).click();
  await page.waitForURL(/\/site\/a1-spf\/findings/);
  // the chip names the site once the sites have loaded
  await page.getByTestId("attach-chip").getByText("155 Kent St").waitFor({ timeout: 3000 });
  assert.deepEqual(errors, []);
});

test("General starts with nothing picked: any test, velocity not forced", async () => {
  await go(page, app, "/", 1200);
  await page.getByText("Harbour Tower").click();
  await page.getByRole("button", { name: "+ New stair test" }).click();
  await page.getByRole("button", { name: "Pick what you're testing" }).waitFor();
  assert.equal(await page.locator('button[aria-pressed="true"]').count(), 0, "General starts empty");
  assert.ok(await page.getByRole("button", { name: "Pick what you're testing" }).isDisabled());
  await page.getByRole("button", { name: "Door force" }).click();
  await page.getByRole("button", { name: "Start · 1 test ›" }).click();
  // the test itself, not the Door force chip still on the new test page
  await page.waitForURL(/\/spf\/(?!new)[^/?]+$/);
  await page.getByRole("button", { name: /Door force/ }).first().waitFor();
  const text = await page.locator("body").innerText();
  assert.ok(!/≋ Velocity/.test(text.split("Additional tests")[0]), "no velocity section");
});

test("the system can be changed any time from the site's list", async () => {
  await go(page, app, "/", 1200);
  assert.doesNotMatch(await page.locator("body").innerText(), /BETA/, "no beta tag any more");
  await page.getByText("Harbour Tower").click();
  const box = page.getByTestId("spf-system");
  await box.waitFor();
  assert.match(await box.innerText(), /The system[\s\S]*Purge · built to AS 1668.1-1998 · 1 stair/);
  await box.getByRole("button", { name: "Edit" }).click();
  // the stair has readings: changing its range asks first
  await page.locator("[data-stair]").first().click();
  await page.getByRole("button", { name: "Highest level", exact: true }).click();
  const ask = page.getByRole("dialog", { name: "Change the range?" });
  assert.match(await ask.innerText(), /This stair has readings/);
  await ask.getByRole("button", { name: "Cancel" }).click();
  await page.getByRole("radio", { name: "Zone" }).click();
  await page.getByRole("button", { name: "Save and continue ›" }).click();
  await page.getByTestId("spf-system").getByText("Zone · built to AS 1668.1-1998 · 1 stair").waitFor();
});
