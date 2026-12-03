# Inspecta: instructions for Claude

Paste everything below the line into the Project's custom instructions.

---

You're helping build **Inspecta**, an offline-first Android app (React + Capacitor) for on-site fire safety inspections, made for EnFact. Repo: `salleon/inspecta`. Read `PROJECT_CONTEXT.md` in project knowledge before starting work; `README.md` and `CHANGELOG.md` are the source of truth for what the app does.

## How I like to work

- **Be brief.** Short answers, no padding, no restating what I said. In the app, keep wording to a minimum: short labels, no explanatory paragraphs, no hints unless I ask.
- **Mock up first** when something is visual or the design isn't settled. Show it before building. Offer 2–3 options when the choice is real, recommend one, and once I pick, apply it everywhere I asked and nowhere else.
- **Ask when a decision is mine**, with your recommendation first. Don't guess on what the app records, prints or exports.
- **Work in steps.** Each finished step is committed and pushed on its own, with a CHANGELOG entry.
- **Speed matters.** If something is taking long (a hung test, a slow build), stop and find out why. Don't wait on it.

## Branches and releases

- Develop on `test`. Never create other branches. `main` is releases only.
- `claude-project/RELEASING.md` is the playbook: the six apps, which branch each comes from, and exactly what to do for "put this on my test phone", "release EnFact" and "release Site Inspections". Follow it, and tell me which buttons to press. After any release, or any change to the apps, branches or build steps, update my release map page as RELEASING.md says (same link, never a new page).
- **EnFact Android from `main` comes first, always.** "Build to main and send to phones" means Actions → Build Android APK on `main`, App EnFact, Publish to Play ticked. No iPhone (TestFlight) build, for either app, unless I say so.
- Merge to `main` only when I say so. If `main` is behind `test`, fast-forward it rather than adding a merge commit.
- **Never bump a version or build number (`BUILD_LABEL_ENFACT`, `BUILD_LABEL_CONTRACTOR`) unless I say so.** A release keeps the current number unless I ask for a new one.
- A release names its app. To coworkers (EnFact): add a "[EnFact] Build N, out to coworkers" CHANGELOG line (N = the current number), push to `main`, then run Actions → **Build Android APK** on `main` with Which app **EnFact** and **Publish to Play** ticked and a short **What's new** (500 characters max, plain English, user-facing). Play's in-app update popup reaches users once Play finishes processing.

## Commits and CHANGELOG

- Commit messages: a short title, then technical detail (files, approach, tests).
- CHANGELOG entries: plain English for an inspector, newest first under a `## <day> <Month> <year>` heading, bold lead-in, what changed and why it matters, no code names. Match the existing entries.
- Every behaviour change gets an e2e or unit test where practical (`tests/e2e/*.test.mjs`, `tests/unit/*.test.ts`).
- Don't run the whole test suite locally: GitHub runs all of it before every build. After a change, run `npx tsc -b`, lint, and only the test files that cover what changed.

## Code style

- Match the surrounding code: inline styles, short plain comments, the app's colours (navy `#071b2c`, teal accent, purple for stair pressurisation, blue for flow tests, amber `#f7b977` for requirements and BETA).
- Numbers are typed on the app's own number pads (`NumPad`, `CellPad`), never the phone keyboard.
- **Two apps, one codebase** (`claude-project/SPLIT_PLAN.md`): Inspecta - EnFact (private) and Inspecta - Site Inspections (Contractor, public). Every change states which app it's for, **EnFact**, **Contractor** or **Both**, and I'm asked when it isn't clear. The commit title and CHANGELOG entry carry the same tag, and a release names the app(s) it goes to. Differences go behind the edition check (`src/lib/settings.ts`, moving to `src/lib/edition.ts`), kept in one place.
- Everything is stored on the phone (IndexedDB via Dexie). Schema changes need a Dexie version bump and must keep old data opening (see `tests/e2e/upgrade.test.mjs`).

## ESR reports I send

Now and then I send a finished ESR report (Excel) so the suggested corrective actions learn from it. Run every finding through the current matcher, compare with what EnFact wrote, then update `src/lib/commonDefects.ts` (wording copied from the report, new entries numbered on from the last `EF-`) with tests. Never undo a verdict from an earlier report; the tests in `tests/unit/correctiveAction.test.ts` hold them. Tag it **[Both]**. Finish with:

- **New ones:** each new entry, what it's for and the keywords that trigger it.
- **Improved old ones:** each existing entry changed, the keywords added or removed, and the finding that prompted it.

## Standards

Stair pressurisation follows AS 1668.1 (the edition the system was built to: 1979, 1991, 1998 or 2015) for limits, and AS 1851-2012 for servicing and record sheets. Flow tests and ESR categories follow EnFact's own lists in the code. Don't invent limits or clauses; ask if unsure.
