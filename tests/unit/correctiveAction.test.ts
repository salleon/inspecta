// Pre-filled corrective action: a note that's clearly one of the common
// defects, filed under that defect's ESR category, gets its Report Wording;
// anything unclear stays blank (a wrong one is worse than none).
import { test } from "node:test";
import assert from "node:assert/strict";
import { commonDefectFor, suggestionFor } from "../../src/lib/correctiveAction";
import { COMMON_DEFECTS } from "../../src/lib/commonDefects";

const id = (note: string, category?: string) => commonDefectFor(note, category)?.id;

test("common notes under their category find their defect", () => {
  const cases: [string, string, string][] = [
    ["Fire door held open with a wedge", "1.6", "CI-02"],
    ["Stair 2 fire door not latching", "1.6", "CI-06"],
    ["Pipe penetration through wall unsealed", "1.4", "CI-01"],
    ["Exit sign not illuminated at level 3 lobby", "3.1", "CI-30"],
    ["Exit sign pointing wrong direction", "3.1", "CI-31"],
    ["Storage within 500mm of sprinkler heads", "5.6", "CI-49"],
    ["Sprinkler bulb painted over", "5.6", "CI-53"],
    ["Hose reel cupboard used for storage of cleaning equipment", "5.4", "CI-45"],
    ["Fire extinguisher missing from bracket", "5.5", "CI-47"],
    ["Boxes stored in fire stair obstructing path of travel", "2.2", "CI-12"],
    ["Automatic sliding doors didn't open during fire trip", "2.5", "CI-20"],
    ["Fan isolator missing 003 lock", "6.1", "CI-61"],
    ["Evacuation diagram outdated", "12", "CI-65"],
  ];
  for (const [note, category, want] of cases) assert.equal(id(note, category), want, note);
});

test("EEL out, filed under Emergency Lighting, gets the exit sign wording", () => {
  assert.equal(id("Eel out", "4.1"), "CI-30");
  assert.equal(id("Eel out", "4"), "CI-30");
  assert.equal(id("Exit sign out", "4"), "CI-30");
  assert.equal(id("Exit light not on", "3.1"), "CI-30");
  // under 4 the note must name the exit sign: an emergency light is not one
  assert.equal(id("Emergency light out", "4"), undefined);
  assert.equal(id("Light out", "4"), undefined);
  assert.equal(id("Exit way out blocked", "4"), undefined);
});

test("obstructed path of travel: the BCA D1.6 wording, not EP&A cl 109, and never twice", () => {
  for (const note of ["Path of travel completely obstructed", "Path of travel obstructed, not 1m wide"]) {
    const s = suggestionFor(note, "2.4");
    assert.match(s?.defect.wording ?? "", /^As per BCA D1\.6, paths of travel must be at least 1m wide/, note);
    assert.equal(s?.alternative, undefined, note);
  }
  assert.ok(!COMMON_DEFECTS.some((d) => d.wording.includes("cl 109")));
});

test("no ESR category, or the wrong one: nothing", () => {
  assert.equal(id("Fire door held open with a wedge"), undefined);
  assert.equal(id("Fire door held open with a wedge", "5.6"), undefined);
  assert.equal(id("Exit sign not illuminated", "5.5"), undefined);
});

test("the category can stand in for the subject, never for the specific words", () => {
  assert.equal(id("held open with a wedge", "1.6"), "CI-02");
  assert.equal(id("not illuminated", "3.1"), "CI-30");
  assert.equal(id("Electric sprinkler pump noisy", "5.6"), undefined, "not the spare sprinkler box");
});

test("no guessing at typos", () => {
  // "point" is not "paint": once wrongly read as a painted head; now the
  // Storz wording, as the finished report has it ("stortz" is a spelling
  // the table lists, not a guess)
  assert.equal(id("Sprinkler booster points has no stortz installed", "5.1"), "CI-40", "point is not paint");
  assert.equal(id("sprinkler head point", "5.6"), undefined);
});

// A real report (Coles Turramurra) with the engineer's verdicts: the ones
// marked wrong must not come back, the ones marked right must stay.
test("real report: the wrong ones are gone, the right ones stay", () => {
  const rows: [string, string, string | undefined][] = [
    // marked correct
    ["POT obstructed \nFinal egress", "2.4", "CI-12"],
    ["Final egress Door obstructed \n2.1.3", "2.4", "CI-12"],
    ["EEL not lit", "3.1", "CI-30"],
    ["3.3.1 \nSignage required on final egress Door", "3.3", "CI-04"],
    ["5.6.2\nStorage stacked above limit", "5.6", "CI-49"],
    // marked wrong (painted sprinkler, spare box, discharge pattern)
    ["Sprinkler booster points has no stortz installed ", "5.1", "CI-40"], // the Storz wording, as finished
    ["Can't access sprinkler booster point ", "5.1", undefined],
    ["Electric sprinkler pump noisy\n5.1.3", "5.6", undefined],
    ["Sprinkler Block Plan", "5.6", undefined],
    // marked wrong: the awning wording EnFact supplied instead
    ["Awning overhang approx 2.4m overhang \nSprinkler coverage req?", "5.6", "EF-01"],
    // left blank, and still should be
    ["2.1m overhang awning", "5.6", undefined],
    ["Plastic fasteners on fire collars", "1.4", "EF-21"], // now: the finished report's wording
    ["Hydrant Block plan", "5.2", undefined],
    ["Not 100mm clearance landing Valve to wall", "5.2", "EF-30"], // now: the finished report's wording
    ["OWS amp unplugged on arrival \nReconnected during test ", "8.2", undefined],
  ];
  for (const [note, category, want] of rows) assert.equal(id(note, category), want, note);
});

// A second real report (Strawberry Hills Hotel), finished by the engineer:
// each note should get the defect whose wording matches what was written.
test("real report: Strawberry Hills Hotel", () => {
  const rows: [string, string, string | undefined][] = [
    ["Electrical cupboards on path of travel to an egress require to be fitted with smoke seal and be non conbustable.", "1.7", "EF-11"],
    ["Final egress doors can all be deadbolted shut", "2.4", "CI-11"],
    ["Padlock on final egress door into alley", "2.4", "CI-11"],
    ["Final egress Door obstructed. A person must not place anything that may obstruct the free passsage of persons in a fire exit area for a building.", "2.4", "CI-12"],
    ["Final egress auto door does not drive open in  fire trip", "2.5", "CI-20"],
    ["A lack of exit signage fails to indicate the exit down corridor", "3.1", "CI-32"],
    ["Exit Sign not illuminated", "3.1", "CI-30"],
    ["Sign above bar does not indicate towards egress Door", "3.1", "CI-31"],
    ["Our inspection identified possible deficiencies in regards to the installed emergency lighting located near changes of level and within stairs used for the purpose of egress.", "4", "EF-13"],
    ["No signage indicating the sprinkler valve box location", "5.1", "EF-03"],
    ["Extinguisher obstructed", "5.5", "EF-02"],
    ["Annual Sprinkler System Flow Test not undertaken at SIT", "5.6", "EF-05"],
    ["24 yearly Sprinkler head test compliance", "5.6", undefined], // tests: only a flow test not done
    ["Sprinkler booster not maintained since 2025", "5.6", "EF-04"],
    ["Plant room used as a storage room with combustible material (ie Furniture, gas cans & etc…)", "6.1", "EF-07"],
    ["Detection spacing not consistent with design standards AS 1670.1", "7.2", "EF-14"],
    ["Mechanical equipment did not shut down in Wet or Dry trip- as required by AS1668", "6.3.1", "CI-60"],
    ["Sound level of BOW is low in some areas.", "8.2", "CI-37"],
    ["Provide evidence of 5 yearly Sound Pressure Level test results.", "8.2", "EF-12"],
    ["Outside gong does not function in alarm", "8.2", "EF-09"],
    ["Evac plan out of date \nExpired 2020, due for replacement 2025", "12", "CI-65"],
    ["Hazardous materials stored in plantroom", "13", "EF-08"],
    ["AFSS from 2022 on display. Must be updated to current year (2026)", "13", "EF-10"],
    // one-off, site-specific: left for the engineer
    ["No safety record of basement exit routes acknowledgements, as specified in the FER.", "13", undefined],
  ];
  for (const [note, category, want] of rows) assert.equal(id(note, category), want, note);
});

// Two more finished reports (Coles Turramurra and Coles Epping, 2026): the
// notes the engineer wrote the same way across sites get that wording.
test("real reports: Coles Turramurra and Coles Epping", () => {
  const rows: [string, string, string | undefined][] = [
    ["Compliance of building façade with BCA requirements", "1.9", "EF-20"],
    ["Fire Collar does not have correct fixings", "1.4", "EF-21"],
    ["ALL penetration in carpark and plantroom that are protected by fire collars that are installed with nylon knock-in fasteners and are non-compliant.", "1.4", "EF-21"],
    ["Numerous Penetrations with collars improperly fitted identified in carpark", "1.4", "EF-21"],
    ["Penetration sealing compliance", "1.4", "EF-23"],
    ["Compartmentation drawings", "1.5", "EF-24"],
    ["No stair nosings treads installed on stair in path of egress.", "2.3", "EF-25"],
    ["Auto door manual controls located within 500mm of a  internal corner. BCA D2.21 requires manual controls to be no less than 500mm from an internal corner.", "2.5", "EF-26"],
    ["Mixed exit signage installed in carpark and Store/ back of house areas", "3.1", "EF-27"],
    ["No maximum boost pressure signage installed", "5.1", "EF-28"],
    ["Block plan has duty requirements handwritten  on block plan", "5.6", "EF-29"],
    ["As per AS2419.1 Clause 3.2.2.2\nHydrant landing valve handwheel must have 100mm clearance around it in all directions. This landing valve is mounted too close to the wall", "5.2", "EF-30"],
    ["Some sprinkler heads are mounted under low hanging ductwork without suitable protection.", "5.6", "EF-31"],
    ["No fire blanket installed in kitchen area.", "5.5", "EF-32"],
    ["Fire damper inspection compliance", "6.3.4", "EF-33"],
    ["PA system failed to shut down in fire mode", "8.1", "EF-34"],
    ["Fire exit door held open.", "2.4", "EF-35"],
    ["Fire exit door not fitted with closer", "2.4", "EF-35"],
    // existing defects, now also matched by these notes
    ["Sprinkler booster fittings not fitted with Stortz fitting in accordance with AS2419.4", "5.1", "CI-40"],
    ["Hydrant to be installed with a Storz valve as per AS2419.4", "5.2", "CI-40"],
    ["Block plan does not list duty requirements", "5.2", "CI-44"],
    ["Fire Damper installed incorrectly and is non functional", "6.3.4", "CI-63"],
    ["Some exit lights were identified as not functioning correctly", "3.1", "CI-30"],
    ["Illuminated Exit sign failed at time of inspection", "3.1", "CI-30"],
    ["Stock stacked too high and above limit lines.", "5.6", "CI-49"],
    // these used to get the wrong wording: now blank, for the engineer
    ["Hydrant coverage may be insufficient in carpark area", "5.2", undefined],
    ["Exits along a path of travel need to be a swing door", "2.5", undefined],
    ["Enterance swing doors impeade the path of travel requiring more than 110 N to open", "2.5", undefined],
    ["Green egress button is obstructed by metal plate and", "2.5", undefined],
    // filler for documents not supplied: never learnt
    ["5 yearly Hydrostatic Test compliance", "5.2", undefined],
    ["Annual Hydrant System Flow Test", "5.2", undefined],
    ["Annual Sprinkler System Flow Test", "5.6", undefined],
    // the one test that is: no flow test done
    ["Annual Sprinkler System Flow Test not undertaken at SIT", "5.6", "EF-05"],
    ["Annual certification not to hand at time of audit", "5.1", undefined],
    ["Annual certification not to hand at time of audit", "3.1", undefined],
    // one-off, site-specific: left for the engineer
    ["Sprinkler pump noisey and amp variation is significant indicting that the pump may be about to fail.", "5.1", undefined],
    ["No check or rpz valve installed in sprinkler booster line to prevent re-cycle on boost.", "5.1", undefined],
  ];
  for (const [note, category, want] of rows) assert.equal(id(note, category), want, note);
});

// A fifth finished report (101 Miller St, 2026): one note per new entry.
test("real report: 101 Miller St 2026", () => {
  const rows: [string, string, string | undefined][] = [
    ["Shutter failed to release closed on activation of alarm", "1.1", "EF-36"],
    ["Hydrant cupboard obstructed with garbage bins", "5.2", "EF-37"],
    ["Portable extinguisher maintenance tag not stamped", "5.5", "EF-38"],
    ["Portable extinguishers are missing location sign above mounted location", "5.5", "EF-39"],
    ["Sprinkler escutcheon plate dislodged from ceiling tile", "5.6", "EF-40"],
    ["No manual control over any Fire Fan Control Panel fans", "6.1", "EF-41"],
    ["AHU did not start in fire mode", "6.1", "EF-42"],
    ["Duct probes could not be located on essential AHUs", "6.1", "EF-43"],
    ["Smoke detector covered with dust cover", "7.2", "EF-44"],
    ["Detector programmed to incorrect zone", "7.2", "EF-45"],
    ["EWIS tones clipping through speakers", "8.2", "EF-46"],
    ["Shutter strobe failed to activate during pre-descent delay", "8", "EF-47"],
    ["Alarm on Level 32 did not transfer to ASE", "9.1", "EF-48"],
  ];
  for (const [note, category, want] of rows) assert.equal(id(note, category), want, note);
});

// A sixth finished report (Club Wyndham Sydney, 2026).
test("real report: Club Wyndham Sydney 2026", () => {
  const rows: [string, string, string | undefined][] = [
    ["Combustible storage located beneath fire stair 3", "2.4", "EF-49"],
    ["SPF 1 does not have a duct probe installed or 003 lock on its isolator", "6.1", "EF-50"],
    ["EEL decal does not direct people on path of egress.", "3.1", "CI-31"],
    // storage in a stair, not under or inside it: still the path of travel
    ["Boxes stored in fire stair obstructing path of travel", "2.2", "CI-12"],
    // only one of the two: its own entry
    ["Duct probes could not be located on essential AHUs", "6.1", "EF-43"],
    ["Fan isolator missing 003 lock", "6.1", "CI-61"],
  ];
  for (const [note, category, want] of rows) assert.equal(id(note, category), want, note);
  // a sign with no extinguisher: not the missing-sign wording
  assert.equal(id("Extinguisher signage but no extinguisher provided", "5.5"), "EF-51");
  assert.equal(id("Portable extinguishers are missing location sign above mounted location", "5.5"), "EF-39");
  // a block plan at the booster: the block plan wording alone, High
  const plan = suggestionFor("No sprinkler block plan provided at booster", "5.1");
  assert.deepEqual([plan?.defect.id, plan?.alternative?.id, plan?.confidence], ["CI-44", undefined, "High"]);
});

// Two more finished reports (4 Cornwallis St and Coles Brighton Le Sands, 2027).
test("real reports: 4 Cornwallis St and Coles Brighton Le Sands 2027", () => {
  const two = (note: string, category: string) => {
    const s = suggestionFor(note, category);
    return [s?.defect.id, s?.alternative?.id];
  };
  const rows: [string, string, string | undefined][] = [
    // Cornwallis St
    ["Non fire sealed switch room. Appears to house essential equipment (eg Sprinkler Booster Pump). Penetrations must be sealed.", "1.4", "EF-52"],
    ["Non compliant Sprinkler Block Plan installed and max boost pressure signage not installed.", "5.1", "EF-53"],
    ["Annual flow test cannot be undertaken at most disadvantage hydrant point", "5.2", "EF-54"],
    ["Sprinkler booster not fitted with Stortz Fittings.", "5.6", "EF-56"],
    ["Sprinkler recessed into ceiling and escutcheon plate missing.", "5.6", "EF-57"],
    ["Multiple escutcheon plates missing or dropped throughout level 1, risk of disrupted sprinkler spray patterns.", "5.6", "EF-58"],
    ["Emergency exit sign acting as obstruction to sprinkler head spray pattern.", "5.6", "EF-59"],
    ["Stairs have no sprinkler coverage beneath them.", "5.6", "EF-60"],
    ["All AHU's are able to be manually controlled in fire mode via the VSD.", "6.3.2", "CI-59"],
    ["Sound Pressure Level testing required by AS1851 annually", "8.1", "EF-61"],
    ["Provide evidence of 5 yearly Sound Pressure Level test results.", "8.2", "EF-12"],
    // Coles Brighton Le Sands
    ["Fire collar is incorrectly fixed to the roof. Retrofit Promat fire collar appears to be installed upside down", "1.4", "EF-62"],
    ["Fire rated collar appears to be incorrectly installed", "1.4", "EF-62"],
    ["Significant penetrations through fire wall not sealed.", "1.4", "EF-63"],
    ["No passive fire protection on service penetrations through fire wall.", "1.4", "CI-01"],
    ["Fire door has sustained damage from stock trolleys.", "1.6", "EF-64"],
    // fire doors filed under 2.5 (latches and closers)
    ["Fire door is getting stuck when opened, and failing to close/latch.", "2.5", "CI-06"],
    ["Fire Door does not self close and latch", "2.5", "CI-06"],
    ["Fire Doors being held open with door chock in violation of fire door signage.", "2.5", "CI-02"],
    ["Missing signage at goods lift concerning use of lifts in event of fire", "3.2", "EF-65"],
    ["Portable extinguisher not located on its mounting hook, beneath the extinguisher location signage.", "5.5", "CI-46"],
    ["No escutcheon plate installed with this sprinkler head", "5.6", "EF-40"],
    ["Escutcheon plate has dropped through ceiling, presenting as a possible obstruction to sprinkler spray pattern.", "5.6", "EF-40"],
    ["Fire Damper rails have not been maintained. Damper currently closes properly, but this should be regularly maintained and cleaned", "6.3.4", "EF-66"],
    // under 2.5 the note has to say it's a door
    ["Held open with a chock", "2.5", undefined],
    // a sprinkler booster Storz note under 5.1 keeps the hydrant wording, as the Turramurra report had it
    ["Sprinkler booster points has no stortz installed", "5.1", "CI-40"],
    // one unsealed penetration: the BCA wording, not "engage a specialist to survey"
    ["Pipe penetration through wall unsealed", "1.4", "CI-01"],
    // storage under a stair isn't a missing sprinkler
    ["Storage under stairs within 500mm of sprinkler", "5.6", "CI-49"],
    // a 5 yearly SPL note isn't the annual one
    ["5 yearly SPL testing required", "8.2", "EF-12"],
  ];
  for (const [note, category, want] of rows) assert.equal(id(note, category), want, note);
  // handle clearance: the earlier report's wording first, the Cornwallis wording as option 2
  assert.deepEqual(two("Hydrant requires 100mm clearance around handle.", "5.2"), ["EF-30", "EF-55"]);
  // nylon fixings: only the nylon wording; a collar just "incorrectly installed" no longer claims nylon
  assert.deepEqual(two("Plastic fasteners on fire collars", "1.4"), ["EF-21", undefined]);
  // an escutcheon fault no longer brings up "area not sprinkler protected" or "spray obstructed"
  for (const wrong of ["CI-56", "CI-57"]) {
    assert.ok(!two("Multiple escutcheon plates missing or dropped throughout level 1", "5.6").includes(wrong), wrong);
  }
});

test("unclear or uncommon notes stay blank", () => {
  for (const [note, c] of [["Cracked tile in bathroom", "13"], ["Door handle loose", "1.6"], ["Gap under fire door exceeds 10mm", "1.6"], ["", "1.6"]]) {
    assert.equal(id(note, c), undefined, note);
  }
});

test("every defect in the table has wording, match words and categories", () => {
  assert.equal(COMMON_DEFECTS.length, 124);
  for (const d of COMMON_DEFECTS) {
    assert.ok(d.wording.trim(), d.id);
    assert.ok(d.match.length && d.match.every((g) => g.length), d.id);
    assert.ok(d.categories.length, d.id);
  }
});

test("a second match, tied or just behind, is offered too (never more than two)", () => {
  const two = (note: string, category: string) => {
    const s = suggestionFor(note, category);
    return [s?.defect.id, s?.alternative?.id];
  };
  // just behind: escutcheon wins, sprinkler-to-ceiling also matches
  assert.deepEqual(two("Sprinkler escutcheon plate dislodged from ceiling tile", "5.6"), ["EF-40", "CI-50"]);
  assert.equal(suggestionFor("Sprinkler escutcheon plate dislodged from ceiling tile", "5.6")?.confidence, "Medium");
  // tied: both, where it used to be blank
  assert.deepEqual(two("Escutcheon loose, sprinkler too low below ceiling", "5.6"), ["CI-50", "EF-40"]);
  // one clear match: no second option
  assert.deepEqual(two("Exit sign not illuminated at level 3 lobby", "3.1"), ["CI-30", undefined]);
  assert.equal(suggestionFor("Exit sign not illuminated at level 3 lobby", "3.1")?.confidence, "High");
});

test("confidence: High with the problem and subject in the note, Low when the category supplies the subject", () => {
  assert.equal(suggestionFor("Fire door held open with a wedge", "1.6")?.confidence, "High");
  assert.equal(suggestionFor("POT obstructed", "2.4")?.confidence, "High");
  assert.equal(suggestionFor("held open with a wedge", "1.6")?.confidence, "Low");
  assert.equal(suggestionFor("5.6.2\nStorage stacked above limit", "5.6")?.confidence, "Low");
});
