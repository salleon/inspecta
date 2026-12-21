// flow: a site that's only flow testing (no findings or photos); spf: one
// that's only stair pressurisation testing; ffcp: fire fan control panel
// testing (lib/ffcp)
export type SiteKind = "afss" | "project" | "flow" | "spf" | "ffcp";

// Advanced-controls field — see lib/defectTypes.ts for labels and colours.
export type DefectType = "critical" | "non-critical" | "non-compliance" | "recommend" | "note-only" | "afss-critical" | "afss-non-critical" | "rectified" | "outstanding";

export interface Site {
  id: string;
  name: string;
  address: string;
  kind: SiteKind;
  createdAt: number;
  updatedAt: number;
  // customised reports made on the export page (see lib/customReports);
  // absent until the first one is made
  reports?: SiteReport[];
  // the site's stair pressurisation system, set once (lib/stairTest);
  // absent until it's set up
  spf?: SpfSystem;
  // a flow or stair job attached to an AFSS or project site: the id of that
  // site, whose Other tests and report include this job's tests (lib
  // testJobs). Absent = stand-alone.
  attachedTo?: string;
  // an FFCP job's panel tests (lib/ffcp), kept on the job itself so backup,
  // restore and merge carry them with its details. Absent until the first.
  ffcp?: FfcpTest[];
  // set while a restore from backup is adding this site's photos, and
  // cleared once they're all in (lib/backup). Still set means the restore
  // stopped part way: restoring the same backup again finishes the site.
  // "merge": a merge with the phone's own copy (lib/siteMerge), finished
  // by merging again.
  restoreIncomplete?: true | "merge";
  // Keep both: the id of the site this is the backup's copy of
  copyOf?: string;
  // when anything in the site last changed: its details, findings, photos,
  // mark-up, tests or reports (updatedAt only moves for some of those, as
  // it orders the home page). Absent on sites from before it was added:
  // updatedAt stands in.
  changedAt?: number;
  // when this site last went into a backup (any kind: full, chosen sites
  // or new since last backup), or was restored from one. Absent = never.
  backedUpAt?: number;
}

// A customised report: a chosen group of the site's findings, exported on
// its own under its name, laid out by time taken or ESR category.
export interface SiteReport {
  id: string;
  name: string;
  findingIds: string[];
  order: "time" | "esr";
  createdAt: number;
  updatedAt: number;
}

export interface Finding {
  id: string;
  siteId: string;
  note: string;
  location: string;
  // Optional. Absent on
  // findings that never had one set (including every pre-existing finding).
  defectType?: DefectType;
  // Optional building level, stored as its display text ("Level 25",
  // "Ground", "Basement 2", "Mezzanine", "Roof") — see lib/levels.ts.
  // Advanced-controls field, absent unless one was entered.
  level?: string;
  // ESR category item code ("1.6", "6.3.4", "13") — see
  // lib/esrCategories.ts. Advanced-controls field; absent = Uncategorised.
  esrCategory?: string;
  // the inspector's own rectification notes (AFSS sites), kept apart from
  // the defect in `note`; empty or absent = none. Goes in the reports as
  // written, alongside the suggested corrective action, never instead of it.
  rectification?: string;
  // a photo or note taken during a stair test (Photos & notes): it belongs
  // to that test, not the site's findings list or report, and goes with the
  // test when it's deleted. Absent on every other finding.
  stairTestId?: string;
  // and, when taken from a stair's reading screen, which stair (its id) and
  // which run (0 = the first) it was taken in, for the photo appendix;
  // absent on photos taken before these were kept, and from the test's page
  stairId?: string;
  run?: number;
  // the same for a flow test's defects (its Comments card)
  flowTestId?: string;
  // manual sort position within a site's findings list — lower sorts
  // first. New findings get a very small (very negative) value so they
  // appear first, same as the old createdAt-desc default, until dragged.
  order: number;
  createdAt: number;
  updatedAt: number;
}

export interface Photo {
  id: string;
  findingId: string;
  siteId: string;
  blob: Blob;
  takenAt: number;
  order: number;
  // circles, measurements etc. drawn on it (✎ Mark up), kept apart so they
  // can be changed later; the original stays in `blob`
  marks?: Mark[];
  // the photo with the marks drawn in, what's shown and exported (only
  // when there are marks; made again from blob + marks after a restore)
  marked?: Blob;
}

// A mark on a photo. Positions are fractions of the photo's width (x) and
// height (y), so they fit the photo at any size.
export type Mark =
  | { t: "circle"; cx: number; cy: number; rx: number; ry: number }
  | { t: "measure"; x0: number; y0: number; x1: number; y1: number; label: string }
  | { t: "arrow"; x0: number; y0: number; x1: number; y1: number }
  | { t: "pen"; pts: [number, number][] };

// the copy of a photo the PDF / Excel exports work from (see lib/exportCopy),
// plus the stamped photos made from it, kept so a repeat export can reuse
// them (key: what they were made for, so a change there remakes them)
export interface StampedPhoto {
  key: string;
  blob: Blob;
  width: number;
  height: number;
}
export interface ExportCopy {
  photoId: string;
  siteId: string;
  blob: Blob;
  excel?: StampedPhoto;
  pdf?: StampedPhoto;
}

// small JPEG of a photo for list thumbnails (see lib/thumbnail)
export interface Thumbnail {
  photoId: string;
  siteId: string;
  blob: Blob;
}

// ---- flow tests (Flow tests tab on a site; see lib/flowTest) ----

// sprinkler / hydrant: a section per supply (Town main, Electric pump,
// Diesel pump…); combined: a section per pump, all on one graph; blank:
// the inspector's own columns and rows
export type FlowKind = "sprinkler" | "hydrant" | "combined" | "blank";
// a flow as typed, in L/min or L/s (every sum works in L/min)
export type FlowUnit = "min" | "sec";

// one reading, every figure kept as typed ("" = not filled in)
export interface FlowReading {
  hg: string; // " Hg
  flow: string; // typed, or worked out from " Hg (flowAuto)
  flowUnit?: FlowUnit;
  // true: the flow was worked out from " Hg with the test's flow equipment
  // (lib/flowEquipment), and follows the " Hg; false: it's being typed
  // (even if it's empty for now); absent: typed, or none
  flowAuto?: boolean;
  dis: string; // discharge kPa
  suc: string; // suction kPa
  rpm?: string;
  amps?: string;
  temp?: string; // engine temp °C (combined, Contractor)
  oil?: string; // oil pressure kPa (combined, Contractor)
  extra?: string[]; // the test's added columns (FlowTest.extraCols), in order
}

export interface FlowSection {
  name: string;
  rows: FlowReading[];
  // where a pump's suction comes from (any test); absent = not picked
  suction?: "tank" | "town";
  cutIn?: string; // a pump's cut-in pressure, kPa (combined, Contractor)
}

export interface DemandPoint {
  flow: string;
  flowUnit?: FlowUnit;
  kpa: string;
}

export interface FlowTest {
  id: string;
  siteId: string;
  kind: FlowKind;
  name: string;
  testedAt: number;
  // L/min per √(" Hg), for flows worked out from " Hg; 0 = flows are typed
  k: number;
  sections: FlowSection[];
  demand: DemandPoint[];
  // the flow unit the test is shown in, when it was switched (the L/min ⇄
  // L/s switch under Flow, or a combined system's pump duty unit; absent =
  // the kind's own, see flowUnitFor)
  unit?: FlowUnit;
  yearInstalled?: string; // optional, any flow test, both apps
  // the template's header and comment lines
  equipment?: string;
  testedBy?: string;
  comment?: string;
  // EnFact: a sprinkler / hydrant test with no pumps, the town main its only
  // supply, so it's passed or failed like a pump (lib/flowTest isReference)
  townMainSupply?: boolean;
  // columns added by the inspector (oil pressure, engine temp…), after Amps
  extraCols?: { name: string; unit?: string }[];
  // lines on the graph, by "dis:<section>" / "suc:<section>"; missing
  // ones take the default (discharge shown, suction hidden)
  graph?: Record<string, boolean>;
  // blank sheet only
  columns?: string[];
  cells?: string[][];
  // the backup's copy of a test changed on both phones, kept beside this
  // phone's by a restore's Merge (lib/siteMerge): when it came in
  fromBackup?: number;
  order: number;
  createdAt: number;
  updatedAt: number;
}

// ---- stair pressurisation (Other tests on a site; see lib/stairTest) ----

// the AS 1668.1 edition the system was built to, which sets the pass
// limits and the doors open; its system types
export type SpfEdition = "1979" | "1991" | "1998" | "2015";
export type SpfType = "One test" | "Purge" | "Shutdown" | "Zone";

export interface SpfStair {
  id: string;
  name: string; // "Front", "North"…
  from: string; // bottom level: "G", "B2", "1"…
  to: string; // top level
  extra: string[]; // more doors at the top: "Plant room", "Roof"…
  fan: string; // "SPF-1"
  levels?: string[]; // its doors top to bottom, when the reviewed layout isn't the suggestion
  reviewed?: boolean; // its level layout has been looked over (Looks right ✓)
  doors?: number; // doors on each level (1 unless set)
  more?: Record<string, number>; // doors added at a level, on top of that
  no?: number; // its placeholder number (SPF-2, Stair 2), kept once the stairs are reordered
}

export interface SpfSystem {
  edition: SpfEdition;
  type: SpfType;
  stairs: SpfStair[];
  notes: string; // site notes, at the bottom of the report
}

// general system testing (runs: test, adjust, test again), three-monthly
// check, Annual Testing, commissioning, or the inspector's own pick of readings
export type StairTestKind = "general" | "quick" | "annual" | "comm" | "custom";
// the readings: at every door (vel, force, latch) or once a stair
export type StairSection = "vel" | "force" | "latch" | "noise" | "rest" | "pa" | "fan" | "probe" | "quick";
export type Tick = "y" | "n";

// one door's readings, as typed ("" or absent = not tested)
export interface StairDoor {
  vel?: string; // m/s
  force?: string; // N
  latch?: Tick;
  open?: string; // the other door open for its velocity, typed over the app's pick
}

// a stair's once-off readings
export interface StairOnce {
  noiseLevel?: string; // no longer asked for: the noisiest door, on older tests
  noiseStair?: string; // dB(A): the average in the stair, the result judged against the limit
  noiseOcc?: string; // dB(A): the average in the occupied space, judged against its limit
  noiseOccMax?: string; // dB(A): the max there, alongside the average
  noiseOccSource?: "phone" | "meter"; // as noiseRefSource; absent = typed before the phone meter, a calibrated meter
  noiseRef?: string; // dB(A): the max in the stair, alongside the average
  noiseRefSource?: "phone" | "meter"; // where the average and max came from (phone: indicative only); absent = typed before the phone meter, a calibrated meter
  ambient?: string; // dB(A), the fan off; taken again at a noisier door
  ambientLevel?: string; // no longer asked for: the door the ambient was taken at, on older tests
  restLevel?: string; // the test door (the slowest)
  restDoors?: string; // the doors opened and re-closed
  restTime?: string; // s
  pa?: string; // stair pressure, all doors closed
  fan?: Record<string, Tick>; // by check (lib/stairTest FAN_CHECKS)
  probe?: DuctProbe[]; // the fan's duct probe: the test, then any retests
  quick?: Record<string, Tick>; // three-monthly checks
}

// One go at a stair fan's supply air duct probe (lib/stairTest probeResult):
// smoke at the probe cuts the fan out, and once the detector is cleared the
// fan restarts by itself, 60 to 90 s later. The time comes from the app's
// stopwatch; while it runs, started holds when the detector was cleared, so
// leaving the screen or locking the phone doesn't stop it.
export interface DuctProbe {
  name?: string; // as typed; absent = the fan's name ("SPF-1 duct probe", "… · retest 1")
  noStop?: boolean; // Failed to stop equipment: smoke at the probe didn't stop the fan
  failed?: boolean; // the fan didn't restart
  time?: number; // s, from clearing the detector to the fan restarting
  started?: number; // the stopwatch's start (ms), while it runs
  stoppedAt?: number; // s on the stopwatch when it was stopped as Failed to restart
  notes?: string;
}

// a run after the first, in general system testing: what was changed
// before it, and its door readings (the first run's are the test's own)
export interface StairRun {
  at: number;
  change: string;
  doors: Record<string, Record<string, StairDoor>>;
}

export interface StairNote {
  location: string;
  text: string;
}

export interface StairTest {
  id: string;
  siteId: string;
  kind: StairTestKind;
  sections: StairSection[];
  testedAt: number;
  testedBy?: string;
  // by stair id: its doors by door key (the level; a level's further doors
  // are "level<tab>B"…, see lib/stairTest stairDoors), and its once-off readings
  doors: Record<string, Record<string, StairDoor>>;
  runs?: StairRun[]; // general system testing: the runs after the first
  once: Record<string, StairOnce>;
  notes: StairNote[];
  // as FlowTest.fromBackup
  fromBackup?: number;
  order: number;
  createdAt: number;
  updatedAt: number;
}

// Fire fan control panel testing (lib/ffcp): each fan's indication (run,
// stop, fault lights) and manual control (on, off), in normal mode and again
// in fire mode. A check is "y" (pass) or "n" (fail); a fail can carry a
// note saying why.
export type FfcpMark = "y" | "n";
// "normal.run", "fire.off", ...
export type FfcpMarks = Partial<Record<string, FfcpMark>>;
export type FfcpNotes = Partial<Record<string, string>>;

export interface FfcpFan {
  id: string;
  name: string;
  marks: FfcpMarks;
  notes: FfcpNotes;
  // a quick note on the fan itself, whatever the mode
  note?: string;
  // the mode(s) it was removed from (e.g. a fan that only runs in fire
  // mode): not shown, counted or reported there. Absent: in both.
  notIn?: ("normal" | "fire")[];
}

export interface FfcpTest {
  id: string;
  // where the panel is, e.g. "Ground floor, fire control room"
  location: string;
  testedAt: number;
  // the inspector's name when the test was made (Settings)
  testedBy?: string;
  createdAt: number;
  updatedAt: number;
  fans: FfcpFan[];
}
