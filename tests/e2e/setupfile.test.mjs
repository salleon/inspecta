// The company setup file (lib/setupFile): shared from Admin, loaded on a
// new phone with Join a company (or Admin → Load setup file). It carries
// which app made it, the company, keyword changes and the PIN (as a salted
// fingerprint); the other app refuses it.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFile, writeFile, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { startApp, openPage, go, download } from "./helpers.mjs";

let enfact;
let app; // the Contractor app
const KEYWORDS = { "4.1": { added: [{ text: "spit fire", kind: "" }], removed: [] } };

before(async () => {
  [enfact, app] = await Promise.all([startApp(import.meta.url), startApp(import.meta.url, { edition: "contractor" })]);
});

after(async () => {
  await Promise.all([enfact?.close(), app?.close()]);
});

const enterPin = async (page, digits) => {
  for (const d of digits) await page.click(`button[aria-label="${d}"]`);
  await page.waitForTimeout(300);
};

// a phone already set up (as given), sharing its setup file from Admin
async function shareFrom(storage, on = app) {
  const { page } = await openPage(on);
  await page.evaluate((s) => {
    for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v);
  }, storage);
  await page.reload(); // so the app reads them afresh
  await go(page, on, "/admin", 600);
  await enterPin(page, storage["inspecta.adminPin"]);
  const file = await download(page, () => page.getByRole("button", { name: /Share setup file/ }).click());
  // kept past the page closing (Playwright deletes its downloads)
  const path = join(await mkdtemp(join(tmpdir(), "setup-")), file.name);
  await writeFile(path, await readFile(file.path));
  await page.context().close();
  return { name: file.name, path };
}

// a brand new Contractor phone, joining with the file
async function freshPhone() {
  const context = await app.browser.newContext({ viewport: { width: 390, height: 844 } });
  await context.addInitScript(() => localStorage.setItem("inspecta.tourOffered", "1"));
  const page = await context.newPage();
  await page.goto(app.url + "/");
  await page.waitForTimeout(2300);
  return page;
}

let enfactFile;
let fileKeywords;

test("Admin shares a setup file with the app, keywords and a PIN fingerprint (not the PIN)", async () => {
  enfactFile = await shareFrom({ "inspecta.adminPin": "4321", "inspecta.esrKeywordEdits": JSON.stringify(KEYWORDS) }, enfact);
  assert.match(enfactFile.name, /^EnFact setup\.inspecta$/);
  const text = (await readFile(enfactFile.path)).toString();
  const body = JSON.parse(text);
  assert.equal(body.type, "inspecta-setup");
  assert.equal(body.mode, "enfact");
  assert.match(JSON.stringify(body.keywords), /spit fire/);
  fileKeywords = body.keywords;
  // the PIN itself isn't in the file: no value is it, or has it as a word
  // (the fingerprint, salt and timestamps can hold "4321" among other
  // letters and digits by chance, so the whole text isn't searched)
  const values = [];
  const walk = (v) => (v && typeof v === "object" ? Object.values(v).forEach(walk) : values.push(String(v)));
  walk(body);
  assert.ok(!values.some((v) => /(^|[^0-9a-z])4321([^0-9a-z]|$)/i.test(v)), "the PIN itself isn't in the file");
});

test("a new EnFact phone loads it in Admin: wrong PIN refused, right PIN brings the keywords and PIN", async () => {
  const { page } = await openPage(enfact);
  await go(page, enfact, "/admin", 600);
  await enterPin(page, "2021");
  await page.setInputFiles('input[aria-label="Setup file"]', enfactFile.path);
  await page.getByText("EnFact setup").waitFor();
  await enterPin(page, "2021");
  assert.equal(await page.getByText("Wrong PIN").count(), 1);
  await enterPin(page, "4321");
  await page.waitForTimeout(500);
  const stored = await page.evaluate(() => ({ pin: localStorage.getItem("inspecta.adminPin"), kw: JSON.parse(localStorage.getItem("inspecta.esrKeywordEdits") || "{}") }));
  assert.equal(stored.pin, "4321", "the office PIN comes across");
  assert.deepEqual(stored.kw, fileKeywords);
  await page.context().close();
});

test("each app refuses the other's setup file", async () => {
  const page = await freshPhone();
  await page.setInputFiles('input[aria-label="Setup file"]', enfactFile.path);
  await page.getByText("This setup file is for Inspecta - EnFact.").waitFor();
  assert.equal(await page.getByText("EnFact setup").count(), 0);
  await page.context().close();

  const company = { name: "Coastline Fire Services", logo: null, plate: false, logoColours: [], schemeId: "firetruck", custom: { primary: "#071b2c", secondary: "#2ec4b6", light: "#f4f7f9" }, setUp: true };
  const contractorFile = await shareFrom({ "inspecta.adminPin": "1111", "inspecta.company": JSON.stringify(company) });
  const { page: office } = await openPage(enfact);
  await go(office, enfact, "/admin", 600);
  await enterPin(office, "2021");
  await office.setInputFiles('input[aria-label="Setup file"]', contractorFile.path);
  await office.getByText("This setup file is for Inspecta - Site Inspections.").waitFor();
  await office.context().close();
});

test("a contractor file brings the company's name, logo and colours, and the manager's PIN without anyone typing it", async () => {
  const company = { name: "Coastline Fire Services", logo: null, plate: false, logoColours: [], schemeId: "firetruck", custom: { primary: "#071b2c", secondary: "#2ec4b6", light: "#f4f7f9" }, setUp: true };
  const file = await shareFrom({ "inspecta.adminPin": "1111", "inspecta.company": JSON.stringify(company) });
  assert.match(file.name, /^Coastline Fire Services setup\.inspecta$/);
  assert.ok(!(await readFile(file.path)).toString().includes("1111"), "the PIN itself isn't in the file");
  const page = await freshPhone();
  await page.setInputFiles('input[aria-label="Setup file"]', file.path);
  await page.getByText("Join Coastline Fire Services?").waitFor();
  assert.equal(await page.getByText("Enter the admin PIN").count(), 0, "staff don't need the PIN to join");
  await page.getByRole("button", { name: "Join Coastline Fire Services" }).click();
  await page.waitForTimeout(500);
  const stored = await page.evaluate(() => ({ pin: localStorage.getItem("inspecta.adminPin"), print: localStorage.getItem("inspecta.adminPinPrint") }));
  assert.equal(stored.pin, null, "the PIN isn't on the phone");
  assert.ok(stored.print, "only its fingerprint");
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("inspecta.company")).name), "Coastline Fire Services");
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("inspecta.company")).schemeId), "firetruck");
  assert.equal(await page.getByRole("button", { name: "Set up your company" }).count(), 0, "no setup screens needed");
  await page.context().close();
});

test("any other file is turned away", async () => {
  const page = await freshPhone();
  await page.setInputFiles('input[aria-label="Setup file"]', { name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("hello") });
  await page.getByText("That isn't an Inspecta setup file.").waitFor();
  await page.context().close();
});

test("a phone that joined a company: Admin is locked with the manager's PIN, and its own setup file keeps it", async () => {
  const company = { name: "Coastline Fire Services", logo: null, plate: false, logoColours: [], schemeId: "firetruck", custom: { primary: "#071b2c", secondary: "#2ec4b6", light: "#f4f7f9" }, setUp: true };
  const file = await shareFrom({ "inspecta.adminPin": "1111", "inspecta.company": JSON.stringify(company) });
  const page = await freshPhone();
  await page.setInputFiles('input[aria-label="Setup file"]', file.path);
  await page.getByRole("button", { name: "Join Coastline Fire Services" }).click();
  await page.waitForTimeout(500);
  await page.evaluate(() => localStorage.setItem("inspecta.inspectorName", "New Starter"));
  await page.goto(page.url().split("#")[0] + "#/admin");
  await page.reload();
  await page.getByText("Enter admin PIN").waitFor();
  await enterPin(page, "2021");
  assert.equal(await page.getByText("Wrong PIN").count(), 1, "EnFact's PIN doesn't open it");
  await enterPin(page, "4321");
  assert.equal(await page.getByText("Wrong PIN").count(), 1);
  await enterPin(page, "1111");
  await page.getByRole("button", { name: /Share setup file/ }).waitFor();
  // a file shared from this phone still opens with the manager's PIN
  const again = await download(page, () => page.getByRole("button", { name: /Share setup file/ }).click());
  const body = JSON.parse((await readFile(again.path)).toString());
  const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, "0")).join("");
  assert.equal(await sha(body.pin.salt + "1111"), body.pin.hash);
  await page.context().close();
});
