// Site inductions (Settings → Site inductions): the induction codes the
// inspector has been given, each with a title and when it runs out, loose or
// in a folder they name. Kept on the phone (db inductions = codes,
// inductionGroups = folders) and in backups.

export interface InductionGroup {
  id: string;
  name: string;
  colour: string;
  // older phones and backups: the group's shared code (toFolders moves it out)
  code?: string;
  expires?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Induction {
  id: string;
  // the code's title, e.g. "Mirvac (all sites)"
  name: string;
  // its folder
  groupId?: string;
  // older phones and backups: used the group's shared code
  useGroup?: boolean;
  code: string;
  // yyyy-mm-dd; undefined for no expiry
  expires?: string;
  createdAt: number;
  updatedAt: number;
}

export const GROUP_COLOURS = ["#5aa9ff", "#c792ea", "#7bd88f", "#ff8fb1", "#f7b977", "#6fd3f0"];

// The colour a due date shows as it gets closer.
export type DueStage = "far" | "60" | "30" | "7" | "gone" | "none";

export const DUE_COLOURS: Record<DueStage, string> = {
  far: "#2ec4b6",
  "60": "#b6d96a",
  "30": "#f7b977",
  "7": "#ff8f5a",
  gone: "#ff6b6b",
  none: "#8ba0b5",
};

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY = 86400000;

export function dayString(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function parseDay(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

export function formatDay(s: string): string {
  const d = parseDay(s);
  return d ? `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}` : s;
}

// whole days from today until the date (negative once it's passed)
export function daysLeft(expires: string, now: Date = new Date()): number {
  const d = parseDay(expires);
  if (!d) return Infinity;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((d.getTime() - today.getTime()) / DAY);
}

// more than 60 days, 31–60, 8–30, 1–7, due today or expired
export function dueStage(expires: string | undefined, now: Date = new Date()): DueStage {
  if (!expires) return "none";
  const n = daysLeft(expires, now);
  if (n > 60) return "far";
  if (n > 30) return "60";
  if (n > 7) return "30";
  if (n > 0) return "7";
  return "gone";
}

export function dueText(expires: string | undefined, now: Date = new Date()): string {
  if (!expires) return "No expiry";
  const n = daysLeft(expires, now);
  if (n > 60) return `Until ${formatDay(expires)}`;
  if (n > 1) return `${n} days left`;
  if (n === 1) return "Tomorrow";
  if (n === 0) return "Due today";
  return `Expired ${-n} day${n === -1 ? "" : "s"} ago`;
}

// The first version had groups with one shared code that sites could use.
// A group is now just a folder: its code becomes a code of its own in it
// (same id each time, so an old backup restored later doesn't add it twice),
// and sites that used it keep a copy. Returns the records to write.
export function toFolders(groups: InductionGroup[], sites: Induction[], now = Date.now()): { groups: InductionGroup[]; sites: Induction[] } {
  const out = { groups: [] as InductionGroup[], sites: [] as Induction[] };
  for (const s of sites) {
    if (!s.useGroup) continue;
    const g = groups.find((x) => x.id === s.groupId);
    out.sites.push({ ...s, useGroup: false, code: g?.code || s.code, expires: g?.code ? g.expires : s.expires, updatedAt: now });
  }
  for (const g of groups) {
    if (!g.code) continue;
    out.groups.push({ ...g, code: "", expires: undefined, updatedAt: now });
    out.sites.push({ id: `${g.id}-code`, name: g.name, groupId: g.id, code: g.code, expires: g.expires, createdAt: g.createdAt, updatedAt: now });
  }
  return out;
}

// the Settings row's hint: "4 codes · 1 expired"
export function inductionsHint(codes: Induction[], now: Date = new Date()): { text: string; expired: number } {
  const n = codes.length;
  if (!n) return { text: "None yet", expired: 0 };
  const left = codes.filter((c) => c.expires).map((c) => daysLeft(c.expires!, now));
  const expired = left.filter((d) => d <= 0).length;
  const soon = left.filter((d) => d > 0 && d <= 30).length;
  const what = `${n} ${n === 1 ? "code" : "codes"}`;
  if (expired) return { text: `${what} · ${expired} expired`, expired };
  if (soon) return { text: `${what} · ${soon} due within 30 days`, expired: 0 };
  return { text: what, expired: 0 };
}

// soonest first, then by title; no expiry last
export function bySoonest(codes: Induction[], now: Date = new Date()): Induction[] {
  const key = (c: Induction) => (c.expires ? daysLeft(c.expires, now) : Infinity);
  return [...codes].sort((a, b) => key(a) - key(b) || a.name.localeCompare(b.name));
}

// Restore: records from a backup merged into the phone's by id; the later
// edit of one on both wins. Returns what to write and how many changed.
export function mergeInductions<T extends { id: string; updatedAt: number }>(mine: T[], theirs: T[]): { write: T[]; changed: number } {
  const byId = new Map(mine.map((x) => [x.id, x]));
  const write = theirs.filter((x) => {
    const here = byId.get(x.id);
    return !here || x.updatedAt > here.updatedAt;
  });
  return { write, changed: write.length };
}
