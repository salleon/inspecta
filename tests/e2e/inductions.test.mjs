// Settings → Site inductions: codes with a title, number and expiry, loose or
// in folders; Copy, due dates that change colour, older shared group codes
// carried over, and every backup carrying them so a restore brings them back.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { startApp, openPage, go, seed, download } from "./helpers.mjs";

let app;
let page;
let errors;

const zipText = (path, name) => execFileSync("python3", ["-I", "-c", "import sys,zipfile\nsys.stdout.write(zipfile.ZipFile(sys.argv[1]).read(sys.argv[2]).decode())", path, name]).toString();

const day = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const store = (name) =>
  page.evaluate(async (name) => {
    const req = indexedDB.open("inspecta");
    const idb = await new Promise((r) => (req.onsuccess = () => r(req.result)));
    const all = await new Promise((r) => (idb.transaction(name).objectStore(name).getAll().onsuccess = (e) => r(e.target.result)));
    idb.close();
    return all;
  }, name);

const sheet = () => page.locator("form.sheet-panel");

before(async () => {
  app = await startApp(import.meta.url);
  ({ page, errors } = await openPage(app));
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await seed(page, { sites: [{ id: "s1", name: "Harbour Tower" }] });
});

after(async () => {
  await app?.close();
});

const add = async ({ title, code, expires, folder, newFolder }) => {
  await page.getByRole("button", { name: "Add induction code" }).click();
  await sheet().getByLabel("Title").fill(title);
  await sheet().getByLabel("Induction number").fill(code);
  if (expires) await sheet().getByLabel("Expires").fill(expires);
  else await sheet().getByRole("switch").click();
  if (folder) await sheet().getByRole("button", { name: folder, exact: true }).click();
  if (newFolder) {
    await sheet().getByRole("button", { name: "+ New folder" }).click();
    await sheet().getByLabel("New folder name").fill(newFolder);
  }
  await sheet().getByRole("button", { name: "Save" }).click();
  await page.getByRole("status").filter({ hasText: "Added" }).waitFor();
};

test("Settings has Site inductions under You", async () => {
  await go(page, app, "/settings");
  assert.equal(await page.getByTestId("inductions-hint").innerText(), "None yet");
  await page.getByRole("button", { name: /Site inductions/ }).click();
  await page.getByText("No induction codes yet.").waitFor();
  assert.match(page.url(), /#\/settings\/inductions$/);
});

test("nothing pre-filled; title, number and expiry are required", async () => {
  await page.getByRole("button", { name: "Add induction code" }).click();
  assert.equal(await sheet().getByLabel("Title").inputValue(), "");
  assert.equal(await sheet().getByLabel("Expires").inputValue(), "");
  await sheet().getByRole("button", { name: "Save" }).click();
  assert.equal(await sheet().getByText("Required").count(), 3);
  await sheet().getByRole("button", { name: "Cancel" }).click();
  assert.equal(await store("inductions").then((a) => a.length), 0);
});

test("codes go in a new folder, an existing one, or none", async () => {
  await add({ title: "Mirvac (all sites)", code: "MIR-40213", expires: day(75), newFolder: "Mirvac" });
  await add({ title: "200 George St", code: "MIR-772041", expires: day(5), folder: "Mirvac" });
  await add({ title: "RPA Hospital", code: "SLHD-0937", expires: day(-3) });
  await add({ title: "Ausgrid", code: "AG-551902" });
  const f = page.getByTestId("ind-folder");
  assert.equal(await f.count(), 1);
  // soonest first
  assert.deepEqual(await f.getByTestId("code").allInnerTexts(), ["MIR-772041", "MIR-40213"]);
  assert.deepEqual(await f.getByTestId("due").evaluateAll((els) => els.map((e) => e.dataset.stage)), ["7", "far"]);
  // folds
  await f.locator("[aria-expanded]").click();
  assert.equal(await f.getByTestId("ind-code").count(), 0);
  await f.locator("[aria-expanded]").click();
  assert.equal(await f.getByTestId("ind-code").count(), 2);
  // loose: expired goes red, no expiry has no badge
  const rpa = page.getByTestId("ind-code").filter({ hasText: "RPA Hospital" });
  assert.equal(await rpa.getByTestId("due").innerText(), "Expired 3 days ago");
  assert.equal(await page.getByTestId("ind-code").filter({ hasText: "Ausgrid" }).getByTestId("due").count(), 0);
  const [folder] = await store("inductionGroups");
  assert.equal(folder.name, "Mirvac");
  const codes = await store("inductions");
  assert.deepEqual(codes.map((c) => [c.name, c.groupId === folder.id, c.expires ?? null]).sort(), [["200 George St", true, day(5)], ["Ausgrid", false, null], ["Mirvac (all sites)", true, day(75)], ["RPA Hospital", false, day(-3)]]);
});

test("tap a code to edit it", async () => {
  await page.getByTestId("ind-code").filter({ hasText: "Ausgrid" }).click();
  assert.equal(await sheet().getByText("Edit induction code").count(), 1);
  await sheet().getByLabel("Title").fill("Ausgrid, Olympic Park");
  await sheet().getByRole("button", { name: "Save" }).click();
  await page.getByText("Ausgrid, Olympic Park").waitFor();
});

test("Copy puts the code on the clipboard", async () => {
  await page.getByRole("button", { name: "Copy MIR-40213", exact: true }).click();
  await page.getByRole("status").filter({ hasText: "Copied MIR-40213" }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "MIR-40213");
  assert.equal(await page.getByRole("button", { name: "Copy MIR-40213", exact: true }).innerText(), "Copied");
});

test("search finds a code by title or number, or a folder by name", async () => {
  await page.getByLabel("Search").fill("mir-4");
  assert.equal(await page.getByTestId("ind-code").count(), 1);
  await page.getByLabel("Search").fill("rpa");
  assert.equal(await page.getByTestId("ind-folder").count(), 0);
  assert.equal(await page.getByTestId("ind-code").count(), 1);
  await page.getByLabel("Search").fill("mirvac");
  assert.equal(await page.getByTestId("ind-code").count(), 2);
  await page.getByLabel("Search").fill("");
});

test("Settings shows the count and what's expired", async () => {
  await go(page, app, "/settings");
  assert.equal(await page.getByTestId("inductions-hint").innerText(), "4 codes · 1 expired");
});

test("every backup carries the inductions; restoring brings them back", async () => {
  const groups = await store("inductionGroups");
  const sites = await store("inductions");
  await go(page, app, "/settings/backup");
  const file = await download(page, () => page.getByRole("button", { name: "Back up 1 site" }).click());
  const json = JSON.parse(zipText(file.path, "inductions.json"));
  assert.equal(json.type, "inspecta-inductions");
  assert.equal(json.groups.length, 1);
  assert.equal(json.sites.length, 4);

  // gone from the phone, then restored
  await page.evaluate(async () => {
    const req = indexedDB.open("inspecta");
    const idb = await new Promise((r) => (req.onsuccess = () => r(req.result)));
    const tx = idb.transaction(["inductions", "inductionGroups"], "readwrite");
    tx.objectStore("inductions").clear();
    tx.objectStore("inductionGroups").clear();
    await new Promise((r) => (tx.oncomplete = r));
    idb.close();
  });
  await go(page, app, "/settings");
  assert.equal(await page.getByTestId("inductions-hint").innerText(), "None yet");
  await page.setInputFiles('input[type=file][accept*=".zip"]', file.path);
  await page.waitForTimeout(500);
  assert.match(await page.locator("text=Your site inductions are merged in.").innerText(), /merged in/);
  await page.getByRole("button", { name: "Restore", exact: true }).click();
  await page.getByText("Restore finished").waitFor();
  assert.match(await page.locator("text=brought in").innerText(), /5 site inductions brought in\./);
  await page.getByRole("button", { name: "OK", exact: true }).click();
  // (as JSON: a field left empty is the same whether written as undefined or not at all)
  const sortById = (a) => JSON.parse(JSON.stringify([...a].sort((x, y) => x.id.localeCompare(y.id))));
  assert.deepEqual(sortById(await store("inductionGroups")), sortById(groups));
  assert.deepEqual(sortById(await store("inductions")), sortById(sites));
  await go(page, app, "/settings");
  assert.equal(await page.getByTestId("inductions-hint").innerText(), "4 codes · 1 expired");
});

test("an older group's shared code becomes a code in its folder", async () => {
  await page.evaluate(async (exp) => {
    const req = indexedDB.open("inspecta");
    const idb = await new Promise((r) => (req.onsuccess = () => r(req.result)));
    const tx = idb.transaction(["inductions", "inductionGroups"], "readwrite");
    tx.objectStore("inductionGroups").put({ id: "lend", name: "Lendlease", colour: "#7bd88f", code: "LL-883120", expires: exp, createdAt: 1, updatedAt: 1 });
    tx.objectStore("inductions").put({ id: "bay", name: "Barangaroo", groupId: "lend", useGroup: true, code: "", createdAt: 1, updatedAt: 1 });
    await new Promise((r) => (tx.oncomplete = r));
    idb.close();
  }, day(48));
  await go(page, app, "/settings/inductions");
  const f = page.getByTestId("ind-folder").filter({ hasText: "Lendlease" });
  assert.deepEqual((await f.getByTestId("ind-code").allInnerTexts()).map((t) => t.split("\n")[0]).sort(), ["Barangaroo", "Lendlease"]);
  assert.deepEqual(await f.getByTestId("code").allInnerTexts(), ["LL-883120", "LL-883120"]);
  assert.equal((await store("inductionGroups")).find((g) => g.id === "lend").code, "");
});

test("rename a folder; deleting it keeps its codes", async () => {
  const f = page.getByTestId("ind-folder").filter({ hasText: "Lendlease" });
  await f.getByRole("button", { name: "Rename" }).click();
  await sheet().getByLabel("Name").fill("mirvac");
  await sheet().getByRole("button", { name: "Save" }).click();
  await sheet().getByText("Already used").waitFor();
  await sheet().getByLabel("Name").fill("Lendlease NSW");
  await sheet().getByRole("button", { name: "Save" }).click();
  await page.getByText("Lendlease NSW").waitFor();
  await page.getByTestId("ind-folder").filter({ hasText: "Lendlease NSW" }).getByRole("button", { name: "Rename" }).click();
  await sheet().getByRole("button", { name: "Delete folder" }).click();
  await page.getByRole("button", { name: "Delete", exact: true }).last().click();
  await page.getByRole("status").filter({ hasText: "Folder deleted" }).waitFor();
  assert.equal(await page.getByTestId("ind-folder").count(), 1);
  assert.equal((await store("inductions")).find((c) => c.id === "bay").groupId, undefined);
});

test("delete a code", async () => {
  await page.getByTestId("ind-code").filter({ hasText: "Barangaroo" }).click();
  await sheet().getByRole("button", { name: "Delete" }).click();
  await page.getByText("Delete this code?").waitFor();
  await page.getByRole("button", { name: "Delete", exact: true }).last().click();
  await page.getByRole("status").filter({ hasText: "Deleted" }).waitFor();
  assert.equal((await store("inductions")).some((c) => c.id === "bay"), false);
  assert.deepEqual(errors, []);
});
