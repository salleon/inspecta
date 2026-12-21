# Changelog

Plain-English notes on what changed in the app, newest first. Each entry
matches a commit on the `test` branch (called `advanced_controls` until
29 September 2026) or `main`; the commit itself has
the technical detail.

## 21 December 2026

- **[EnFact] Out to coworkers with FFCP fans per mode (still Build
  10.0).** Android to coworkers.

- **[Both] FFCP: Normal mode starts blank, and fans can come out of one
  mode only.** Fans you add go into the mode you're in, so a panel set
  up in Fire mode no longer fills Normal mode too. In Normal mode, each
  Fire mode fan is a "+" tile: tap one to add it, or "All from fire
  mode" for the lot. A fan's edit box now has "Remove from Normal mode"
  (or Fire mode), which takes it and its checks out of that mode only;
  "Delete from both modes" still removes it entirely. The PDF and Excel
  list each mode's own fans.

## 17 December 2026

- **[EnFact] Out to coworkers with the FFCP and Excel changes (still
  Build 10.0).** Android to coworkers.

- **[EnFact] Rectified shows in the Status box in the Excel, with its
  date.** A rectified item's Status / Date Closed box is now blue with
  "Rectified" over the date it was found fixed (e.g. 17/12/2026), and its
  Risk Level box is left empty. The PDF is unchanged.

- **[EnFact] "Outstanding" really fits on one line in the Excel now.**
  The 15 December fix made the Ref column just wide enough at 100% zoom,
  but zoomed out (as you'd view a whole report) Excel still wrapped the
  word. The column is now wider, with room to spare.

## 16 December 2026

- **[Both] FFCP opens in Fire mode, and the mode you're in is the big
  one.** Every panel test now starts in Fire mode, shown as a wide bar
  with its count; Normal mode is a small button beside it. Tap Normal
  mode and it grows while Fire shrinks. If nothing is ticked in Normal
  mode, the PDF and Excel don't mention it at all (no table and no "Not
  tested" result).

- **[Both] Add fans: the name updates as you type.** The "+ Add" button
  follows each number key, so it shows SEF-12 as soon as you type 12,
  and tapping it adds that fan without pressing Done first.

- **[Both] FFCP fan numbers can have a decimal, like SEF-05.1.** On Add
  fans, in One mode, the number pad now has a "." key, so fans such as
  SEF 5.1 can be added. After adding 5.1 the next number is 5.2, and
  − / + step the decimal; typing a whole number clears it. Batch stays
  whole numbers. The fan types are now SPF, SAF, SEF, CPEF, CPSF and
  KEF: CPSF added, ZPF removed.

## 15 December 2026

- **[EnFact] Out to coworkers with the Excel Ref column fix (still Build
  10.0).** Android to coworkers.

- **[EnFact] "Outstanding" no longer wraps under the Ref in the Excel.**
  When a site has a Rectified or Outstanding finding, the Ref column is
  just wide enough for the word to fit on one line.

- **[EnFact] Out to coworkers with the new AFSS look (still Build
  10.0).** Android to coworkers.

- **[EnFact] AFSS Critical and AFSS Non-critical look like Critical and
  Non-critical, with an AFSS tag.** They now use the same red and orange
  as Critical and Non-critical, with a small black "AFSS" tag inside the
  bubble, in the app and on the PDF. In the Excel the cell has the same
  fill, with "AFSS" in navy before the word. They still have their own
  "AFSS" section in the defect type list, are still counted separately,
  and now come first among the PDF summary's count tiles, as the most
  important to fix.

- **[EnFact] Out to coworkers with AFSS defect types and the town main
  changes (still Build 10.0).** Android to coworkers.

- **[EnFact] Town main: a reference shows as Low, and a town-main-only
  test is passed or failed.** On a flow test with pumps, a town main under
  the demand no longer reads like a fail: the report shows it in amber as
  "Low", marked as a reference only, and the contents page leads with the
  pumps' results. On a sprinkler or hydrant test with no pumps, where the
  town main is the only tab, a new "No pumps: town main is the supply"
  switch makes it the supply: a solid coloured line on the graph and a
  proper PASS or FAIL against the demand. Adding a pump tab turns it back
  into a reference.

- **[EnFact] AFSS Critical and AFSS Non-critical defect types.** On AFSS
  sites, the defect type picker has a new "AFSS" section with AFSS
  Critical (dark red) and AFSS Non-critical (yellow). They're counted
  separately from Critical and Non-critical: they get their own colour in
  the Excel, their own count on the export cover, and their own tile in
  the PDF summary when used. Project sites don't show them.

- **[EnFact] Out to coworkers with back from a test job going to its
  site (still Build 10.0).** Android to coworkers.

- **[Both] Back from a test job goes to its site.** On a stair, flow or
  fan panel job attached to a site, back now goes to that site's Findings
  · Other tests screen instead of all the way home, so you can switch
  between test results and findings on the job. Back again from there
  goes home. Jobs not attached to a site still go straight home.

- **[EnFact] Out to coworkers with negative door velocities (still
  Build 10.0).** Android to coworkers.

- **[Both] Negative door velocities for reverse airflow.** When air flows
  back through a stair door, the velocity can now be typed as a negative
  number. The velocity keypad has a − key where ▲ was; tap it at any time
  to flip the reading between positive and negative. A negative reading
  shows as −0.6 on screen and on the report, and always fails. To go up a
  level on velocity, tap that level's row. Door force keeps its ▲.

## 13 December 2026

- **[EnFact] Out to coworkers with apps opening in their own window
  when sharing (still Build 10.0).** Android to coworkers.

- **[Both] Apps you share to open in their own window (Android).** When
  you share a report, backup or test sheet, the app you pick (OneDrive,
  Gmail, Teams…) now opens separately instead of on top of Inspecta. If
  that app freezes, as OneDrive has been doing with PDFs and zips,
  Inspecta isn't stuck with it: switch back to it from recent apps.

## 11 December 2026

- **[EnFact] Out to coworkers with the OneDrive fix (still Build 10.0).**
  Android to coworkers. Also takes the corrective action wording from
  3 December.

- **[Both] Sharing to OneDrive no longer leaves the app black.** Sharing a
  PDF, the photos zip or Send All to OneDrive could leave Inspecta black
  and stuck. A big export left the app using a lot of memory, so Android
  shut down its screen while OneDrive was open. The app now frees that
  memory before the share menu opens. If Android still shuts the screen
  down, the app starts it again instead of staying black. Nothing is lost,
  because everything is saved on the phone.

## 3 December 2026

- **[Both] More corrective actions learnt from the 4 Cornwallis St and
  Coles Brighton Le Sands reports.** The Excel now suggests wording for 15
  more defects: a switch room with emergency equipment that isn't fire
  sealed, a non-compliant sprinkler block plan with no max boost pressure
  sign, a hydrant flow test that couldn't be done at the most
  disadvantaged hydrant, a second wording for landing valve handle
  clearance, a sprinkler booster without Storz fittings, a recessed
  sprinkler with no escutcheon plate, escutcheon plates missing in many
  places, a sign or light in a sprinkler's spray, no sprinklers under
  stairs, annual sound pressure level testing, a fire collar installed
  incorrectly, many unsealed penetrations, a damaged fire door, no lift
  warning sign, and dirty fire damper rails. Notes that used to be left
  blank now get the right wording: "AHUs can be manually controlled via
  the VSD", "No passive fire protection on penetrations", "No escutcheon
  plate installed", "Hydrant requires 100mm clearance around handle", an
  extinguisher off its hook, and fire doors chocked open or not latching
  when filed under 2.5. Escutcheon notes no longer get the "area not
  sprinkler protected" or "spray obstructed" wording, and a collar that's
  just "incorrectly installed" no longer gets the nylon fasteners wording.

- **[Both] Obstructed path of travel: BCA D1.6 wording.** A note like
  "Path of travel completely obstructed" now pre-fills the same corrective
  action as a too-narrow path ("As per BCA D1.6, paths of travel must be
  at least 1m wide and 2m high… Clear or rectify the path of travel"),
  instead of the EP&A Regulation cl 109 wording. A note matching both
  gets it once, not as two options.

- **[Both] "EEL out" gets the exit sign corrective action again.** A note
  like "Eel out" or "Exit sign out" now pre-fills "exit signs must be
  permanently illuminated… repair / replace failed exit sign" in the Excel,
  including when filed under 4 Emergency Lighting, where EEL notes usually
  go. Under Emergency Lighting the note has to mention EEL or the exit
  sign, so "Emergency light out" is left blank.

## 1 December 2026

- **[Both] More corrective actions learnt from the Club Wyndham Sydney
  report.** The Excel now suggests wording for three more defects:
  combustible storage under or inside a fire stair, a fire-mode fan with
  neither a duct probe nor a 003 lock, and an extinguisher sign with no
  extinguisher (which no longer gets the "location sign missing" wording).
  "Exit sign does not direct" now finds the wrong-direction exit sign
  wording, and a missing block plan at the booster no longer also offers
  the booster signage wording.

- **[EnFact] Out to coworkers with "Notes during testing" on flow tests
  (still Build 10.0).** Android to coworkers; no iPhone build.

- **[Both] Flow tests: "Notes during testing", not "Defects".** The
  findings printed after a flow test (PDF, Excel and preview) are now
  headed "Notes during testing", and the Excel's Defect column is "Notes".
  A note like "Gong operated" no longer reads as a fault. Each entry's
  type (Note only, Critical and so on) still shows beside it.

- **[Contractor] Site Inspections out with Send All and the simpler site
  inductions (still 1.1).** Android internal testing; no iPhone build.

- **[EnFact] Out to coworkers with Send All on the export screen (still
  Build 10.0).** Android to coworkers. iPhone builds now only start when
  asked for.

- **[Both] Send All on the export screen.** A new Send All button builds
  the PDF, the Excel and the photos zip and opens the share menu once with
  all three, so they go in one email or Teams message. With no photos it
  sends the two reports. Each share button now has its own colour: blue
  for Photos Only, orange for the PDF, green for the Excel and teal for
  Send All. "Send Photos Only" is now "Photos Only".

## 30 November 2026

- **[EnFact] Out to coworkers with the simpler site inductions (still
  Build 10.0).** Android to coworkers; iPhone on TestFlight.

- **[Both] Site inductions, simpler.** One button: Add induction code,
  with a title, the induction number and when it expires (or None).
  Nothing is filled in for you. Put a code in a folder you name (Mirvac,
  Lendlease), or leave it loose; tap a folder's name to fold it, Rename to
  rename or delete it (its codes are kept). Tap a code to edit or delete
  it. Codes you'd already saved carry over: a group's shared code becomes
  a code in its folder, and sites that used it keep a copy.

## 27 November 2026

- **[Both] Flow Excel and PDF: no empty " Hg column.** A sprinkler
  supply's table only has " Hg when a reading has one, like every other
  column.

- **[EnFact] Out to coworkers with the long-Done flow pad and the demand
  points unit switch (still Build 10.0).** Android to coworkers; iPhone on
  TestFlight.

- **[Both] Flow readings pad laid out like the stair pad.** ⌫ top right,
  ► and ▼ under it, and a long Done along the bottom; 0 is back to its
  normal size.

- **[Both] Flow tests: the L/min ⇄ L/s switch in Demand points too.** The
  Flow heading over the demand points has the same pill as the readings;
  tap either to switch every flow on the test.

## 26 November 2026

- **[EnFact] Out to coworkers with flow test duplicate (still Build 10.0).**
  Android to coworkers; iPhone on TestFlight.

- **[Both] Duplicate a flow test.** Hold a flow test in the list and tap
  Duplicate flow test: a copy with all its readings, demand and details
  appears just below it, named "(copy)", ready to change. Its defect photos
  stay with the original.

- **[EnFact] Out to coworkers with site inductions (still Build 10.0).**
  Android to coworkers; iPhone on TestFlight.

- **[Contractor] Site Inspections out with site inductions (still 1.1).**
  Android to internal testing; iPhone on TestFlight.

- **[Both] Site inductions.** Settings → Site inductions keeps your
  induction numbers for the sites you visit, so they're on hand at the
  gate. Each has a Copy button, and its expiry date changes colour as it
  gets closer: teal, then lime inside 60 days, amber inside 30, orange
  inside a week, red once it's due or expired. Put sites in a group
  (Mirvac, Lendlease and so on) with one shared code; a site can still
  have its own, and a group can be just its code with no sites. Settings
  shows how many are expired. Every backup includes them, and restoring
  brings them back.

## 24 November 2026

- **[Contractor] Site Inspections out with the same changes (still 1.1).**
  Android to internal testing; iPhone on TestFlight.

- **[EnFact] Build 10.0, out to coworkers** (Android; iPhone on
  TestFlight). Home shows sites, not the tests attached to them; the
  L/min ⇄ L/s switch; number pads laid out like a phone; back puts the
  flow pad away; FFCP From / To boxes.

- **[Both] Flow tests: L/min ⇄ L/s switch is back.** Tap the unit under
  Flow in the readings to show the flows in the other unit: every flow,
  typed or worked out from " Hg, converts on the spot (755.4 L/min shows
  as 12.6 L/s), and the demand points and graph follow. The Excel and PDF
  come out in whichever unit the test is left on. Sprinklers still start in
  L/min, hydrants and combined systems in L/s.
- **[Both] Number pads laid out like a phone.** Every pad now has 1 2 3 on
  the top row and 7 8 9 on the third, like the phone's dial pad. The flow
  readings pad has Done top right, then ► (next cell), ▼ (same column, next
  reading; nothing on the last reading) and ⌫ down the right, with a wider 0;
  the Hide button is gone. The stair one-off, Edit level and FFCP pads have a
  tall ⌫ and a tall Done down the right. Arrows are solid triangles. The full
  screen flow pad's Hide keypad button is solid blue.
- **[Both] Android back puts the flow pad away** instead of leaving the
  test, like the other pads already did.
- **[Both] FFCP: no To › key.** Tap the From or To box to type in it; the
  number typed in the other box is kept.

## 23 November 2026

- **[EnFact] Build 10.0 set up.** Its Play build stopped on a failed
  test the same day; it went out to coworkers on 24 November.

- **[Both] Home shows sites, not the tests inside them.** A flow, stair or
  FFCP job attached to a site no longer has its own card on the home list;
  open the site to get to it. Tap Flow, Stair or FFCP at the top to see
  every test of that type, attached or not, or search for it by name.
  Tests not attached to a site still show on their own.

## 20 November 2026

- **[Both] Flow test defects in the Excel, out to all apps (still EnFact
  Build 9.9 and Site Inspections 1.1).** Android to coworkers and Site
  Inspections' internal testing, both iPhone apps on TestFlight.

- **[Both] Flow test defects in the Excel, as the PDF.** A flow test's
  defects now follow straight on after the test on its own sheet, under the
  graph and comments: numbered as in the PDF, the risk, the defect and its
  recommended action, level and location, and the photos (two across, all
  the same size). The separate "Sprinkler defects" register tab is gone.

- **[Both] Tidy-up: old code removed.** The old findings PDF drawing (no
  longer used since the new report layout) and a few unused names are
  gone; the ESR heading helpers moved to lib/esrGrouping. No change on
  screen or in any report.

- **[EnFact] Build 9.9, out to coworkers** (Android, and iPhone on
  TestFlight). One heading and footer on every report, the new FFCP
  report, the contents page on Export Other Tests Only, and a custom
  report's name inside the report.

- **[Contractor] Build 1.1** (Android internal testing, and iPhone on
  TestFlight). The same report changes, plus the company's accent colour
  and name in the reports and title rows on the Excel; the iPhone app's
  own icon.

- **[Both] A customised report says its name inside.** The summary's big
  name and the thin header line on the findings pages read "Harbour Tower -
  Level 3 defects", the same as the cover (and the Contractor Excel's title
  rows). The whole-site report and the footer are unchanged.

- **[Contractor] The site report in the company's colours and name.** The
  short rule under every report title is the company's accent (PDF, and the
  flow and FFCP sheets' bar). Every PDF footer has the company's name in the
  middle, so a report says whose it is even without a logo. The Excel
  register gets title rows above it (the report, the accent rule, the site,
  its address, date and inspector, the company's logo or name on the right)
  and its sheet is called "Findings"; the headings and the pre-filled
  Corrective action stay as EnFact's. The cover is unchanged. EnFact's
  reports are unchanged. (The footer is now one drawing for every report.)

- **[Both] One footer on every PDF page.** The stair pages' footer now sits
  where the flow, FFCP and site report footers do, and reads the same: site
  and address on the left, the page number on the right (the stair's name is
  in its heading). In the AFSS / Project report and Export Other Tests Only.
  The stair preview and Excel are unchanged.

- **[Both] Export Other Tests Only: a contents page.** The PDF now opens
  with the shared heading ("Test results", the site, its address), a strip
  (site, exported date, how many tests and pages) and a list of the tests in
  it: each one's date, who tested it, its result in a few words and the page
  it starts on. A stair or FFCP job's own export goes without it. Also fixed:
  when a tests-only PDF started with a flow test, its pages were numbered
  one too high.

- **[Both] FFCP report redesigned.** The shared heading (site name, address
  and panel), the details in one row, a Result row (Normal mode, Fire mode,
  the panel test), the mode tables with a grey dash for checks not done, and
  one notes table (fails with a reason, and fan notes; fails without a reason
  show only as the cross). The bottom summary line is gone. Footer and page
  numbers on every page; continued pages start with a thin header line. The
  Excel sheet matches.

- **[Both] One heading for every report.** The stair, flow test and AFSS /
  Project summary pages now share one heading: the title, the blue rule,
  the name under it at the same size, and a small line under that. On the
  AFSS / Project summary the site's name is now as big as the title (it
  was smaller), and a long title or name shrinks to stay clear of a wide
  company logo.

- **[Both] New flow test report layout (PDF and Excel).** Flow test reports
  follow the layout approved on the design page:
  - Headed "Flow test · Sprinkler" (or Hydrant, Combined system), with
    the site's name as big under it.
  - The details in an even strip: site, date, equipment, tested by,
    demand, and year installed when it's filled in.
  - A new Result row: a tile per supply saying PASS or FAIL and by how
    many kPa it clears (or misses) the closest demand point, e.g. "PASS
    +153 kPa". The town main, the reference, says "Meets demand" in blue
    or "Below demand" in red with its margin. A supply that wasn't tested
    says so.
  - A table per supply with navy headings, showing only the columns filled
    in on it, and its result and margin on a badge beside its name.
  - The graph across the page with its legend underneath. On a combined
    system, the pump duty is a filled diamond, as in the app.
  - The comments in a box, left out when there are none.
  - The test's defects straight after it, as the same finding cards as
    the AFSS / Project report, numbered 1, 2, 3 within the test.
  - A footer on every page: site and address, and the page number. Inside
    an AFSS / Project report the pages carry on its numbering; exported on
    their own they start at 1. A test that runs on to a second page starts
    it with a thin header line.
  - The Excel has the same layout. The chart stays a real Excel chart, and
    the defects sheet keeps the register's format.
- **[Both] Year installed on every flow test.** The optional Year
  installed box is now on sprinkler, hydrant and combined tests in both
  apps (it was only on combined systems in the Contractor app).

## 19 November 2026

- **[Contractor] Its own icon on iPhone.** The first Site Inspections test
  build on iPhone had EnFact's icon (with the swoosh); it now gets its own
  Site Check icon, as on Android.

- **[Both] Two iPhone apps on TestFlight.** The iPhone project now builds
  either app: EnFact (as before, to TestFlight with every release, now
  called "EnFact" under its icon) or Inspecta (Site Inspections), sent to
  TestFlight only when started by hand. iPhone only for now; iPad comes
  later.

- **[Contractor] A test app on Play, like EnFact Test.** Contractor
  builds now also make the test app's Play bundle, and builds of `test`
  publish it to "Inspecta - Site Inspections Test" (its own Play app,
  orange icon, own data, only you test it). Contractor publishes go out
  without "What's new" for now.

- **[EnFact] New app icon, out to coworkers (still Build 9.8).** The
  towers and tick redrawn flat, with the EnFact swoosh behind them.

- **[EnFact] Build 9.8, out to coworkers.** The new stair and AFSS /
  Project report layouts, the FFCP testing change, and the app's name
  under its icon: "EnFact Inspecta".

- **[Both] The apps' names on the phone.** The EnFact app is called
  "EnFact Inspecta" under its icon (its test app "EnFact Inspecta Test"),
  and the other companies' app "Inspecta - Site Inspections" (its test app
  "Inspecta - Site Inspections Test"), in place of the short "EnFact" and
  "Inspecta" from the split.

- **[Both] New AFSS and Project report layout (PDF).** The site report
  follows the layout approved on the design page:
  - The cover shows a count per risk level under the date, findings and
    inspector. Re-inspected defects (Rectified, Outstanding) get a row of
    their own.
  - A new summary page comes after the cover:
    - a tile per risk level, with Rectified and Outstanding beside them
      past a divider when there are any;
    - every finding in one table with its reference, risk, level and
      location, and the page it's on (new findings first, then the
      re-inspected ones);
    - the attached flow, stair and FFCP tests with their pages.
  - Each finding is a card. A strip across the top shows its reference
    (the same as the Excel's: 1.8.1, 5.5.2…), its risk and its level and
    location, with a coloured edge for the risk. Up to two photos sit
    beside the note at full size, and any more go four across underneath.
    A finding without a photo shows "Note". The inspector's own note is
    headed "Recommended action". The app's suggested actions stay in the
    Excel only.
  - Every page after the cover has a thin header (site, report, date,
    inspector) and a footer (site, address, page number), including the
    attached test pages.
  - A finding is never split over a page. A section or item that carries
    on to a new page repeats its heading, marked (continued).
  - Project reports have no ESR headings, number findings 1, 2, 3 in the
    order the photos were taken, and show the time of each finding's first
    photo in the card's strip.
  - The Excel is unchanged.

- **[Both] Two Android apps.** The Android project now builds two apps: EnFact
  (the one coworkers have, same app on Play, so it updates in place and
  keeps everything) and Inspecta (Site Inspections) for other companies, each
  with its own test app beside it. On the phone, the EnFact app is now
  called "EnFact" under its icon (its test app "EnFact Test"). Each app has
  its own build number, shown in its Settings: EnFact carries on from 9.7,
  Site Inspections starts at 1.0.

- **[Both] Two apps from one: EnFact and Site Inspections.** Inspecta is
  being split into Inspecta - EnFact, for EnFact's own staff, and Inspecta -
  Site Inspections, for other companies through the app stores. This first
  step changes nothing on screen: which app a phone has is now fixed by
  the app itself, so the Mode switch in Admin is gone (and the hidden
  switch on the opening screen). A setup file only loads in the app that
  made it, and says which app it's for if not. The Site Inspections app
  carries none of EnFact's logos or artwork. The web version, which nobody
  used, is gone.

- **FFCP testing: tick and cross freely, reasons when you like.** Ticks
  and crosses now stay where you tap them, and the screen no longer jumps
  to the next fan by itself (tap a fan, or Next to do). A ✗ just marks the
  fail: tap the dashed box under it any time to add why, with two quick
  reasons ("Indicator/operation mismatch", "Incorrect indication") or your
  own words. The reason box now looks like the app's other boxes, with
  Save and Cancel.

- **Build 9.7, out to coworkers.** The new stair report layout (PDF,
  preview and Excel), with summaries first, reading tiles, clean page
  breaks and a labelled photo appendix; photos keep their stair and run.

- **Photos remember their stair and run.** A photo taken from a stair's
  reading screen now keeps which stair it was taken on and, in system
  testing, which run, along with its level. Save & next carries them on
  to the next photo, like the level. The report's photo appendix labels
  each photo with them. Photos taken before this update show a dash.

- **New stair report layout, PDF, preview and Excel.** Every stair test
  report now follows the layout approved on the design page:
  - The stair's name sits under the title at the same size, with the
    logo in its own space so it never covers the title.
  - The details sit in an even strip, three to a row.
  - Noise, restoration, stair pressure, fan checks and the duct probe
    are tiles (one row for up to four, rows of three for five or six),
    each with its result, max, how it was measured and the limit.
  - The doors table spans the page with even rows, Yes / No for
    latching, and the colour key under it.
  - The fan's nine checks are listed two to a row when the stair fits
    on one page, one to a row when it runs on anyway.
  - General notes from setup come before the test notes.
  - Anything not tested is left out, not left blank.
  - Every page has a footer with the site, stair and page number.
  - A section that won't fit at the bottom of a page moves whole to the
    next page instead of splitting. Only a very tall doors table breaks,
    and it repeats its heading row.
  - In system testing, every stair's summary comes first, then every
    stair's run-by-run pages (what changed before each run, then the
    tables, no tiles).
  - Photos & notes now go in one photo appendix at the end, each photo
    5 × 6.61 cm with a small table of its stair, level, location, run
    and note.
  - The Excel has the same layout: Summary tabs, then Runs tabs, then
    Photos. Every column is the same width and each cell holds one short
    line; only the notes wrap, in a wide cell sized to fit.
- **New app icons: each app has its own.** Contractor (Inspecta):
  "Site Check", the towers and tick redrawn flat. EnFact: the same with
  the EnFact logo's swoosh behind the towers. Both keep the navy, white
  and teal. Used for the Android launcher (with the test apps on orange
  as before), EnFact's iPhone app, and each app's web icons (EnFact's in
  `public/` and the website, Contractor's swapped in by its build).
  Contractor's iPhone icon is ready in `branding/icons/contractor/ios`
  for when it gets an iPhone build. To change an icon, edit its
  `branding/icons/<app>/art.svg` and run `node scripts/render-icons.mjs`.

## 18 November 2026

- **Stair pressurisation Excel: nothing cut off.** Each stair sheet now
  lists the noise, restoration and fan readings a row each, with the
  reading, its max, where it came from and the ambient on lines of their
  own, instead of squeezed into narrow boxes. Titles, table headings,
  runs and notes stretch across the sheet and wrap, and rows are tall
  enough to show everything. For system testing, the Summary tabs come
  first, then the run-by-run tabs.
- **System testing reports open with the summary.** In a stair
  pressurisation general system testing report (PDF, Excel and preview),
  the summary page for each stair now comes first, with each door's latest
  reading, and the run-by-run pages follow. The pages are headed "System
  testing" rather than the full name, so the word Summary is no longer
  hidden under the logo, and any report title too long for the space
  beside the logo now prints a little smaller instead of running under it.
- **New stair test: duct probe.** Add Duct probe from Additional tests (or
  pick it for General system testing). It's per stair, on that stair's
  fan, and is named after it ("SPF-1 duct probe"; type over it if you
  like). Smoke the probe, then tap **START TIMER** (a round play button)
  and **STOP TIMER** (a stop button) when the fan comes back on. 60 to
  90 s passes (green); anything else fails: 55 to 60 and 90 to 95 s in
  yellow as marginal, the rest in red. The bar runs to 120+ s, and the
  timer keeps going if you lock the phone or leave the screen. Tap the red
  **Failed to stop equipment** if smoke at the probe didn't stop the fan;
  once the timer runs it turns green (Equipment shut down). Tap the red
  **Failed to restart** if the fan never comes back (it asks first, then
  stops the clock), and add a note. **Retest duct probe** adds another
  go; the stair's card shows the latest. Every go prints under the fan on
  the report, PDF and Excel.
  Excel.
- **Stair pressurisation in purple.** Its screens now use its own purple
  (the colour of its home chip and tag) instead of the app's teal.
- **Back button in New job.** The phone's back button now steps back
  through New job (from a report's details to the list of kinds, then
  closed) instead of closing the app.
- **"Project", not "Projects".** The report type in New job reads AFSS ·
  Project.

- **Moved tests keep their dates on home.** When this update moves the
  flow and stair tests out of each AFSS and project site into their own
  jobs, the new jobs are dated from when the tests were done (or the site,
  for a stair system with no tests yet), not the day of the update. Home
  stays in the order it was, rather than every old site's tests jumping to
  the top. Jobs already moved and dated today are put back the same way.
  They also count as backed up when their site was (what's in them was in
  that backup), so the move no longer turns the backup reminder amber.

- **The same level changes on other stairs.** After changing a stair's
  levels in Review level layout (a level added, removed or renamed, car
  parks made basements), a card offers the same changes for the other
  stairs. Apply to all makes them straight away on every stair they fit,
  and the card turns into Undo. Choose stairs… lists each stair with how
  many of the changes fit it (in orange, with why, when only some do) to
  tick and apply. A change that doesn't fit a stair is skipped, a level
  with readings isn't removed, and readings go with a renamed level. A
  stair that took every change counts as reviewed. Nothing changes on the
  other stairs until you tap.
- **Review level layout: a group no longer folds shut under you.** Adding
  a level to a group that then passed six levels closed it and hid the
  new level; a group with a level picked now stays open.

- **Stair setup: the level review comes after, and the screen holds
  still.** Typing a stair's levels no longer throws you into Review level
  layout halfway through, and coming back from it no longer jumps to the
  fan name and pops the keyboard up. Fill in every stair first, then Save
  and review levels takes you through each stair's levels in turn (1 of 3,
  2 of 3…) and on. A stair's own Review row still opens its levels any
  time, and brings you back where you were. The page no longer shifts as
  the level pad opens and closes.

- **Move a stair along the stair tabs.** On a stair test, hold a stair in
  the tabs at the top for a moment (the phone buzzes) and drag it left or
  right. The stairs it passes slide aside to show where it will land, and
  the row scrolls on its own near either end. Let go and it drops in.
  The new order is the site's, so the stair bar at the bottom, the setup
  page and the reports follow it. A tap still opens a stair and a swipe
  still scrolls the tabs. Stairs not yet named keep their suggested names
  when moved: SPF-2 and Stair 2 stay SPF-2 and Stair 2 wherever they go,
  and a stair added afterwards takes the next number up.

- **FFCP results in the PDF and Excel.** Each panel test prints as a page
  laid out like the hand-drawn sheet: a small table per mode tested (a
  mode with nothing ticked is left out), fan names down the side, then
  the run, stop and fault lights and manual run and stop, with ✓, ✗ (shaded
  red) and a dash for anything not checked. The fail notes and fan notes
  follow, then a one-line summary. Excel puts every FFCP test on one
  sheet. They come out with a site's report when the FFCP job is attached,
  with Export Other Tests Only, and from the FFCP job's own Export.
- **A bigger logo on the test results pages.** The logo in the header of
  the stair pressurisation and FFCP results is about twice the size.

- **New test: fire fan control panel (FFCP).** FFCP is now a job type of
  its own, next to Flow and Stair: pick it from New job, filter home with
  its chip, or add it from a site's Other tests. Each panel test starts by
  adding its fans: tap a type (SPF, SAF, SEF, ZPF, CPEF, KEF), then add one
  at a time with − and + or a whole batch (from – to) on the number pad.
  Every fan then gets the same checks, in normal mode and again in fire
  mode: the run, stop and fault lights, and manual on and off. Fans are
  tiles you can jump between in any order (All, To do, Fails), and the
  next unfinished fan comes up by itself. A ✗ asks why it failed, with
  quick reasons to tap, or the note can wait until later (the fan shows
  "no note" until it has one). Each fan also has a notes box.

- **Flow and stair tests have their own job, and can be attached to a
  site.** Every flow test and stair pressurisation test now lives in its
  own job on home, holding all of that building's stairs or flow tests. A
  job's **Attach to site** chip (under its name) links it to an AFSS or
  project site, picked from a list you can search. Its tests then show in
  that site's Other tests and go at the end of the site's PDF and Excel,
  while the job can still be exported on its own, or from the site with
  Export Other Tests Only. Adding a test from a
  site's Other tests makes the site's job (named after the site, already
  attached) or adds to it. Tests already inside sites move into their own
  attached jobs the first time the app opens. Deleting a site keeps its
  jobs, no longer attached, and backing up a site brings its jobs.

- **No tip text under New job's kinds.** Flow testing and Stair
  pressurisation no longer show a line of explanation when picked, the
  same as AFSS and Projects.

- **Swiping between stairs is one smooth slide.** As you drag the stair
  bar, the next stair's own page (its levels, readings and tests) slides
  in beside this one, instead of a blank outline that was then replaced.
  On the readings screens, the once-a-stair tests and the stair overview.

## 17 November 2026

- **Stair velocity: longer text in the Open box.** The box is a little
  wider and shows two lines, and while you type it opens wide across the
  row, so "6 + Plant room" fits and can be read back.

- **Build 9.6, out to coworkers.** Nothing hides behind the phone's
  gesture bar; on the stair readings screen the top scrolls away so the
  level being typed shows above the keypad; the stair bar no longer
  covers Done; door force and latches show one line per door, like
  velocity.

- **Door force and door closes & latches lay out doors like velocity.**
  A level with more than one door shows each door on its own line (A
  above B), the same on every stair test, so every door is in view
  instead of scrolling sideways.

- **Fan checks and the other once-a-stair tests: the stair bar no longer
  covers Done.** The bar now sits in the page between the list and the
  Done button instead of floating over them; while a number is typed it
  sits on the keypad as before.

- **Nothing hides behind the phone's gesture bar.** On phones whose
  WebView doesn't report the gesture bar, the stair bar sat on it and
  covered the lowest level. The stair bar, bottom buttons and sheets
  across the app now all sit above it, and the stair list leaves room
  under its lowest level.

- **Stair readings: the level being typed stays in view.** The
  requirements, stair cards, runs and test chips now scroll up with the
  levels instead of staying fixed, so with the keypad open the level
  you tapped shows above it. The Level / Open / m/s headings stay at the
  top.

- **Build 9.5, out to coworkers.** The stair bar slides the page from one
  stair to the next; an Open box per door on the stair velocity screen,
  which can be typed over; Plant room as a quick level for a finding.

- **The stair bar at the bottom slides the page with it.** Dragging it
  moves the stair's page along with your finger, and the next stair's
  card slides in behind it, the same way round as the swipe; let go and
  it settles on the nearest stair (a quick flick goes on to the next).
  It looks like something to swipe: a grab handle, arrows at each end,
  the stairs either side half in view, and a dot that stretches as you
  drag. The first time, the bar nudges toward the next stair on its own.
  Before, the new stair's name slid in the wrong way and the page just
  swapped.

- **Plant room for a finding's level.** The level box now has a Plant
  room button alongside Ground, Basement, Mezzanine and Roof.

- **The other open door can be changed.** On the stair velocity screen,
  the Open box beside each door still starts with the app's pick (the
  level above, or below for the top level), but you can now tap it and
  type something else when the building is odd, such as "Lobby". The
  keypad line and the report use what you typed; clear the box and the
  app's pick comes back. A level with more than one door shows a line
  per door, each with its own Open box.

## 16 November 2026

- **Build 9.4, out to coworkers.** Photos & notes while stair testing;
  defects while flow testing; stair and flow test photos laid out like
  the findings report; the camera zoom dial flipped; home screen jobs in
  the order they were made, with the same swipe-to-delete as elsewhere;
  deleting a photo, reading or demand point asks first.

- **Defects while flow testing.** A flow test's Comments card has a slim
  **Photos & defects** row: **Note** and **Photo**, then the ones taken
  so far. Each opens on the usual Finding screen (photos, mark-up, defect
  type, location); **Back to the flow test** returns to the same place on
  the page. They're kept out of the site's own findings, go on the page
  after the test in the export preview and PDF, and get a sheet of their
  own in the Excel, laid out as the findings register; they're deleted
  with the test.

- **Stair and flow test photos laid out like the findings report.** In
  the PDF each is drawn as the findings report draws a finding, and in
  the Excel the sheet is the findings register, without ESR headings.
  The stair sheets' once-a-stair readings no longer get cut off.

## 15 November 2026

- **Photos & notes while stair testing.** A stair test can now have its
  own photos and notes, taken without leaving the test. There's a camera
  in the heading of every reading screen and beside **Preview the
  report**, a **Photos & notes** chip among the tests in General system
  testing, and a **Photos & notes** card on the test's overview, straight
  after the tests in use. They belong to the whole test, not a stair (relief
  air, the fan room…); one taken with a level open on the keypad is given
  that level, which can be cleared. Each opens on the usual Finding screen
  (photos, mark-up, defect type, location), whose **Back to the test**
  returns to the same screen. They're kept out of the site's own findings
  list and report, go on their own page at the end of the stair report
  (preview, PDF and Excel), and are deleted with the test. The test's
  existing Notes are unchanged.

## 11 November 2026

- **Build 9.3 update, out to coworkers.** Restore can merge a site
  that's on both the phone and the backup; the launch sound; backups of
  chosen sites or what's new; big backups past 4 GB; app data kept out of
  Google and iCloud phone backups; any picture as a logo; finding screen
  save fixes. BUILD_LABEL stays 9.3.

- **Restore merges instead of replacing.** When a site in a backup is
  also on the phone and differs (say a site handed to a coworker and
  worked on by both), Restore now offers **Merge**, **Keep both** or
  **Leave as it is**, and says what differs ("the backup has 1 finding and
  1 photo this phone doesn't. This phone has 1 finding the backup
  doesn't; it's kept."). Merge never deletes anything on the phone: what's
  only in the backup is added, a finding changed on both keeps the later
  edit, and a flow or stair test changed on both keeps both copies, the
  backup's marked *From backup*, so no readings are lost. Keep both brings
  the backup's copy in as its own site, "Name (from backup)". Replace,
  which deleted the phone's copy, is gone. A merged site still counts as
  needing a backup. Like a restore, a merge or Keep both that stops part
  way is finished by restoring the same backup again.

- **Launch sound.** A short three-note chime plays with the opening
  animation, its last note landing as the name lights up (on the
  Contractor splash, as the tick lands on the i). Only when the phone's
  sound is on: nothing on silent or vibrate (on Android, not during Do
  Not Disturb either). It follows the phone's volume and doesn't stop
  music that's already playing. In the Android and iPhone apps, not the
  browser version.

- **Inspecta's data stays out of the phone's cloud backups.** Android was
  copying it into Google's backup (only until the app passed 25 MB, then
  silently stopping), and on iPhone it would have gone into iCloud backups
  and filled people's iCloud storage. It's now left out of both; use
  **Back up** in the app. Moving to a new Android phone by copying the old
  one across still brings it. The privacy policy says so.

- **Any logo picture works, and a small one gets a warning.** A company
  logo can be any picture the phone opens (PNG, JPG, an iPhone photo, SVG
  and so on), uploaded or in a setup file. Big ones are shrunk, an SVG is
  drawn at full size, and every logo is kept the same way the report
  covers need it. A logo too small to print sharp on the cover (under 440
  pixels wide) is still taken, with a warning that it may look blurry. A
  file that isn't a picture, can't be read or is over 25 MB is turned
  away with the reason, and a setup file with such a logo sets nothing up.
  Before, a setup file could carry a logo that made every PDF export fail
  on the phones that loaded it.
- **A setup that can't be saved says so.** If the phone has no room to
  keep the company setup or a new logo, it now says so, instead of seeming
  to work and asking for the setup again next time the app opens.

- **Typing is saved as you go.** A finding's defect, rectification and
  location are now saved a moment after you stop typing, not only when you
  leave the screen or the phone locks. A crash, or the restart after an app
  update, no longer loses what was typed.
- **Backing out fast no longer deletes a finding.** Pressing back (or Save
  & close) the instant a finding opened, before it had loaded, could delete
  it with its photo, as it looked empty. The app now waits for the finding
  to load, and checks for photos in what's saved, before deciding a
  finding is empty. Opening a finding and leaving it unchanged also no
  longer counts as a change (for New since last backup).

- **Back up: full, chosen sites, or new since last backup.** Settings →
  **Back up** opens a page with three choices: every site, only the sites
  added or changed since their last backup (marked NEW or CHANGED), or the
  sites you tick. Each shows how many sites and photos it holds and about
  how big the file is, and its list opens right under it.
- **A folder per site inside the backup.** Each site is its own folder,
  named after the site and its address, with its photos named after their
  finding ("F01 Level 2 - Exit sign out (1).jpg"), so a backup makes sense
  on OneDrive or a computer. Folders can be copied between backups or
  deleted, and Restore reads whichever are there. Older backups still
  restore.
- **Restore asks before replacing.** If a backup has a newer copy of a
  site that's already on the phone, Restore asks: **Replace** puts the
  backup's copy in its place, **Keep this phone's** leaves it. Nothing
  else on the phone is overwritten.
- **Backup reminder once a month.** The amber dot on the Settings cog now
  comes on when a site has gone a month with changes that aren't in any
  backup (it was two weeks since the last full backup). Backing up just
  the changed sites counts.

- **Backups past 4 GB.** "Back up all data" used to fail every time
  once the photos added up to about 4 GB (roughly 4,000 photos). Backups
  (and the photo zip and Excel exports) now switch to the Zip64 form of
  .zip when they get that big, which Windows, macOS and Android open
  normally, and Restore reads it. Smaller backups are unchanged. (The web
  version still builds a backup in memory, so a very big one can still
  fail there; the Android app writes it to a file as it goes.)

- **A restore that stops part way is finished by restoring again.** Each
  site is now restored with its photos as one unit and marked on the home
  screen ("Restore didn't finish") until its photos are all in. Restoring
  the same backup again adds the missing photos instead of skipping the
  site as already here. A photo that can't be read from the backup is
  left out and counted in the message instead of stopping the restore.

- **Build 9.3, out to coworkers.** Stair pressurisation testing out of
  Beta, with General system testing (runs and doors per level); New site
  is now New job; a reminder dot on Settings when a backup is overdue;
  gallery copies in an album per job; clearer error messages and safer
  saving; the Converter tool removed. Contractor mode is in this build
  but EnFact phones don't see it. Also the first iPhone build from `main`.

- **Company name, logo and colours are now in Admin.** They've moved from Settings to **Admin → Company**, behind the admin PIN, so only whoever looks after the company's phones can change what goes on the report covers. They come with the setup file, along with the company's ESR keyword changes, so a new starter's reports match their coworkers'. Learned keywords stay with each person's phone. Settings keeps your name, backups and updates.

- **Joining a company no longer needs the admin PIN.** Staff tap **Join a company**, pick their company's setup file and tap **Join**: the phone takes the company's name, logo and colours, and its Admin is locked with the manager's PIN, which staff never see or type. So employees can't get into Admin, but the manager can, on every phone. EnFact's setup file still asks for the PIN.

- **Admin on Contractor phones: their own PIN, no mode switch.** A Contractor phone no longer opens Admin with EnFact's PIN. The first time Admin is opened, the company chooses its own 4-digit PIN (or it comes with their setup file), and EnFact's PIN never works on it. Contractor companies get all of Admin (keywords, setup file, change PIN, recovery code) except the **EnFact / Contractor** switch, which they never see. EnFact phones work as before, switch included. To turn any phone into an EnFact phone: **Join a company** with EnFact's setup file, or Admin → **Forgot PIN?** → the owner's master code, which opens Admin with the switch and leaves the company's PIN alone. An EnFact phone switched to Contractor keeps the PIN it had.

- **Contractor colours: splash and report covers only.** The company's colours no longer recolour the app's pages and testing screens, which keep the app's original navy and teal in both modes. The colours now show only on the Contractor splash screen and the report covers. Settings → Company → Colours (and the setup's Colours step) has a cover preview at the top, so you can still see what you're picking.

- **Stair setup: the stair Group field is gone.** A stair could be given a Group (Basement, Tower) that headed the stair list, the readings tabs and the general report. That was a mix-up with the Roof / Levels / Basement drop-downs in Review level layout, which stay as they were (just for finding your way around that page). The stair list and readings tabs are back to one plain list, and the general system testing report is one page with every stair.

- **Contractor cover without a logo: a tidier square.** The square on the cover now has the word (AFSS or PROJECTS) in big carved lettering, a short line in the company's accent colour under it, and what the report is in small spaced capitals ("Annual fire safety statement", "Project report").

- **Contractor setup: Use default.** On the Report logo step, **Use default** skips the logo and colours: the app keeps its usual navy and teal (still with no EnFact logos), and the company's name, in capitals in an outlined box, stands in for a logo on the home screen and the report cover. The PDF cover then has the familiar square in the middle with **AFSS** or **PROJECTS** in it, as on EnFact's cover but without EnFact's logo. **Default** is also the first choice in Colours (it replaces Harbour, which was the same colours), and any company without a logo gets the name box and the square.

- **Company setup file, for new phones.** Admin has a new **New phones** section. **Share setup file** saves one small file (e.g. "EnFact setup.inspecta") with this phone's mode, company name, logo and colours, ESR keyword changes and admin PIN. Whoever sets up phones keeps it. On a new phone, tap **Join a company** on the welcome screen (or Admin → **Load setup file**), pick the file and enter the admin PIN: the phone is set up to match, PIN included, and goes straight to the name prompt. The file doesn't hold the PIN itself, and won't load without it. Nothing about sites, findings or anyone's name is in it.

- **Contractor mode: no EnFact branding.** In Contractor mode:
  - The opening animation is the new intro (a shield drawing itself, or the company's logo with a shine) instead of EnFact's logo.
  - The home screen shows the company's logo, without "by EnFact"; the name prompt shows it too.
  - The PDF report cover is the company's: its dark colour, its logo top left, the logo very faint in the middle, the AFSS or Project Report label, accent bar and date badge in its colour.
  - Flow test and stair reports (PDF, Excel and their previews) carry the company's logo, or none until one is uploaded.
  - Standard corrective action wording that says "EnFact recommend…" says the company's name instead.

  EnFact mode keeps EnFact's splash, logo and cover.

- **Contractor mode: the company's colours everywhere.** Buttons, highlights, the camera, number pads, photo tools, the tour, flow and stair screens and Settings now all follow the company's colours, where some spots stayed EnFact teal and navy before. EnFact mode looks the same as ever.

- **Contractor mode: set up your company.** A new phone in Contractor mode opens on a welcome screen with **Set up your company**: the company name (on every report cover), its logo (upload a PNG or JPG; a preview shows it on a report cover, with a **White background behind logo** switch for dark logos) and its colours. Colours come three ways: 14 **Presets** (Harbour, Firetruck, Signal, Oxblood and more), **From logo** (three schemes built from the logo's own colours, best match first) or **Custom** (pick each of the three colours from the logo's colours, dark and bright swatches, or any colour). The app takes the company's colours straight away. Then the usual name prompt. Settings gets a **Company** section (Contractor mode only) to change the name, logo and colours later. EnFact mode looks exactly as before.

- **Two modes: EnFact and Contractor.** Admin's "Flow testing mode" switch is now just **Mode**, and it will soon decide more than flow tests: in Contractor mode the app will carry the company's own name, logo and colours instead of EnFact's. A newly installed phone now starts in **Contractor**; the office switches its phones to EnFact in Admin before handing them out. Phones already in use stay on EnFact, so nothing changes for the team.

## 10 November 2026

- **Flow test readings: no hint underneath.** The line under the readings ("Type the flow in L/min. RPM shows for a diesel pump…") is gone.

- **No more "e.g." examples in empty boxes.** Boxes that showed an example ("e.g. Chubb", "e.g. 2006", "Type the equipment, e.g. Fire pump 3" and so on) now show a plain label, such as Notes, Equipment, Name, Where, Level name or Report name, or nothing at all.

- **iPhone: the keyboard stays up when you tap Level + or −.** On the iPhone, tapping the level buttons (and the quick level chips, the defect type and category buttons) closed the keyboard first, so the level box jumped around the screen before it changed. It now stays put, as on Android.

- **Fixes from a check over the app.**
  - A finding's typed note, location and rectification are saved when the phone locks or you switch apps, so Android closing Inspecta in the background no longer loses them.
  - Retaking a photo keeps the old one until the new one is saved, so a failed save can't lose both.
  - Removing a stair that has readings now asks first (the readings stay saved but leave the test and report).
  - An open stair card in the setup showed "Stair 1"; it now shows the fan name like everywhere else.
  - Deleting a flow test that fails no longer leaves its dialog stuck on Deleting.

- **Stair pad: no < key.** The "below the meter" key, which looked like a back arrow, is gone, and Done is now two keys wide in its place. Readings already saved as below the meter still show as before.

- **"New site" is now "New job" everywhere.** The sheet that opens from the home screen and the tour say New job too. Sites are still called sites elsewhere ("Search sites", the site screens).

- **Stairs go by their fan name.** A stair is now shown as its fan, "SPF 1", or "SPF 1 · East stairwell" when a stairwell name is entered, on the setup, the readings and the report (where the stairwell sits on a second line under the fan). The app no longer makes up names like "Stair 4" that didn't match the fan. Every stair needs its fan name before the setup can be saved.

- **New job button.** The round + on the home screen is now a "+ New job" pill centred at the bottom, so it no longer hides the date and findings count of the card under it on small phones. The list fades out beneath it to show there's more to scroll, and the button has a light sweep and a soft glow.

- **Settings is shorter.** The In-app camera switch is gone: Inspecta's own camera is always used, and the phone's camera still steps in if it can't start. The Converter tool (L/s to L/min) is gone altogether.
- **Back up all data pulses amber when a backup is overdue.** When the Settings cog has its amber dot, the Back up all data row in Settings pulses amber to show where to go. It stops once a backup is made.

- **Error messages look like the app.** The eight messages that used the phone's plain pop-up (a failed export or share, a wrong keyword file, a photo that can't be turned) now use the app's own dialog, with a short title such as "Couldn't export the PDF" and "Please try again." underneath.

- **A change that doesn't save now says so.** If the phone refuses to save something (a finding, a reading, a site), the app shows "Couldn't save. The last change wasn't saved. Please try again." Before, only a full phone got a message, and a flow test reading that failed to save was dropped without a word.

- **Changing a stair's range asks first when it has readings.** Tapping Highest or Lowest level on a stair that's already been tested now warns that readings at levels outside the new range stay saved but won't show. It asks once per stair each time you open the setup.

- **Backup reminder.** The Settings cog on the home screen gets a small amber dot when nothing has been backed up for two weeks (or, if you've never backed up, once your oldest site is two weeks old). It clears as soon as you make a backup.

- **A screen that fails no longer blanks the app.** It shows "Something
  went wrong", with Try again and Back to home; before, every screen
  stayed blank until the app was closed. A flow test that somehow has no
  supply left opens with a blank one.
- **Looking after the data.** The app asks the phone to keep its storage
  (so the phone doesn't clear it when it runs short). If the phone is out
  of storage when something is saved, a message says so. Settings shows
  when the last backup was made, in place of the line under Back up all
  data.
- **Stair setup: a renamed level keeps its readings.** Changing a level
  in Review level layout (P2 to B2, a new name, or Change all) moves its
  readings in every stair test, and any doors added there, to the new
  name. Removing a level that has readings asks first.
- **Stair tests: what's added can be removed.** A door added at a level
  with + Door: open it and tap Remove door in the pad's heading (the last
  door added on that level; it asks first if the door has readings). A
  run: tap its "what changed" line, then Delete run. A test added to a
  stair test: ✕ beside it on the test page (its readings are kept and
  come back if it's added again; the last test stays). A Yes / No answer:
  ⌫ on the pad sets it back to not tested. The phone meter's saved
  reference: tap Ref. … ✕ to clear it.
- **Stair tests: General system testing.** A new kind of stair test for
  test, adjust, test again. It starts on velocities, with chips to add
  door force, closes & latches, pressure, noise and restoration. + Run
  asks what changed and starts the next run; each door then shows this
  run's reading with the last one beside it. Run 1 is "As found". The
  report prints run by run: a page per group of stairs, and for each run
  one table with its stairs side by side (only the stairs read in it).
- **New stair test: the kinds, reordered.** General system testing,
  Annual Testing, Commissioning, Three-monthly check, Custom. EnFact mode
  (the Flow testing mode switch in Admin) shows only General, Annual and
  Custom; Contractor mode shows all five.
- **Stair readings screen.** The stairs are cards across the top, so you
  change stair without going back. Each level is a row with a cell per
  door and a small dotted + Door at the end to add a door at that level.
  The pad is now 7 8 9 ⌫ / 4 5 6 ▲ / 1 2 3 ▼ / . 0 < Done; < records a
  velocity as below the meter ("<0.25"), which fails.
- **Marginal readings in yellow.** A velocity that passes within 0.1 m/s
  of the limit, or a door force within 5 N of it, is yellow on the
  readings screen and shaded yellow on the report, PDF and Excel. A fail
  is still red.
- **Stair setup: doors and groups.** Every level has one door; Doors on
  each level (− 1 +) sets more for the whole stair, and doors added while
  testing are listed on the stair with Remove. A stair can be given a
  Group (Basement, Tower): the list and the general report are headed by
  group. Tabs and tables name a stair by its name, else its fan (SPF 2).
- **Review level layout, in groups.** The levels are three drop-downs,
  Roof, Levels and Basement (car parks too), each showing its range and
  count. A group of up to six levels starts open, a bigger one closed.
  Changing a car park level to a basement (or back) asks "P1 is now B1.
  Do you want to change the other basement levels to match?".
## 6 November 2026

- **Build 9.2, out to coworkers.** Defect and Rectification notes on
  findings, in the Excel register and PDF; two suggested corrective
  actions when two defects match; thirteen new EnFact wordings
  (EF-36 to EF-48). BUILD_LABEL is now 9.2.

## 5 November 2026

- **Findings: Defect and Rectification notes.** On AFSS sites the Note
  box is now called Defect, with a Rectification notes box under it for
  the fix. In the Excel register your notes go first in the Corrective
  Action cell, in black under "Inspector notes:", with the suggested
  wording still under them in red. In the PDF they go under the level
  and location as "Rectification:". Left blank, nothing is added. The
  suggestion only reads the Defect box. Projects sites are unchanged.

## 4 November 2026

- **Suggested corrective action: two options.** When two common defects
  match a note (tied, or one just behind), the Excel cell shows both
  wordings as Option 1 and Option 2, best first, never more than two.
  A tie used to leave the cell blank.
- **Thirteen new EnFact wordings (EF-36 to EF-48)** from the 101 Miller
  St report: fire shutters and their strobes, hydrant obstruction,
  extinguisher tags and location signs, escutcheon plates, FFCP manual
  control, AHUs in fire mode, duct probes, covered or mis-zoned
  detectors, clipping tones, and alarms not reaching the ASE.

## 11 November 2026

- **Stair pressurisation out of Beta (test app).** The amber BETA tag on
  the home screen and the BETA ribbon on its New job button are gone.
- **Contractor mode for new phones.** A phone setting up Inspecta for the
  first time starts in Contractor mode; phones already in use stay in
  EnFact mode.
- **Company setup.** Contractor mode asks for the company's name, logo and
  colours, and Settings → Company changes them later. Use default skips
  it with EnFact's colours, a name box and the AFSS/Projects square.
- **The company's look throughout.** The company's colours replace the
  fixed teal and navy everywhere, and its name and logo show where
  EnFact's used to.
- **New splash and welcome.** The splash is the Inspecta logotype animated
  in the company's colours; the setup welcome shows the logotype and plays
  the lens reveal as the splash fades.
- **New app icon.** The icon drops the words; the app mark replaces the
  shield on the setup screen.
- **Share a company setup.** Admin can share the company setup as a file;
  on a new phone, Join a company reads it, so every phone matches.

## 29 October 2026

- **Build 9.1, out to coworkers.** Camera zoom dial with smooth lens
  changes; Mark up rotate, one-thumb circle handles, sharp measurement
  arrows; photos saved at about 1 MB, no saved marked-up copies, old
  exports cleared; Excel register keeps a finding's photos in its row,
  more than four in an Additional photos column. BUILD_LABEL is now 9.1.

## 27 October 2026

- **Build 9, out to coworkers.** The selfie camera and the volume-key
  shutter. BUILD_LABEL is now 9.

- **Camera: selfie camera.** A flip button to the right of the shutter
  switches to the front camera and back. The camera always opens on the
  back one, at 1×. No flash or .5× on the front camera.
- **Camera: volume keys take the photo.** While the camera is up, either
  volume key works the shutter (one photo per press) instead of changing
  the volume. In the app only, not the browser version.

## 26 October 2026

- **Build 8, out to coworkers.** Re-packed backups restore, clearer
  restore messages, and the restore animation. BUILD_LABEL is now 8.

- **Restore reads re-packed backups.** A backup that went through a
  computer or a cloud drive and came back compressed, or inside a folder,
  was refused as "not an Inspecta backup". It now restores. When a file
  really can't be used, the message says why: not a zip, no backup.json,
  damaged, or from a newer version of the app.

- **Restoring a backup shows it's working.** The packed-box animation
  now plays from the moment the backup file is picked, while the file is
  read and while sites and photos are added. Before, nothing showed while
  a big file was read, so the app looked frozen.

- **Build 7, out to coworkers.** Stair pressurisation tests (marked Beta)
  and the blue number pad on flow test readings go out through Google
  Play. BUILD_LABEL is now 7 (Settings shows "Inspecta · Build 7").

## 25 October 2026

- **Stair pressurisation marked Beta.** It's still being built but can be
  used: an amber BETA tag next to Stair pressurisation on the home screen,
  and a BETA ribbon on its button in New site. Nowhere else. Both come off
  when it's finished.
- **Stair tests: ambient noise.** The Noise section has an Ambient, fan
  off reading, one per stair, typed on the purple pad and labelled with
  the noisiest door it was taken at. Found a noisier door? Change
  Noisiest door and a Re-record ambient at … button lights up: it clears
  the old reading and opens the pad for the new one (the button is there
  any time to take it again). The AS 1851 record has no ambient column,
  so the report prints it under Max noise, stair ("ambient 64 dB(A) at
  3"), above the phone's reference.
- **Build 6, out to coworkers.** The in-app camera, photo markup, the speed
  work and flow equipment suggestions go out through Google Play. BUILD_LABEL
  is now 6 (Settings shows "Inspecta · Build 6"). The stair pressurisation
  tests stay on `test` for now.

## 1 October 2026

- **Stair setup: close a stair again.** An opened stair card has a ▴
  button next to Remove that folds it back to its one line.
- **Pulses on what to tap next.** Review level layout pulses purple until
  the stair's levels are looked over; + Add another stair pulses teal once
  every stair is folded away.
- **Fix: noise meter's reference tick.** "Ref. 71 ✓" stayed highlighted
  after Reset max or listening again; it's now ticked only while the max
  on screen is the one saved (the saved reference is still kept).
- **Fix: Done on a number pad no longer taps what's underneath it.**
  Editing a level in Review level layout and tapping Done kicked you out
  of the review: the pad closed as the finger went down, and the tap went
  on to Looks right ✓ beneath it. Done now saves the change and leaves you
  on the level layout. The same goes for every number pad (and the flow
  pad's Hide).
- **Stair setup: Review level layout.** Once a stair's highest and lowest
  levels are set, Review level layout opens with the suggested doors top
  to bottom; runs of numbered levels fold to one line (tap to open, ▴ Fold
  to close). Tap a level to Edit it (its type from the list, its number on
  the purple pad), Remove it, or add one above or below it: Level, Car
  park, Ground, Mezzanine, Basement, Roof, or a custom name for odd
  layouts (e.g. Plant room, shown as PR). Looks right ✓ folds the stair to
  one line so + Add another stair stands out; the stair card's purple
  Review level layout button opens it again. Changing the range after
  editing the levels asks first (Keep my edits / Change the range). The
  tests and report use the reviewed levels.
- **Car park levels**, numbered like basements (P1, P2…). The level type
  list now runs as a building does: Roof at the top, Basement at the
  bottom.
- **Fan name starts as "SPF-"** with the cursor after it, ready for the
  number (a bare "SPF-" isn't saved as a fan name).
- **Fan checks reworded** to say plainly what's checked, each with where
  it comes from in AS 1851-2012 underneath, and a ninth check: Back to
  normal afterwards (equipment and lamps).
- **Number pads for tests, in the test's colour.** Stair pressurisation
  and flow tests now type numbers on the app's own number pad, laid out
  and styled like the measuring tool's yellow pad: purple for stair
  pressurisation, blue for flow tests (the home screen's colours, as a
  see-through tint). ⌫ is red-pink and in the same place on every pad
  (third row, right), Done ✓ is bottom right, and keys press in and
  spring back.
- **Flow tests: no more Android keyboard on the readings.** On the upright
  page, tapping a number cell (readings, demand points) brings up the blue
  pad. It says which reading and column you're in; ‹ › step to the cell
  before or after (along the row, then on to the next reading); Done ✓ or
  Hide closes it, and the page scrolls so the cell stays above it. The
  full-screen keypad keeps its layout and Hide keypad, recoloured from
  teal to blue with the red-pink ⌫.
- **Stair setup, reworked.** The system page starts with no stairs: add
  them one at a time. The stair you're on is its own card (Name, Highest
  level, Lowest level, Fan name, Remove, and its door count); finished
  stairs fold to one line (e.g. "Front · B2 to 26 · 29 doors · Fan SPF-1")
  with Edit. Each level is a type (Level, Basement, Lower ground, Ground,
  Upper ground, Mezzanine or Roof) and, for Level and Basement, a number
  typed on the purple pad (Next › goes from highest to lowest). Ground is
  always included in a range that crosses it; lower / upper ground,
  mezzanine and roof only when they're one of the ends. The amber box is
  now headed Requirements and folds to one line once there's a stair. Site
  notes grow as you type and can't be dragged too small. Save and
  continue is at the bottom (it waits until there's a stair), and a stair
  left completely empty isn't kept.
- **Stair screens, tidied.** Fewer hints and shorter labels throughout:
  New stair test ("What are you testing?", one-line descriptions, Custom's
  tests only shown once Custom is picked); stair tabs by name with their
  progress; section cards with just the count and results; tests not in
  the kind under Additional tests, each with + Add; every-door readings as
  outlined buttons, a red outline on a fail, with the requirements on one
  line; the noise meter's buttons on one row; fan checks as Yes / No; the
  report's exports side by side.
- **Stair pressurisation (SPF) tests.** A new kind of site, Stair
  pressurisation, on + New site (the kinds are now a 2×2 grid), listed on
  the home screen in its own group with a violet staircase icon and an SPF
  tag. Set the system up once for the site: the AS 1668.1 edition it was
  built to and its type, which fill in an amber rules box (the doors open,
  as dot points, and the pass limits for that edition), then the stairs
  (name, bottom and top level, extra doors such as a plant room, and the
  fan) and site notes for the bottom of the report. Servicing is always
  AS 1851-2012.
- **Pick what you're testing.** A new stair test is a Three-monthly check,
  Annual Testing, Commissioning or Custom (pick the sections). Every
  section is optional and only the picked ones show: velocity, door force
  and door closes & latches at every door, plus noise, pressure
  restoration, pressure (1979) and fan checks once per stair. The stair
  tabs scroll sideways for any number of stairs.
- **Custom starts empty.** A new stair test no longer has Velocity
  picked before you choose anything: the Custom chips start blank and
  only light up once Custom is the kind you're on. With nothing picked,
  the button reads "Pick what you're testing" until you tick a section.
- **No Car park system type.** A 2015 system now offers Zone, Purge or
  Shutdown. Car parks almost always share the building's fire stairs, so a
  separate type didn't help; any system already set to Car park opens as
  Zone, the first 2015 type.
- **Set up the system first, step by step.** On a site whose system isn't
  set up yet, a new stair test now shows the order as numbered steps:
  1 · Set up the system (with its own button), and 2 · What are you
  testing today?, with the test kinds greyed out until the system's done.
  Once it's set up, the page is the usual one.
- **A simpler stair setup.** The Extra doors row is gone from each stair
  (the levels are the doors), a new stair no longer starts with G filled
  in as its bottom level, and the greyed-out example text in the stair
  and site notes boxes is gone.
- **Change the system any time.** Once a site's stair pressurisation
  system is set up, it sits at the top of the site's stair tests ("The
  system" on a stair pressurisation site, "Stair pressurisation system"
  in an AFSS or project site's Other tests) with an Edit button. Before,
  the only way back in was through + New stair test.
- **You move yourself.** Tap a level and type on the keypad: Done saves the
  reading and closes the keypad, and ▲▼ step a level when you want them.
  The app never moves you on. Each row shows the other door that's open,
  and fails show in red, with "N of M done · N fail · N to go" up top.
- **Phone sound meter.** The noise section has a phone meter for a
  reference check (Listen, the maximum, ±1 calibration). It saves the max
  as a reference only; type the calibrated meter's reading in yourself.
  The app now asks for the microphone the first time.
- **The stair report.** A page per stair with every column (level,
  adjacent door open, velocity, closes and latches, opening force), blank
  wherever a test wasn't done and red where it failed, then the once-a-stair
  results, the fan checks, notes and site notes. Preview it, then export
  PDF or Excel (a sheet per stair). Stair pages are added to the site's
  PDF and Excel reports too.
- **Other tests on AFSS and project sites.** The Flow testing tab is now
  Other tests. + Add a test offers a flow test or stair pressurisation (on
  an AFSS it starts as Annual Testing; you can change it). Export Other
  Tests Only lets you tick which tests to send, as PDF, Excel or both.
- Backups and restores include stair tests.
- Automated tests: the stair test checks wait for a new test to open
  before moving on (one sometimes ran early and stopped a phone build).

- **Flow tests: flows fill in from " Hg with your flow equipment.** The
  Equipment field in Test details now suggests flow equipment from
  EnFact's flow charts as you type (words in any order: "20t 80",
  "gcr 200", "annubar 150 sched"): Ambit 20T and 21T Accutubes on medium
  steel and Sched 40 pipe, and AWR 73 & 74 and GCR Diamond 2 annubars, 46
  in all. Pick one and every reading's flow is worked out from its " Hg
  (in teal), exactly as the chart gives it: the device's flow at 1 " Hg ×
  √" Hg. Change a " Hg and its flow follows. Type over a flow to use your
  own (it's kept); leave it empty and the worked-out one comes back. Past
  a device's limit (e.g. a 20T DN80 over 18 " Hg) the flow's orange, with
  a note to use the 21T. Equipment that isn't in the charts is kept as
  typed, and the flows are typed as before. Nothing else on the flow test
  changes; the worked-out flows go on the graph, the result and the
  exports like typed ones.

- **A stress test for big sites, and a quicker findings list.** A new
  test fills a site with 500 findings and 1,000 photos and times opening
  the findings list, scrolling it, opening a finding, coming back to the
  list, and adding 10 findings one after another with the camera (which
  mustn't slow down as it goes). It runs with the other tests on every
  push and before every build, so a change that makes big sites slow is
  caught. Against the version from before the speed work, it fails: the
  list took 1.6 s to open and 1.2 s to come back to; now it's about 0.25 s
  and 0.25 s.
  - While making it: the findings list now makes a screenful of rows
    straight away and the rest a batch a frame after, instead of all of
    them at once (making 500 rows held the list up for over a second).

- **Speed: less work per photo, and big sites stay quick.**
  - Each in-app camera photo is copied to the phone's gallery by Android
    straight from where the camera saved it. Before, the whole photo
    (~5 MB) was sent through to Android as text on every shot, holding the
    app up.
  - The work done on each photo in the background (its thumbnail, its
    marked-up copy, the copy the exports use; each decodes the full 12 MP
    photo) now waits while the camera's open and for a moment after it
    closes, and runs one at a time, so it never competes with the camera
    when you're adding findings quickly.
  - A site's findings list is read in three goes however many findings it
    has (it was one read per finding, then one per thumbnail), and it's
    kept in memory, so coming back to it from a finding is instant. Rows
    off screen aren't drawn.
  - A finding shows its photos from their small saved copies (~1.4 MP)
    instead of the 12 MP originals (~48 MB each to decode); the original
    loads only when you zoom in full screen. Full screen only makes the
    photo you're on and the ones either side.

- **Camera: no wait after a marked-up photo.** After marking up a photo,
  the next finding's camera could sit on "Opening camera…" for a couple of
  seconds: the photo wasn't saved until the copy with the marks drawn in
  had been made from the full 12 MP photo. Now the photo and its marks are
  saved straight away and the camera opens at once; the marked copy is
  drawn in the background a moment later, so it doesn't share the phone
  with the camera starting. Its thumbnail, the export copies and the photo
  zip wait for it, so nothing shows or exports the photo without its
  marks, and if the app's closed before it's made, it's made when next
  needed.

- **Camera: the shutter turns into Use ✓.** The shutter is now the same
  size as Use ✓ and in the same place (the middle of the space under the
  photo), so when you take a photo it turns into the teal tick with a
  little pop, and your thumb's already on it. Where there isn't room for
  the zoom above it, the zoom sits on the photo's bottom edge.

- **Camera: dotted navy round the picture instead of the live blur.** For
  speed: the live blur behind the picture is gone, and with it all the
  copying of the camera's picture. The space round the picture is now the
  app's navy with a fine grid of dots, darker towards the bottom, and a
  soft teal glow behind the shutter (and behind Use ✓ after it). It's a
  still picture painted once, so it costs nothing while the camera runs.
  The top and bottom buttons are solid navy to match.

- **Zero shutter lag: automatic only.** The switch in Settings › Photos is
  gone. The app already handles it by itself: if a photo comes back the
  same as the one before (the retake problem), zero shutter lag is turned
  off on that phone and the photo is taken again straight away.

- **Camera: the blurred background no longer slows the app down.** The
  blurred copy behind the picture was made by copying the whole picture,
  full size, several times a second, on the same part of the phone that
  runs the app's screen: the blur was choppy, the app sluggish and the
  camera slow to open. It's now copied at its tiny size straight off the
  graphics chip (a fraction of the work), so it can refresh more often and
  more smoothly, and it stops while you're looking at a photo. After the
  shutter, the blurred copy is made from a tiny version of the photo
  instead of the full 12 MP one.
- **Camera: Retake, Use and Mark up icons centred.** The round buttons'
  icons are drawn now, so they sit in the middle of their circles (the ↺
  text arrow sat off-centre).

- **Camera: after the shutter, Use ✓ is where the shutter was.** On the
  new tall-phone layout, Use ✓ is a big round teal button in the shutter's
  place, with ↺ Retake and ✎ Mark up as round buttons either side, over
  the blurred photo, so your thumb stays put: shutter, then Use. The
  shutter and these buttons sit in the middle of the space between the
  photo and Android's buttons at the bottom of the screen, on any phone.
  Where there's less room under the picture (e.g. a Galaxy S10 with its
  three buttons), the zoom goes on the picture's bottom edge to make room.

- **Camera on tall phones: the picture at the top, a blurred copy behind.**
  On a phone taller than the photo, the whole 4:3 picture now sits at the
  top, just under ✕, the finding and the flash, with the zoom and the
  shutter in the space under it. Instead of black, a blurred, darkened copy
  of the live picture fills the rest of the screen and moves with the
  camera. After the shutter the photo stays in the same place with its own
  blurred copy behind, and Retake / Mark up / Use underneath. The picture
  is still exactly what's in the photo; nothing's cropped. On a phone
  without the room, it's as before.

- **Camera: retake no longer brings back the old photo.** On some phones
  the Android camera's zero shutter lag (the photo is the moment you
  press) hands back an earlier picture instead of a new one. If a photo
  comes back the same as the one before, zero shutter lag is turned off
  on that phone and the photo is taken again, straight away. There's also
  a "Zero shutter lag" switch in Settings › Photos to turn it off by hand.
  On the browser camera, the shutter now waits for the picture to be
  moving again after ↺ Retake, so it can't grab the old still.
- **Camera: the flash is in the photo.** On some phones the flash went off
  but the photo was taken without it. With the flash on, the camera no
  longer uses zero shutter lag (which takes the photo from just before
  the press), and the flash stays lit as a torch until the photo's taken.

- **Markup fixes: Done no longer loses the photo, and back saves.**
  Marking up a photo straight from the camera and tapping Done could leave
  you on the findings list with the photo and marks gone: drawing the
  marks onto a full 12 MP photo was too much for the phone. The marked-up
  copy is now drawn at up to 2400 px (twice what the reports use), smaller
  again if needed, and if it still can't be drawn the photo and its marks
  are saved anyway. Android back in Mark up now keeps the marks, like
  Done, and returns to the finding (Cancel still throws them away).

- **(proper-camera-build) ⌫ on the measurement pad is red-pink**, so it
  stands out from the yellow keys.

- **(proper-camera-build) Measurements use a yellow number pad.** After
  drawing a measurement, a yellow number pad slides up over the markup
  tools instead of the phone's keyboard, like the flow test keypad: mm /
  cm / m, < and >, the numbers, ⌫ and Done ✓. Every key types at the
  cursor in the measurement's box on the photo (tap in the box to move
  it); a unit gets a space before it, and a decimal point with no number
  before it gets a 0 (.5 is 0.5). The photo makes room as the pad comes
  up, and tapping a measurement's number brings the pad back.

- **(proper-camera-build) Backups are back.** If Android's camera can't
  start, the browser camera opens instead (saying why for a few seconds;
  the reason is also kept in Settings › Photos), and if that can't
  either, the Android camera app.

- **(proper-camera-build) .5× uses the ultra-wide lens.** On phones that
  list the ultra-wide as a camera of its own, the camera finds it (the back
  lens that sees a good deal wider than the main one) and shows .5×;
  tapping it, or pinching out below 1×, switches to it, and 1× / 2× or
  pinching back in returns to the main lens.

- **(proper-camera-build) No backup camera: the camera says why it
  couldn't start.** If the camera can't start, the camera screen shows the
  reason with a Close button, instead of switching to another camera. The
  last reason is also kept in Settings › Photos. Android's camera now
  lets go of the camera properly when it fails.

- **(proper-camera-build) If Android's camera can't start, the in-app
  camera is used, and says why.** It had fallen back to the Android
  camera app without a word. Now the browser camera opens instead, with
  the reason shown at the top for a few seconds. Android's camera also
  tries again with plainer settings before giving up.

- **(proper-camera-build) Keeping the camera ready is off for now.** To
  see how quick Android's camera is from cold, it now stops as soon as
  the camera screen closes (the five-minute keep-ready is still there,
  switched off). It still starts the moment a finger touches a camera
  button.

- **(proper-camera-build branch) The camera on Android's own camera
  system.** On the phone, the in-app camera now runs on Android's camera
  system (CameraX) instead of the browser camera, with the same screen,
  start screen, quick check and ✎ Mark up. Photos are full size with the
  phone's own processing, taken the moment the shutter's pressed on
  phones that support it, upright however the phone's held; the flash is
  a real flash; zoom uses the phone's lenses, so .5× shows where there's
  an ultra-wide. It stays ready five minutes after use; Android closes it
  when the phone locks and opens it again on unlock, and after more than
  five minutes away it's stopped. Settings › Photos › In-app camera says
  which camera this build has.

- **The camera stays ready for five minutes, and comes back after
  unlocking.** After a photo, the camera stays ready for five minutes
  (was two). Android takes the camera away whenever the phone locks or
  you switch apps; if you come back within five minutes it's started again
  straight away, so it's ready by the time you tap. Away longer, it stays
  off until you next use it. On phones that don't name their cameras, the
  first open no longer opens the camera twice.

- **Instant shutter, smoother aperture.** The photo is now the camera's
  picture at the moment you press the shutter, so it's instant and nothing
  moves before it's taken (the full-size shot made Android stop, refocus
  and re-expose first, about half a second, long enough to blur it). The
  picture holds still on screen straight away. Photos are 1920 × 1440
  (4:3, about 2.8 MP), more than the reports use; the live picture runs
  at that size too, so the camera opens quicker and is lighter while kept
  ready. With the flash on, the light comes on for a third of a second
  first. The start screen's aperture is now six sliding blades instead of
  a redrawn mask, so it opens smoothly while the camera starts.

- **Teal shutter; tap a markup tool again to turn it off.** The camera's
  shutter button is teal. In ✎ Mark up, tapping the tool that's on (Circle,
  Measure, Arrow or Pen) turns it off, so taps and drags only pick, move
  and change the marks already there and never add new ones; tap a tool to
  add more. The camera now stays ready for two minutes after a photo.

- **The camera opens faster, with an EnFact start screen only when it's
  slow.** After a photo the camera keeps running for two minutes (stopping
  straight away if you leave the app), so Save & next, the + photo tile
  and Retake open it instantly; the camera buttons also start it the
  moment a finger touches them. If the picture still isn't there after
  0.3 s, an EnFact camera shows with its swoosh being traced round it, and
  when the picture comes through an aperture opens from the lens onto it.
  The zoom buttons show once the picture is live.

- **In-app camera fixes: main lens, zoom, flash, no grey ▶.** The camera
  opened the phone's ultra-wide lens on some phones (stuck at .5×, with
  no zoom or flash buttons); it now picks the main back camera, and asks
  for the camera's own zoom. Where a camera still offers no zoom, 1× / 2×
  (and pinch, up to 4×) zoom digitally, cropping the photo to match. The
  grey ▶ that showed for a moment before the camera started is gone.

- **In-app camera and ✎ Mark up.** + New finding, Save & next and the +
  photo tile now open Inspecta's own camera instead of the Android camera
  app: tap to focus, pinch or .5× / 1× / 2× to zoom (where the phone's
  camera allows), and a flash button that is simply on or off (it stays as
  you left it). After each shot there's a quick check: **↺ Retake**, **✎ Mark
  up** or **Use ✓**. Photos still go to the phone's gallery (DCIM/Inspecta)
  and keep the date stamp. A photo taken with the phone sideways comes out
  the right way up. If the in-app camera can't start, the Android camera
  opens as before; Settings › Photos › In-app camera switches back to it
  for good.
  **✎ Mark up** (from the quick check, or the button on a finding's photo):
  **◯ Circle** taps a red circle on; drag it to move, pinch (or the mouse
  wheel) to size it, drag its side handles to make an oval. **↔ Measure**
  drags a yellow double arrow between two points and asks for the
  measurement, typed with its unit (650 mm, 1.2 m); drag its ends to adjust,
  tap the number to change it. Smaller: Arrow, Pen, Delete, Undo. The
  original photo is kept, so ✎ Mark up opens the marks again to change
  them; the marked-up photo is what shows in the app (✎ on its thumbnail)
  and goes in the PDF, Excel and photos zip. Backups keep the marks.

- **Tour: Back button, and tips keep clear of the phone's bars.** Each tip
  has **‹ Back** (not on the first step, or a picked topic's first),
  taking the screen back with it (the New site sheet, the full screen
  readings and keypad...). Tips now stay inside the phone's status bar,
  navigation bar and cut-outs, turned ones too. The uncategorised step
  lights up the dialog's two buttons so its tip fits on smaller phones.
- **Tour fixes: tips no longer cover what they point at, and the sideways
  steps stay on screen.** Each tip now measures itself and goes below,
  above or beside what's lit up (or in a corner), never over it; on a
  small phone the page scrolls the lit-up part to the top to make room.
  On the sideways full-screen steps the tour lines up with the readings as
  they actually sit on the phone (status and navigation bars included),
  scrolls the Add reading row and ✕ into view, and makes sure the keypad
  is out. Tall areas are narrowed to the part that matters (the report's
  heading, the supply tabs, the report name). A test walks the whole tour
  on a smaller phone and checks every step.
- **New tutorial tour.** The tour is redone as 8 short topics (canvas
  TourFull): Sites (the + and the three kinds of site), Findings (camera or
  pen, photos, Save & next), ESR categories (Quick add, level, defect type,
  categorising at export), Flow tests on a site (the tab, the report's
  extra pages and tabs, a Flow testing site on its own), Entering a flow
  test (details and demand, the graph, readings, full screen with the
  keypad, adding and deleting readings and columns), Exporting,
  Customised reports, and Backups & settings. The welcome adds **Pick a
  topic** to run just one, and every tip has **☰ Topics** to jump about. A
  bar on each tip shows the topic and how far through it you are. The
  screens act out each step themselves (the New site sheet, Quick add, the
  uncategorised question, the full screen turned sideways with the tip
  turned too, the Create Customised Report sheet). It runs on example
  sites (an AFSS site with two findings, a flow test and a saved report,
  and a Flow testing site) that are deleted when it ends. Replaces the
  7-step first-time tour and the What's new tour.
- **Flow tests at the end of the report PDF.** An AFSS or project site's
  Share PDF now ends with a page per flow test (the ones with readings),
  the same page as the flow test export: details, demand, a table per
  supply with PASS / FAIL, the graph and the comments, footed "Flow test 1
  of 2" and so on.
- **Keypad keys show each press.** On the full-screen readings keypad, every
  key (Hide keypad too) presses in and springs back when tapped, even on a
  quick tap, so it's clear it registered (canvas FlowKeypadPress, option B).
- **Corrective actions learnt from Coles Turramurra and Coles Epping.** 15
  more defects get the wording EnFact wrote in those finished reports:
  façade compliance, fire collars fixed with nylon fasteners (or improperly
  fitted), penetration compliance reports, compartmentation drawings, stair
  nosings, auto door controls near a corner, mixed exit signage, maximum
  boost pressure signage, handwritten duties on the block plan, landing
  valve clearance, sprinkler heads under ductwork, no fire blanket, fire
  damper inspection records, PA not shutting down in fire mode and fire
  exit doors held open. Storz now also covers boosters (and "Stortz"), block
  plans missing duties, dampers installed incorrectly and exit lights not
  functioning. Notes that used to get the wrong wording (landing valve too
  close to the wall, hydrant coverage queries, roller or heavy doors, an
  obstructed egress button) now stay blank. Filler rows for documents not
  supplied (annual certification not to hand, hydrostatic and annual flow
  tests) are deliberately not learnt; of the tests, only a flow test not
  done is pre-filled (the 24 yearly head test entry is gone). Both reports' notes are unit tests.
- **Flow test sheets fill an A4 page.** A sheet with few columns (a hydrant's
  three) was squeezed into a third of the page with a small graph. Every
  flow test sheet is now an A4 page wide, portrait, its table columns
  sharing that width like the preview's, the graph across the page about
  half as tall as it is wide, and the logo in the top right corner.
- **Re-exporting the same file no longer fails to upload.** Each export of
  the same file gets its own name: the first as usual, then "(1)", "(2)" and
  so on (e.g. Coles Turramurra - Flow tests (1).xlsx), so a newer copy can go
  into the same OneDrive folder. Applies to reports (PDF, Excel, photos),
  flow test exports, backups and keyword files. A cancelled share doesn't
  use up a number.
- **Excel flow test sheets match the preview.** Each flow test sheet is now
  laid out exactly like the export preview and the PDF: title with the blue
  bar and the EnFact logo, the details and demand, a table per supply with
  the same headings and numbers (PASS / FAIL beside its name), the graph in
  the preview's colours with the legend on the right and the same axes, then
  the comments. Replaces the old EnFact template layout. A test now checks
  the Excel's tables against the preview's, cell for cell.
- **Graph axes fit any site.** Checked from a 3 L/s hydrant to a 20 000 L/min
  sprinkler: the last flow number no longer gets cut off on the right, and
  when every pressure is the same the line sits in the middle, not on the
  bottom edge.
- **Flow test graph axes labelled.** The in-app graph now says Flow (L/min)
  for sprinklers or Flow (L/s) for hydrants and combined systems along the
  bottom, and Pressure (kPa) up the side.
- **Excel: flow test sheets open in desktop Excel again.** Excel was
  "repairing" the flow test sheets and leaving them blank: the sheets copied
  the template's outline settings, which exceljs writes in an order Excel
  rejects. Those settings are dropped (they were Excel's defaults anyway).
- **Export Flow Tests Only (canvas FlowOnlyExport, option A).** An AFSS or
  project site's Flow tests tab has a button above + New flow test that
  opens the same flow test export a flow testing site has: a sheet per test
  with its graph in the Excel, a page per test in the PDF, no findings or
  photos. Back returns to the Flow tests tab.
- **Flow tests save straight away.** Every change is written as soon as it's
  typed (one write at a time, so an older copy never lands after a newer
  one), and again if the phone puts the app in the background, not 0.4 s
  later as before.
- **Readings without a flow say so.** Since flows are typed, a reading with
  a pressure but no flow can't go on the graph: an amber note under the
  graph says how many, and the result line says "Type the flow for each
  reading to graph it".
- **Build 5.** BUILD_LABEL is now 5 (Settings shows "Inspecta · Build 5").
- Tests: the build label check waits for the Settings page to slide in
  (it failed on GitHub's slower machine).
- **Advanced controls switch removed.** Defect type, level and ESR category
  are always offered (as with the switch on). Admin's switch is now just
  Flow testing mode (EnFact / Contractor).
- **Settings and Admin organised (canvas SettingsTidy).** Settings is its
  own page now (the gear opens it; back returns home), grouped under You,
  Flow testing, Backup, Help & updates and Admin, each row with a small
  coloured icon and a one-line hint. Admin is grouped the same way:
  Features (Advanced controls, Flow testing mode), ESR categories
  (Keywords), Security (Change PIN, Email recovery code) and Diagnostics
  (Last export timings). Back from Admin goes to Settings. Nothing added
  or removed.
- **Flow test Comments can't be shrunk away.** The box can still be dragged
  bigger, but never smaller than about three lines.
- **New site: the picked kind in its own colour (canvas NewSiteColours).**
  AFSS teal, Projects orange, Flow testing blue: a translucent fill and
  outline, matching the home page's group icons and site tags.
- **New site: the keyboard waits.** The + no longer opens the keyboard
  straight away; pick AFSS, Projects or Flow testing, then tap Site name.
- **Flows are typed, not worked out from " Hg.** The flow depends on the
  test equipment, so sprinkler and combined tests no longer fill the Flow
  column from " Hg (534.15 / 3440.5 × √" Hg) until each rig's figures are
  set up. Type the flow; tests already saved keep the flows typed in them.
- **No more getting stuck sideways.** Inspecta is locked upright on Android
  (full screen readings do their own turning), and the full screen checks
  again if the screen changes shape, laying itself flat on a sideways screen
  instead of turning a second time.
- **Save & close on a flow test.** Above Delete flow test, it saves anything
  still being typed and goes back to the flow tests list.
- **Customised reports: bulk refine sections start folded.** Level, Location,
  Type and ESR category are tap-to-open headings; a folded one shows how
  many are picked in it.
- **Full screen readings scroll from anywhere.** A drag that starts on a
  cell now scrolls the table (before, only the blank space did on Android,
  because a drag on a text box went to the box). A tap still picks the cell.
- The **Flow tests** tab on an AFSS / project site no longer says ALPHA TEST.
- **Full screen readings: the app's own number pad (canvas FlowKeypadB).**
  The phone's keyboard no longer comes up sideways. Tap a cell and a number
  pad slides in from the right (7 8 9 / 4 5 6 / 1 2 3 / . 0 ⌫);
  **Hide keypad ›** (or back) slides it off again and the table slides back
  to where it was. The first key after tapping a cell replaces it.
  - Cells are full size and the table scrolls both ways; the first column
    (" Hg, or L/s for hydrants) stays pinned on the left, with the reading
    number in its corner.
  - The keypad takes whatever room the columns leave (bigger keys on most
    EnFact tests), never narrower than its smallest size; with more columns
    the table scrolls under it.
  - **+ Column** moved to the top bar.
  - The keypad has faint teal keys and a soft amber **Hide keypad ›** bar.
  - With the keypad away, each reading has a translucent red **✕**;
    "Delete reading 3?" shows what's in it before Cancel / Delete.
  - **+ Add reading** is a dashed row where the next reading goes,
    numbered for it ("Add reading 6"); tapping it adds the reading there,
    flashes it, and opens the keypad on its first cell.

- **Combined systems (canvas FlowCombined / FlowCombinedDuty).**
  - **System pump duty**: the demand points, the first marked **Pump duty**
    (a filled diamond on the graph). A **L/min / L/s switch** on the card
    sets the unit for the duty, the readings' flow, the graph and the
    results; it starts on L/s, like hydrants. Switching converts what's
    entered. Every pump must clear every demand point on its own.
  - Pump names are now **Diesel pump / Electric pump** (numbered as before).
  - **Contractor mode** adds Year installed (test details), each pump's
    **cut-in** (recorded, not graphed), and **Temp °C and Oil pressure kPa**
    in full screen after RPM / Amps.
- **Suction from Tank / Town main** on every pump in every flow test (both
  modes). The Excel and PDF head each pump's results with it, e.g.
  "Diesel pump 1 - TANK (cut-in 790 kPa)"; full screen shows it at the top.
- Excel / PDF also carry Temp and Oil pressure columns and the year
  installed when they're filled in.

- **Flow test Excel in the same units as the app.** The Hydrant and
  Combined System tabs now give flows, demand points and the chart's flow
  axis in L/s (e.g. 4.5 L/s, not 270 L/min); the Sprinkler tab stays in
  L/min. Each block's heading says which ("Flow Rate (L/s)"), replacing the
  templates' fixed "l/min".
- **" Hg and flow side by side.** Instead of flipping between them,
  sprinkler (L/min) and combined system (L/s) tests show " Hg and Flow as two
  columns, upright and full screen, in EnFact and Contractor mode.
- **Not reaching the duty is a FAIL.** A pump whose readings stop short of a
  demand point's flow now fails ("Doesn't reach the demand of 1350 L/min
  (readings stop at 755.4 L/min)") instead of being left undecided.

- **Combined systems in L/s.** A combined system's flows are now shown in
  L/s like a hydrant's (the readings' " Hg ⇄ L/s column, demand points,
  graph, export preview and PDF). Sprinklers stay in L/min.

- **README: the plan for splitting into EnFact and Contractor apps** (one
  codebase, two editions), noted for later. No change to the app.
- **Home page: last site clear of the + button, and a bump at the ends.**
  The site list has room at the bottom so the last site scrolls up above the
  + button. Reaching the top or bottom of the list (or pulling past it) gives
  a small bump.
- **Flow test page order.** Now Test details, Demand points, the graph,
  Readings, then Comments.

- **Flow test tabs only when something was read.** An AFSS or project Excel
  (whole site or a customised report) now only gets a tab for a flow test
  that has readings in it; one started but left empty is left out.

- **Customised reports (export page, canvas ExportReports).** AFSS and
  project sites can export a chosen group of findings as its own report.
  **✎ Create Customised Report** on the export preview opens a sheet: name
  the report, then **Bulk refine findings**: **Skip** (translucent orange,
  nothing ticked to start) or tick whole groups at once, taken from the
  site's own findings (every finding, each level, location, defect type and
  ESR category, with counts). **Pick findings** shows the preview with a tick
  on each finding (All / None), then **Organise by** time taken or ESR
  category, and **Done**. Each report gets its own chip next to **Whole
  site** and is saved with the site (and in backups). Its PDF, Excel and
  photos only have its findings and are named after it (e.g. Harbour Tower -
  Level 1). Long-press a report's chip to change it or delete it (findings
  are never deleted). A report shows how many findings were added since it
  was made and aren't in it.

- **PDF: lots of photos on one finding carry on over the page.** A finding
  with more photos than fit on a page (AFSS and project reports) used to run
  off the bottom and get cut off. The photos now carry on onto the next page,
  two across, under the finding's title marked "(continued)".
- **Flow tests: Add a column is upright.** In the sideways full screen view,
  Add a column (and editing a column) now opens upright, the same way up as
  the keyboard, instead of turned with the readings.

- **Flow testing mode: EnFact or Contractor (Admin, canvas FlowModes).**
  Admin has a new Flow testing mode switch, starting on EnFact. In **EnFact**
  mode the graph always shows the discharge for every supply and the town
  main, with no line chips or More list and no suction lines; a supply's name
  list offers Town main, Electric pump or Diesel pump (numbered as before),
  plus Custom… / Rename… for anything else. **Contractor** mode is the app as
  it was: graph line options, suction, booster and jockey pumps. The exports
  follow the same mode. Tests keep their names and readings when the mode
  changes.

- **Full screen readings clear of the phone's bars.** Turned sideways, the
  readings were partly under the status bar (left) and the navigation buttons
  (right, over + add column and the ✕ remove buttons). Each side now keeps
  clear of the bar next to it.
- **Simpler readings table.** Sprinkler (and combined) tests: the first
  column switches between " Hg and L/min (no L/s). Hydrant tests: just the
  flow in L/s, with no " Hg column, in both views. RPM shows only for a diesel
  pump and Amps only for an electric (or jockey) pump; town main and other
  supplies have neither (a column already holding readings stays). The
  + RPM & Amps button and the flow unit switches are gone.
- **No prefilled readings.** New tests and + Add reading start with empty
  rows, with no suggested " Hg or L/s steps.
- **Update screen gears match the canvas.** The two turning gears are now
  drawn as on the board: chunky sloped teeth (16 and 10), a navy ring and a
  hub.

- **Matching the canvas more closely.** New site's AFSS / Projects / Flow
  testing buttons are now outlined, with the picked one a teal tint and teal
  outline (not solid teal). Each site on the home page has a small coloured
  tag (AFSS, Project, Flow). A flow testing site's page shows its name with
  "Flow testing" underneath and a Flow tag. Export Excel lists the sheet
  names, and added reading columns have a pale yellow heading in the Excel.
- **Site type icons.** The home page groups and the New site buttons now
  each have a small icon: AFSS a clipboard with a tick (teal), Projects a hard
  hat (orange), Flow testing a drop (blue).
- **Prefilled steps: faint numbers that clear when tapped.** The prefilled
  " Hg / L/s numbers no longer have a dashed teal outline or a PREFILL label;
  they're just shown in faint teal until something is read on their row.
  Tapping one clears it, ready to type; leave it without typing a new number
  and the prefilled value comes back.
- **Flow testing as its own site type (canvas FlowSiteType / FlowExports).**
  New site now offers AFSS, Projects and **Flow testing**; flow testing sites
  get their own group on the home page (with a count of flow tests). Opening
  one goes straight to its flow tests: no Findings tab, no photos. Its bottom
  bar has **Export** (above + New flow test), which shows a preview of the
  results, one page per flow test (swipe between them), laid out like the
  template: title and logo, location, date, equipment, tested by, demand, a
  table per supply with PASS / FAIL, the graph with its legend in a box on the
  right, and comments.
  - **Export PDF**: one A4 page per flow test, as previewed, with page
    numbers in the footer.
  - **Export Excel**: one sheet per flow test, named after the test, in the
    template layout with its chart (legend on the right, now boxed).
  - AFSS and project sites carry on as before (flow tests in the site's
    Excel).
- **Flow test readings: add your own columns, and a Comments box (canvas
  FlowColumns).** In full screen, a **+** after the headings adds a column
  (name and unit, or a quick pick: oil pressure, engine temp, fuel level,
  battery, jacket water) to every supply in the test. Added headings are
  dashed with a pencil: tap to rename, change the unit or remove (asks first
  if it has readings). The upright view is unchanged, with a line saying the
  added columns are in full screen. The Excel gets them after Amps.
  A **Comments** box under the readings replaces the one-line Comment in Test
  details; it's printed under the graph in the export.
- **Updating screen: two gears and a gear on the progress bar (canvas
  UpdateGearsLive).** Two meshed gears turn steadily (a pre-rendered video
  loop), and a small gear rolls along the progress bar under the percentage,
  sitting at the real download progress and turning as it rolls. If the
  download pauses the small gear stops while the big ones keep turning.
  Replaces the old gear-swap video and the three little step bars. (You'll see
  it on the update after the one that installs it, since the screen belongs to
  the version doing the updating.)
- **Converter tool hidden by default.** The L/s ⇄ L/min converter no longer
  shows on the Flow tests tab or inside a flow test. Turn it back on with the
  new **Converter tool** switch in Settings (per phone).
- **Flow test graph: choose the lines (canvas FlowLegend).** Under the
  graph's key, one row of small tick chips: **Discharge**, **Town main** and
  **Suction** switch a whole group on or off (Discharge and Town main start
  on, Suction off). **More ▾** opens the full list with a tick for every
  line: each supply's discharge and each supply's suction, with supplies
  named by hand marked "custom", plus All suction, Reset and Done. A chip
  whose group is only partly on shows a dash. Suction is drawn dotted in its
  supply's colour (it used to show only for the open supply, automatically).
  Ticks are saved with the flow test; pass / fail and the Excel chart are
  unchanged.
- **Flow tests: "reference" wording removed from the town main.** Town main
  is still drawn grey and dashed on the graph and still gets no PASS / FAIL,
  but the legend, readings, full screen and Excel no longer call it a
  reference (no REF tag, no REFERENCE box, Excel just says "Conclusion:"),
  since it isn't always one.
- **Flow test readings: prefilled steps, PASS / FAIL, town main as a
  reference, and full screen (from the canvas FlowPrefill board).**
  - New sprinkler tests start with " Hg 0, 2, 4, 6, 8, 10 filled in;
    new hydrant tests start with flows 0, 5, 10, 15, 20 L/s (hydrants now
    open in L/s). These are a prefill: dashed and dimmed with a small
    PREFILL tag until something is read on that row, and any of them can
    be changed. Rows still holding only the prefill stay off the graph and
    out of the Excel.
  - Hydrant readings lead with Flow (no " Hg flip on hydrants; the switch
    under Flow changes L/s and L/min). + Add reading carries on the steps
    and says what's next, e.g. (12 " Hg) or (25 L/s).
  - A PASS / FAIL box sits at the bottom of the screen for the supply
    you're on, judged against the demand (duty) points; the green line
    under the graph keeps the detail.
  - Town main is a reference only: it's drawn on the graph as a grey dashed
    line, marked REF in full screen, never passed or failed (its box reads
    REFERENCE), and its Excel block says "Conclusion: reference only".
  - **Full screen** button on the Readings card: the readings twist a
    quarter-turn to lie sideways with every column out (Flow, " Hg,
    Discharge, Suction, RPM, Amps; " Hg is marked optional for hydrants),
    the other supplies alongside to switch between, + Add reading, the
    result line and PASS / FAIL. Done or the back button twists it back.
- **Flow test readings: " Hg and Flow share a column that flips.** The
  readings now show just " Hg, Discharge and Suction (canvas option D).
  Tap **⇄ Flow** under " Hg and that column flips over, row by row, to
  show the flows (worked out from " Hg, or typed); tap **Flow ⇄** to flip
  back. The L/min ⇄ L/s switch is under Flow on the flipped side. Hydrant
  tests, whose flows are typed, open on the Flow side. **+ RPM & Amps**
  still adds its two columns (option P4), and the table fits them better
  now that Flow isn't a column of its own.
- **Flow tests refined (from the canvas).**
  - The Findings tab now takes most of the bar; Flow tests is a compact tab
    beside it, with ALPHA TEST under its name.
  - New Sprinkler and Hydrant tests start with one supply and no name
    (tab shows "Supply 1"); a combined system starts with two unnamed pumps.
  - The supply you're on has a pencil. Tap it for a floating list of names:
    Town main, Electric pump, Diesel pump, Booster pump, Jockey pump
    (Diesel and Electric for combined pumps), then Custom… (Rename… once it
    has a name) to type your own, and Remove.
  - Numbering is automatic: one of a kind keeps the plain name, two or more
    are numbered 1, 2, 3… in tab order, so there's never two "2"s. The list
    says what a pick will rename ("Diesel pump" becomes "Diesel pump 1"),
    and removing one renumbers the rest.
  - Removing a supply asks first, saying how many readings go with it.
  - The "Goes into the site's Excel…" line is now a small note at the end
    of the page instead of a bar fixed to the bottom of the screen, and the
    "Fill in whichever were tested…" hint is gone.

## 30 September 2026

- **Admin tidied: Keywords submenu, and Advanced controls moved in.** The
  Admin menu now has Advanced controls (the on/off switch, moved from
  Settings), Keywords, Last export timings, Change PIN and Email recovery
  code. Keywords opens a submenu with everything keyword related: ESR
  keywords, Learned keywords, Test a note, Share keyword changes, Load
  keyword file and Reset keywords. Settings no longer shows the Advanced
  controls switch; its Admin row says "Advanced controls, keywords".
- **Older photos' copies start straight after the splash.** The background
  job that makes export copies for older photos now starts as soon as the
  splash screen has gone (was 8 seconds after opening) and pauses 0.1 s
  between photos (was 0.4 s). It still waits while the app is in the
  background or an export is running (Android pauses the app then).
- **Export animations drawn live again, and shown for at least 4 s.** The
  PDF, Excel and photos zip loading pictures are drawn in the app again
  (as before they became videos); the backup and updating screens keep
  their videos. The export loading screen now stays up at least 4 seconds:
  if the file is ready sooner, the percentage runs smoothly from 0 to 100
  over those 4 seconds (it never runs ahead of the real progress), then
  the share menu opens. Export timings in Admin still record the real time.
- **Exports never wait on photo copies (failsafe).** A photo whose 1200 px
  export copy is ready is stamped from the copy, and the stamped photo is
  kept for next time, as before. A photo without its copy yet is now
  stamped straight from the original in one pass, the way the `main` app
  always has, instead of making the copy first and then stamping it
  (twice the work while the loading screen is up). Background copy making
  also waits while an export runs. In a phone-like test (10 photos, one
  core, graphics-chip drawing), an Excel export with no copies ready went
  from 142 s to 112 s (`main`: 76 s; the rest is the loading video, 77 s
  without it); with copies ready it takes 46 s.
- **Flow tests (alpha test).** A site now has two tabs under its name:
  **Findings** and **Flow tests** (marked ALPHA TEST). + New flow test
  offers Sprinkler, Hydrant, Combined system or a Blank sheet.
  - Sprinkler and Hydrant tests have a tab per supply, prefilled Town main,
    Electric pump and Diesel pump; the names can be changed (two diesels,
    say), + adds another and ✕ removes one. Only supplies with readings
    count. A combined system has a tab per pump (Diesel 1, Diesel 2).
  - Readings: " Hg, flow, discharge, suction, and RPM & Amps when opened.
    Flow fills in from " Hg (× 534.15 for sprinklers, × 3440.5 for a
    combined system, as on EnFact's sheets); hydrant flows are typed. Tap
    the unit under Flow for L/min or L/s.
  - The graph (axes fitted to the data) and a pass line per supply follow
    the readings and demand points as they're typed. Test details: date,
    equipment, tested by, comment. A converter tool (L/s ⇄ L/min) sits in
    the list and each test. Tests are deleted by swiping left or with
    Delete flow test, both asking first.
  - The site's Excel gets a tab per flow test in EnFact's own layout
    (their SPRINKLER, HYDRANT and Combined System sheets, logo included):
    a block per tested supply or pump (more blocks added as needed), PASS
    or FAIL in the Conclusion, and a real Excel chart of each discharge
    curve and the demand points. A blank sheet goes in as a plain table.
  - Flow tests are included in backups and deleted with their site.
- **Older photos get their export copies in the background.** Photos taken
  before the export copies existed now get theirs automatically, starting
  8 seconds after the app opens, one at a time with a short pause between,
  most recently worked-on sites first. It waits while the app is in the
  background or an export is running. So existing sites stop being slow on
  their first export without having to open them. New photos still get
  their copy just after they're taken.
- **Repeat exports are much quicker.** The date-stamped photos made for an
  Excel or PDF are now kept with each photo's 1200 px copy, so exporting
  the same site again reuses them instead of stamping every photo again.
  In a 30-photo test on a slowed-down browser: Excel 20.5 s the first time
  (making the copies), 3.7 s after; PDF 6.1 s, then 2.2 s. The PDF also
  takes the photos as raw bytes now, which uses much less memory.
- **Scan animation on the export preview.** While each preview photo is
  made, a teal line scans its box; when it's ready the photo is revealed
  top to bottom behind the line (canvas option PE).
- **Export timings in Admin.** Admin → Last export timings shows how long
  each stage of this phone's last export took, and how many photos already
  had their copy, to pin down a slow export on a particular phone.
- **Share without waiting for the preview.** The export screen shows the
  findings and enables Share Excel / Share PDF straight away; the preview
  photos fill in behind (grey boxes until they're ready) and pause while an
  export runs.
- **Awning wording updated.** The corrective action for an awning with a
  large overhang now gives both limits: less than 2.3 m (Ord 70) and
  2.5 m (1999 onwards).
- **Faster exports on slower phones.** Each photo now gets a smaller copy
  (1200 px, upright) made in the background soon after it's taken, and the
  PDF and Excel exports work from that instead of loading the full 12 MP
  photo every time. Photos already in the app get theirs when the export
  screen first opens. Exported photos are now 1200 px (were 1600 px),
  still around 600 dpi at the size they're printed. The photos zip and
  backups still use the full-resolution originals. In a 20-photo test on a
  slowed-down browser, an Excel export went from about 4.7 s to 1.7–2.5 s.
- **Share Excel is the main export button.** On the export screen, Share
  Excel is now the teal button on the right and Share PDF the plain one
  beside it.
- **Loading animations are now videos.** The PDF, Excel, photos zip and
  backup animations, and the gears on the updating screen, are played as
  pre-rendered videos instead of being drawn frame by frame, so they no
  longer stutter while the phone is busy building the export. The big
  percentage still climbs with the real progress; the picture just loops.
  The photos zip no longer counts photos on the pouch (the line under the
  title still does). `scripts/render-animations.mjs` re-renders the videos
  after a change to the pictures.
- **Test branch builds go to Inspecta Test on Play.** Every build of the
  `test` branch now publishes Inspecta Test to its own Play app's internal
  testing (no tickbox needed), so it updates on the owner's phone through
  Play. Builds of `main` only publish when asked, as before.
- **Updating screen.** After **Update now**, a full-screen updating screen
  replaces the slim download bar: gears turning, with a new teal gear
  rolling along the progress track as the update downloads (the real
  percentage), then the old gear drops out and the new one lifts into its
  place while it installs, and Play restarts the app into the new version
  on its own (no Restart button to tap). Android back doesn't close it.
- **Two corrective action wording fixes.** The sprinkler stop valve sign
  now cites AS 2118.1 (not AS 1670.1), and a note about detector
  **spacing** now asks for the original installer's certificate and DA
  approvals instead of "install additional smoke detectors" (a room with
  no detector still gets that).
- **Corrective actions learnt from the Strawberry Hills Hotel report.**
  12 new defects with EnFact's own wording from that report (extinguisher
  obstructed, sprinkler stop valve sign, sprinkler not maintained, flow
  test, 24 yearly head test, plant room storage, gas cylinders, external
  gong, AFSS on display out of date, electrical cupboard smoke seals, 5
  yearly SPL test, limited emergency lighting). Also fixed: "lack of exit
  signage" no longer gets the "not illuminated" wording, a sign that
  "does not indicate towards" the exit gets the wrong-direction wording,
  "does not drive open" is read as an auto door failing, and a low BOW
  sound level gets the EWIS volume wording. The report is now a test.
- **Inspecta Test through Google Play.** Each build now also makes a Play
  bundle of the test app (Inspecta Test, which installs beside the real
  one), and a new **Publish Inspecta Test to my phone** option on Run
  workflow sends it to its own Play app's internal testing, where only the
  owner tests it. Coworkers' app is not touched.
- **Inspecta Test gets its own upload key.** Play won't accept the real
  app's signing key for a second app, so Inspecta Test is signed with its
  own key when the TEST_KEYSTORE_BASE64 / TEST_KEYSTORE_PASSWORD secrets
  are set (and like the real app until then).
- **Rectified findings are closed in Excel.** Their Status / Date Closed
  shows the inspection date instead of "Open", and they get no suggested
  corrective action. Outstanding findings stay Open and keep theirs.
- **No more purple Ref cell in Excel.** A Ref kept from an old report
  (a number at the start of the note) is no longer tinted purple; the
  Rectified / Outstanding word under the Ref and the Risk Level colour
  show it instead.
- **Outstanding defect type (AFSS only).** The defect type picker now ends
  with a **From a previous inspection** heading holding **Rectified** and a
  new **Outstanding** (purple), for items raised at an earlier inspection
  that are fixed or still not fixed. Neither is offered on Projects sites.
  In the AFSS Excel, the Ref cell of these findings now shows the word
  **Rectified** (blue) or **Outstanding** (purple) in bold under the ref.
- **New loading animations.** The plain progress ring is replaced with a
  picture for each job, moving with the real progress: fire-safety kit
  (extinguisher, EXIT sign, sprinkler, fire door) riding a conveyor into a
  report for **PDFs**, a spreadsheet filling in row by row for **Excel**,
  photos dropping into a pouch that zips shut for the **photos zip**
  (counting the photos), and sites, findings and photos packed into a box
  that's taped shut for **backups**. Restoring a backup keeps the ring.
- **Confidence on each suggested corrective action.** Every red
  suggestion in the Excel now starts with a bold **Confidence: High /
  Medium / Low** line. High: the note itself names both the thing and the
  problem, under a specific ESR item, and nothing else matched. Low: the
  note only names the problem and the ESR category supplied the rest.
  Medium: in between, or a second common defect also fitted. Check the
  Lows first.
- **Corrective action prefill: correct or blank.** After a real report
  where half the red suggestions were wrong, the prefill now only fills in
  when the finding is filed under an ESR category that defect belongs to
  (uncategorised findings stay blank), no longer guesses at typos (it had
  read "point" as "paint"), and no longer lets the category stand in for
  the key words. It also knows EnFact shorthand like POT and EEL, and has
  EnFact's wording for awnings 2.5 m or wider without sprinkler coverage.
  On that report: the 5 wrong suggestions are gone (4 now blank, the
  awning one now correct), the 5 correct ones stay.
- **Updates show straight away.** After an update (the **Restart** button,
  or just reopening the app) the new version now appears immediately,
  without having to swipe the app out of the recent-apps tray. The cause
  was the web version's offline cache, which the Android app didn't need
  but was still using, so it kept showing the previous version's screens.
  It's now switched off and cleared inside the app (the web version keeps
  it). The first time the updated app opens it may flash and reload once
  while it clears the old copy.
- **Projects reports.** Sites created as Projects no longer use ESR
  categories: no category box on the finding screen, no category tag in
  the findings list, and no "Categorise now" prompt when exporting. Their
  reports list findings in the order the photos were taken (a note-only
  finding goes by when it was written), with no section headings. The
  Excel is a simple register: **Photo · Location · Notes · Date · Risk
  level**, the photos first (several stacked in one cell) and the date with
  the time the photo was taken. AFSS sites and reports are unchanged.

## 29 September 2026

- **Test versions are labelled.** An app built from any branch other than
  `main` (now the `test` branch) shows a **Test version** tag at the top
  of the splash screen and "Test version" after the build number in
  Settings. Builds from `main` look exactly as before.
- **Corrective actions pre-filled in the Excel.** When a finding's note is
  clearly one of EnFact's 65 common defects (e.g. "fire door held open with
  a wedge", "exit sign not illuminated"), the Excel register's Corrective
  Action column gets that defect's standard report wording, in red so it's
  checked before the report goes out. Unclear or unusual findings stay
  blank. Nothing changes in the app or the PDF. The list is fixed for now.
- **New splash screen (Build 4).** The EnFact swoosh draws itself with a
  teal shine on its leading edge, the letters bounce up as it lands and
  the shine carries across them; then "Inspecta" flickers on like a neon
  sign and cools to white while "Site inspection tool" fades in at the
  bottom. About three seconds, over a faint blueprint grid, then it fades
  into the app as before. Settings now shows **Build 4**.
- **First-time tour.** Everyone gets a welcome once (new users after
  entering their name, people already using the app on the first opening
  after this update) and can take a one-minute tour: the screen dims and one button at a time
  is lit up with a tip, moving screen to screen on Next (new site, new
  finding with camera / pen, Save & next, ESR category and "no rush",
  export, Settings). It runs on a temporary Example site that's removed
  at the end. Settings has **Replay tour**.
- **Tour wording.** The ESR tip now says "suggests the category it fits"
  (was "ESR item").

## 28 September 2026

- **Notepad removed.** The Notepad row and page are gone again; note-only
  findings (the pen button) cover the same need. Anything already typed
  into a Notepad stays in the phone's data and backups, just not shown.
- **Update popup.** When a new version is out on Google Play, Inspecta
  says so when it opens: **Update now** downloads it in the background
  (a small bar shows progress, keep working), then **Restart** switches to
  it in a few seconds. **Later** asks again next time the app opens.
  Settings has a **Check for updates** row too. Only in the app installed
  from Play. This version itself still arrives the old way, through the
  Play Store.
- **Notepad for each site.** A Notepad row sits at the top of every site's
  findings. It opens a blank page for your own jottings (things to check
  later, FER notes), saved as you type. It's never in the PDF, Excel or
  photos zip, but it is kept in backups with the site.
- **Build 3.** The first build sent to coworkers through Google Play
  (Settings shows "Inspecta · Build 3").
- **Google Play set-up (for automatic updates).** The APK build now also
  makes the file Google Play needs, and has a **Publish to coworkers** tick
  box that sends the build to the Play internal testing track, so Play
  updates everyone's phone. Plus a one-off option to hand Play the app's
  existing signing key, so the Play version installs over the current app
  and keeps its data.
- **New app icon.** The new Inspecta by Enfact icon (building and tick) on
  the phone's home screen, in the app's header and for the web version.
  The test app uses the same icon on orange.
- **Photos from the gallery.** On a finding, a new picture tile after the
  dashed **+** opens the phone's photo picker: pick one or several and
  they're added after the finding's other photos. A finding with no photo
  yet has a **Choose from gallery** button on its empty photo box. Gallery
  photos are stamped with the date and time they were taken (from the
  photo), or the time they were added if the phone can't tell.
- **+ and gallery always in reach.** With lots of photos the thumbnails
  scroll sideways, fading at the edge, while the + and gallery tiles stay
  pinned on the right.
- **Findings without a photo.** "Save & next finding" and "+ New finding"
  are now split: the small pen part on the left starts the next finding
  with no photo (no camera, keyboard up on the Note, level carried over
  as usual); the camera part works as before. A photo can still be added
  later from the photo box. A finding left completely empty (no photo,
  note, location, type or category) isn't kept, so a stray tap on the
  pen leaves nothing behind.
- **Full-screen photos.** On a finding, tap the big photo to see it full
  screen on black, with the note and location. Swipe sideways for the
  finding's other photos, pinch or double-tap to zoom, tap once to hide
  the buttons. Drag it down (or up), tap ✕ or press Android back to close
  it; it shrinks back into its spot. Adding another photo is now only the
  dashed **+** tile (a finding with no photo still opens the camera from
  the photo area).

## 25 September 2026

- **"Skip tests" option for APK builds.** Actions → Build Android APK →
  Run workflow now has a **Skip tests** tick box (off by default) to
  build without waiting for, or being stopped by, the tests.
- **Backup and restore.** Settings → **Back up all data** saves every
  site, finding and photo in one file to share (e.g. to OneDrive).
  **Restore from backup** adds the sites from a backup file, for a new
  phone or to hand a site to a coworker. Sites already on the phone are
  never overwritten or duplicated.
- **Storage kept safe.** The app asks Android to keep its data instead of
  clearing it when the phone runs low on space.
- **Build number in Settings.** "Inspecta · Build 2" at the bottom of
  Settings (also the Android version name). It only changes when a build
  is handed out.
- **Automated tests in the project.** The checks run before each change
  (suggestions, reports, Categorise, admin, backup, upgrades) now live
  in the repo and run on GitHub on every push; the APK build only
  happens if they pass.
- **"‹ Previous" on the Categorise screen.** A mis-tap moves straight on,
  so you can now step back through the findings you've been through.
  The earlier finding shows "You picked …" with that category
  highlighted: tap another to change it (what was learnt from the wrong
  pick is taken back), or "Keep & next". A skipped one says so and can
  be picked or skipped again.
- **Old numbers tinted purple in Excel.** A Ref kept from an old report
  (e.g. 1.8.3 from a note "1.8.3 still present") has its cell filled
  pale purple, so carried-over defects stand out.
- **Old report numbers recognised.** A note like "1.8.1 still present"
  suggests 1.8 first (read level by level: 6.3.4.2 → 6.3.4, 1.10.3 →
  1.10, 13.2 → 13). It counts at the start of a note, or anywhere with
  three or more parts; measurements like "2.4 m high" are ignored.
- **Old numbers kept in the report.** In the Excel, a finding whose note
  starts with its old number keeps it as its Ref (e.g. 1.8.3), listed
  first; new findings in that category count on after it (1.8.4…).
- **Excel Ref aligned top-left** in finding rows.
- **Admin → Learned keywords.** Shows the words this phone has learned
  from your category picks and where each points, with how many picks.
  Remove a wrong one, turn a good one into a proper keyword ("Make
  keyword"), or forget everything learned.
- **Mis-taps aren't learned.** Changing or clearing a category takes back
  what was learned from the earlier pick.
- **6.3 shown as context when picking.** In Quick add, the Categorise
  screen and Browse all, 6.3.1–6.3.4 now sit under a light-yellow
  "6.3 Fire control operation…" label (not a button), indented, like
  the yellow row in the reports. The picked category card also shows
  the 6.3 line in yellow under the section.
- **1.4 full name.** "Penetrations to fire resisting elements" now reads
  in full as on the company ESR list ("…(includes fire walls; smoke
  walls; …access panels and control joints)"), in the app and reports.
- **Yellow 6.3 row in reports.** Like the company spreadsheet, findings in
  6.3.1–6.3.4 now sit under a light yellow "6.3 Fire control operation…"
  row between the blue 6 and the grey sub-categories, in Excel, the PDF
  and the export preview.
- **6.3 is a heading only.** It can't be picked any more (it only holds
  6.3.1–6.3.4); in Browse all it shows as a label above them. Its
  keywords ("fire mode", "HVAC", "air conditioning"…) now suggest 6.3.1
  (and 6.3.2 weakly). The rule throughout: findings go under grey rows,
  or straight under a blue row that has no grey rows (4, 12, 13).
- **"4.1 General" removed.** Emergency Lighting has no sub-categories
  now: its findings go straight under the blue "4 Emergency Lighting"
  row, like 12 and 13. Findings already tagged 4.1 move to 4
  automatically when the app updates, and so do keyword changes and what
  the phone has learnt.
- **Fix: admin keyword changes now survive closing the app.** They were
  being lost on every restart (only the current session kept them).
- **Sprinkler suggestions favour 5.6.** "Sprinkler" and "bulb" are now
  only weak hints for 1.10 Wall wetting sprinklers, so 5.6 Fire
  Sprinkler Systems comes first. Notes that say "wall wetting" (or
  "drencher") still suggest 1.10 first.
- **Keyword changes from the admin file built in.** 1.10 Wall wetting
  sprinklers gains "sprinkler" and "bulb"; 5.6 Fire Sprinkler Systems
  gains "bulb" and the weak hint "concealed". A phone that already has
  these as its own changes counts them once.
- **Master recovery code for the admin PIN.** "Forgot PIN?" now also
  accepts a master code that works on every phone with no setup, so a
  forgotten PIN no longer needs the per-phone code emailed beforehand.
  The code itself isn't in the app (only a scrambled fingerprint of it),
  so it can't be read out; the owner keeps it. The emailed per-phone code
  still works too.
- **ESR category "Quick add" box.** On the finding screen the category now
  starts as one closed box, "Quick add". Tap it to drop down the
  suggestions (same as before); tap it again to fold them away. Picking
  closes it and shows the picked category; "Change" opens the list with
  the box reading "Change category" (tap it to cancel). The Categorise
  screen at export is unchanged.
- **"Decal" keyword.** Suggests 3.1 Illuminated exit signs first, then
  4.1 Emergency Lighting.
- **Admin menu (Settings → Admin).** PIN protected (starts as 2021).
  - **ESR keywords:** every category with its keywords, searchable. Add
    a keyword as near-certain, normal or a weak hint, or remove one;
    your changes show in teal and the category is marked EDITED. "Try
    it" shows the top 5 for a sample note as you edit.
  - **Test a note:** the top 5 for any note, with the keywords that
    matched and their scores.
  - **Share keyword changes / Load keyword file:** send your changes as
    a small file and load it on another phone (it replaces that phone's
    changes), or send it to have them built into the app.
  - **Change PIN.** **Email recovery code:** sends yourself a code (via
    the share menu); "Forgot PIN?" on the PIN screen takes it and lets
    you choose a new PIN. Email it to yourself once on each phone.
  - **Reset keywords:** back to the built-in list.
  - Keyword changes apply to that phone only, on top of what each phone
    learns from its own picks.
- **More ESR shorthand.** "FHR" and "HR" now suggest 5.4 Fire hose reel
  systems first. "EEL" (emergency exit lighting) suggests 4.1 Emergency
  Lighting first, then 3.1 Illuminated exit signs.
- **Findings without a photo are now in the PDF.** They used to be left
  out; now they appear like any other finding, with a dashed "No photo"
  box where the photos would go (the export preview shows the same).
  The Excel file already included them.
- **Test app ("Inspecta Test").** Every GitHub Actions build now makes a
  second APK, `inspecta-test-apk`, next to the normal one. It installs
  beside the real Inspecta instead of replacing it, with an orange icon
  and the name "Inspecta Test", and keeps its own sites and findings, so
  testing never touches real inspections. It starts empty.
- **ESR category fixes.**
  - Long category names now wrap onto more lines instead of being cut
    off, in the suggestions, the picked category and Browse all.
  - The Android back button works as it did before categories: one
    press saves the finding and goes to the list, even with the
    category list open (it just closes). With the export popup open,
    back goes to the findings list.
- **ESR categories (Advanced).** Findings can now be tagged with an ESR
  category from the company list (13 sections, e.g. "1.6 Fire Doors").
  - **On the finding screen**, at the bottom: as you type the note, the 5
    most likely categories appear, grouped under their section in grey.
    Tap one to pick it. ✕ clears it, "Change" shows the suggestions
    again, and "Browse all categories" opens the full list with a search
    box. It's optional: anything not picked is Uncategorised. It doesn't
    carry over to the next finding.
  - **Suggestions** work offline, with no AI service. They come from
    keywords for every item ("extinguisher" → 5.5, "damper" → 6.3.4,
    "EWIS" → 8.1…), cope with plurals and small typos, and learn from
    your picks, so your own shorthand ranks your usual choice first.
  - **The findings list** shows a small category number on each row.
    The list's order doesn't change.
  - **Before a PDF or Excel export**, if any findings are uncategorised, a
    popup offers **Categorise now** or **Export anyway**. Categorise now
    goes through them one at a time with their suggestions. **Skip
    finding** leaves one for later; skipped ones come round again, in
    yellow, until they're done or you tap **Skip to export**.
  - **PDF, Excel and the export preview** group findings under a blue
    heading per section and a grey one per item, in the list's order,
    with Uncategorised last. Similar findings (e.g. "Exit sign not
    illuminated" ×3) sit together. Excel's Ref column reads 1.6.1,
    1.6.2… Only sections with findings appear.
  - **Unchanged:** sites with no categories export exactly as before,
    and the photos zip stays the same.
  - **Android back button:** it now also closes the category list, and
    the export popup, first.
- **Project tidy-up before merging to main.**
  - Removed an unused leftover file (`public/icons.svg`, template social
    icons).
  - Made internal-only code names private.
  - Added a `.gitignore` so build folders (`node_modules`, `dist`) no
    longer show up as changes.
  - No change to how the app works: the full test run (13 areas)
    passes.
- **Changelog added.** This file: plain-English notes for every change
  from now on.
- **"Save & close" button.** The finding screen's left button, which
  used to say "View findings", now says what it does: it saves the
  finding and goes back to the list.
- **Android back button fixed.** Back now goes up the app instead of
  through history: finding → findings list → dashboard → close the app.
  It no longer drops you into old findings. Back from a finding also
  **saves it first**. Before, it lost anything you'd just typed. With
  the defect type picker open, back just closes the picker.
- **Site thumbnails.** Each site on the dashboard shows its first
  finding's photo instead of the building icon. Sites with no photos
  keep the icon.
- **Location suggestions.** While typing a location, up to 3 buttons
  suggest locations already used on the same site, filtered as you
  type. Tap one to fill it in. Works in regular and Advanced mode.
- **"Rectified" defect type.** A sixth defect type in light blue
  (`#00B0F0`), shown in the app, PDF and Excel. Defect bubbles also got
  a little extra word spacing so "Note only" reads as two words.

## 24 September 2026

- **Advanced mode on by default.** New installs start with it on. Anyone
  who has turned it off keeps it off.
- **Dashboard title.** "Inspecta" is now as tall as the logo icon, with
  the small teal "BY ENFACT" beside it.
- **Font bundled with the app.** Manrope used to load from the internet,
  so offline on site the app and photo stamps fell back to the phone's
  default font. It's now built in.
- **Settings gear.** The dashboard's initials button is now a gear icon.
  It opens Settings as before.
- **Swipe to delete findings.** Like sites: swipe a finding left, tap the
  bin, confirm. The red delete panel behind site and finding rows no
  longer peeks out while the list animates in.
- **Send Photos Only.** A new export button: every photo on the site at
  full resolution, time-stamped, in one zip named after the site, with
  a site-named folder inside. Files are named
  `01 - Level 25 - Kitchen.jpg`. Share it to OneDrive, then Extract All
  on the laptop.
- **Speed and memory.**
  - The findings list and photo strip use small saved thumbnails.
  - The export preview uses small copies.
  - PDF and Excel photos are capped at 1600 px, so files are about 3×
    smaller and exports use about 5× less memory.
  - The PDF and Excel tools only load when you open the Export screen.
- **Tidy-up.** Removed unused images and a package. The logo images are
  much smaller, so the app starts faster. The README is updated.
- **Keyboard.** The field you're typing in always stays visible above the
  keyboard, including the Level box and its buttons.
- **Progress ring.** A loading ring with a percentage while the PDF,
  Excel file or photos zip is prepared.
- **Photo timestamps.** Larger (matched to the supplied mockup), time
  then date (`02:52 AM - 24/09/26`), and never cut off in the PDF.
- **Defect colours.** Now Excel's standard Red, Gold, Green and Light
  Green.
- **Fixes.**
  - Defect type opens on the first tap.
  - The thumbnail row is no longer squashed.
  - Excel photos are the right way up and have timestamps.
- **Report dates.** The PDF cover and the Excel "Date identified" use the
  day the findings were entered.
- **Excel export.** Fills the company findings template: location,
  description with 5 cm photos, date, colour-filled risk level, and
  status "Open".
- **Level field (Advanced).** Type `25` for "Level 25", −/+ buttons, and
  quick buttons for Ground, Basement, Mezzanine and Roof. It carries over
  to the next finding; ✕ clears it.
- **Defect type (Advanced).** Optional colour-coded defect type on each
  finding, shown in the list, PDF and Excel.
- **Settings menu and Advanced controls switch.**
