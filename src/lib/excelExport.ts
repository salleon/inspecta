import type { FfcpTest, Finding, FlowTest, Photo, Site, SpfSystem, StairTest } from "../db/types";
import { brandWording } from "./branding";
import { footerCompany, reportAccent, REGISTER_TITLE } from "./reportBranding";
import { numericDate } from "./dates";
import { fitPhotos } from "./excelPhotoFit";
import { defectTypeStyle, TAG_BG, type DefectTypeStyle } from "./defectTypes";
import { reportRows } from "./esrGrouping";
import { suggestedCorrectiveAction } from "./correctiveAction";
import { EXPORT_MAX_EDGE, STAMP_VERSION, watermarkBlob } from "./watermark";
import { getStamped } from "../db/db";
import { addFlowCharts, addFlowSheets } from "./flowExcel";

// the site's flow tests, which go in as tabs after the findings (lib/flowExcel)
interface FlowExport {
  tests: FlowTest[];
  site: Pick<Site, "name" | "address">;
  // the site's stair tests (a set per attached stair job, each with its
  // system), sheets after the flow tests
  stairs?: { tests: StairTest[]; sys: SpfSystem }[];
  // the attached FFCP jobs' panel tests, one sheet after them
  ffcp?: FfcpTest[];
}

// A photo stamped for the Excel: made once from its export copy, then
// reused by every Excel export after (see db/getStamped). Also the flow
// sheets' defect photos (lib/flowExcel).
// the risk level's words: an AFSS one has "AFSS" in the tag's navy before
// its short label (a cell can't hold the app's black tag)
function riskValue(t: DefectTypeStyle): string | import("exceljs").CellRichTextValue {
  if (!t.tag) return t.label;
  const ink = (hex: string) => ({ ...FONT, bold: true, color: { argb: `FF${hex.slice(1).toUpperCase()}` } });
  return { richText: [{ text: `${t.tag} `, font: ink(TAG_BG) }, { text: t.short ?? t.label, font: ink(t.text) }] };
}

export function excelPhoto(p: Photo) {
  return getStamped(p, "excel", `${STAMP_VERSION}:${EXPORT_MAX_EDGE}:${p.takenAt}`, async (source) => {
    const { jpeg, width, height } = await watermarkBlob(source, p.takenAt, { maxEdge: EXPORT_MAX_EDGE });
    return { blob: jpeg, width, height };
  });
}
// Company template (header row A1:G1 with its fills, fonts and column
// widths). Inlined as a data URL so the export works offline — the PWA
// service worker doesn't precache .xlsx files.
import templateDataUrl from "../assets/findings-template.xlsx?inline";

// Excel findings register, built on the template: one row per finding,
// A Ref · B Location · C Description (+ photos) · D Date identified ·
// E Risk level · F Status · G Corrective action (pre-filled in red from the
// common defects table when the note is clearly one of them, under a
// "Confidence: High / Medium / Low" line, for the engineer to check; see
// lib/correctiveAction).
//
// With ESR categories, findings sit under a blue row per section, a yellow
// row for an item holding others (6.3), and a grey row per item (like the company's ESR spreadsheet), Uncategorised
// last, and Ref reads "1.6.1", "1.6.2"… (see lib/esrGrouping). Without any,
// it's one row per finding in list order with Ref blank.
//
// Photos go in with the same timestamp as the PDF, scaled to at most
// EXPORT_MAX_EDGE px (they're drawn exactly 5 cm wide underneath the note
// in the Description cell, so that's still far sharper than the cell
// needs). Built for desktop Excel.

export interface ExcelFinding {
  finding: Finding;
  photos: Photo[];
}

// ---- layout (px at 96 dpi, which is what Excel's drawing units assume) ----
const EMU_PER_PX = 9525;
const PHOTO_W_EMU = 1_800_000; // 5 cm
const PHOTO_W = PHOTO_W_EMU / EMU_PER_PX; // ≈ 189 px
const PAD = 10; // breathing room around cell content
const GAP = 10; // between note text and photos, and between photos
const MAX_ROW_PX = 545; // Excel's row height limit (409 pt)
const LINE_PX = 17; // Arial 10 line height
const CHAR_PX = 6.5; // Arial 10 average char width (errs wide, so text never runs into photos)
const MIN_ROW_PX = 34;

// Excel column width (in "characters") <-> pixels, for the default
// Aptos Narrow 11 font (7 px max digit width).
const colPx = (width: number) => Math.floor(width * 7 + 5);
const colWidthFor = (px: number) => (px - 5) / 7;

const COL = { ref: 1, location: 2, description: 3, date: 4, risk: 5, status: 6, action: 7, extra: 8 } as const;
// photos in a finding's own cell; any more go in Additional photos
const MAIN_PHOTOS = 4;

const FONT = { name: "Arial", size: 10 };
const SECTION_FILL = "FF99CCFF";
const ITEM_FILL = "FFD9D9D9";
const GROUP_FILL = "FFFFFFCC";
const UNCATEGORISED_FILL = "FFBFBFBF";
const THIN = { style: "thin" as const, color: { argb: "FF000000" } };
// pre-filled corrective action: red until the engineer has checked it
const SUGGESTED_COLOUR = "FFFF0000";

function estimateTextPx(text: string, widthPx: number): number {
  if (!text.trim()) return 0;
  const perLine = Math.max(1, Math.floor((widthPx - 2 * PAD) / CHAR_PX));
  let lines = 0;
  for (const para of text.split("\n")) {
    let len = 0;
    let paraLines = 1;
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const w = word.length;
      if (len === 0) {
        paraLines += Math.floor(w / perLine);
        len = w % perLine;
      } else if (len + 1 + w <= perLine) {
        len += 1 + w;
      } else {
        paraLines += 1 + Math.floor(w / perLine);
        len = w % perLine;
      }
    }
    lines += paraLines;
  }
  return lines * LINE_PX;
}

interface PreparedPhoto {
  imageId: number;
  heightPx: number; // at 5 cm wide
}

// Inspection date as an Excel date. Built from the local calendar date in
// UTC, since Excel dates have no time zone — otherwise an Australian
// morning would land on the previous day.
function excelDate(ms: number): Date {
  const d = new Date(ms);
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
}

// `inspectionMs`: the site visit date, shown as "Date identified" on every
// row (see ExportPreview).
// Projects sites (see buildProjectWorkbook): a plain register, photo first.
const PCOL = { photo: 1, location: 2, notes: 3, date: 4, risk: 5 } as const;
const PROJECT_HEADINGS = ["Photo", "Location", "Notes", "Date", "Risk Level"];

// What the register's title rows say (Contractor mode only: see
// branding.REGISTER_TITLE), from the report being exported
export interface RegisterHeading {
  kind: "afss" | "project";
  siteName: string;
  reportName?: string; // a customised report's: "Harbour Tower - Level 3 defects", as the PDF
  address: string;
  dateMs: number;
  inspector: string;
}

const TITLE_ROWS = 5; // title, accent rule, site, details, a gap

// the template's heading row moved down under the title rows, and the
// sheet named "Findings"; returns the heading row (1 when there's no title)
function reserveTitle(ws: import("exceljs").Worksheet, heading?: RegisterHeading): number {
  if (!REGISTER_TITLE || !heading) return 1;
  const head = TITLE_ROWS + 1;
  const from = ws.getRow(1);
  const to = ws.getRow(head);
  to.height = from.height;
  from.eachCell({ includeEmpty: true }, (cell, c) => {
    const t = to.getCell(c);
    t.value = cell.value;
    t.style = JSON.parse(JSON.stringify(cell.style));
    cell.value = null;
    cell.style = {};
  });
  from.height = 22;
  ws.name = "Findings";
  return head;
}

// the title rows (the "Contractor site report" design, Excel): the
// report, the accent rule, the site, its address, date and inspector; the
// company's logo (or its name) on the right. Drawn once the columns are
// their final widths, so the logo's right edge sits on the last one's.
async function drawTitle(wb: import("exceljs").Workbook, ws: import("exceljs").Worksheet, heading: RegisterHeading | undefined, lastCol: number) {
  if (!REGISTER_TITLE || !heading) return;
  const font = (extra: Partial<import("exceljs").Font> = {}) => ({ name: "Arial", size: 10, color: { argb: "FF14212E" }, ...extra });
  const title = ws.getCell(1, 1);
  title.value = `${heading.kind === "project" ? "Project inspection" : "AFSS inspection"} · Findings`;
  title.font = font({ size: 14, bold: true });
  title.alignment = { vertical: "bottom" };
  ws.getRow(2).height = 4;
  ws.getCell(2, 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: `FF${reportAccent().slice(1).toUpperCase()}` } };
  ws.getRow(3).height = 20;
  ws.getCell(3, 1).value = heading.reportName?.trim() ? `${heading.siteName.trim()} - ${heading.reportName.trim()}` : heading.siteName.trim();
  ws.getCell(3, 1).font = font({ size: 13, bold: true });
  ws.getCell(4, 1).value = [heading.address.trim(), numericDate(heading.dateMs), heading.inspector.trim()].filter(Boolean).join(" · ");
  ws.getCell(4, 1).font = font({ size: 9, color: { argb: "FF4A6175" } });
  const { excelLogo } = await import("./flowExcel");
  const logo = await excelLogo(wb).catch(() => null);
  if (logo) {
    // its right edge on the last column's (a column: ~7 px a character plus 5)
    const px = Array.from({ length: lastCol }, (_, i) => (ws.getColumn(i + 1).width ?? 9) * 7 + 5);
    let edge = px.reduce((a, b) => a + b, 0) - logo.w;
    let at = 0;
    for (const w of px) {
      if (edge <= w) break;
      edge -= w;
      at++;
    }
    ws.addImage(logo.id, { tl: { nativeCol: at, nativeColOff: Math.round(edge * EMU_PER_PX), nativeRow: 0, nativeRowOff: 0 } as never, ext: { width: logo.w, height: logo.h }, editAs: "oneCell" });
  } else if (footerCompany()) {
    const name = ws.getCell(1, lastCol);
    name.value = footerCompany();
    name.font = font({ size: 12, bold: true });
    name.alignment = { horizontal: "right", vertical: "bottom" };
  }
}

// Progress for the loading screen. Stamping and adding photos is nearly
// all of the work, so it's reported photo by photo.
type ExcelProgress =
  | { stage: "photos"; done: number; total: number }
  | { stage: "building" };

export async function buildFindingsWorkbook(
  items: ExcelFinding[],
  inspectionMs: number,
  onProgress?: (progress: ExcelProgress) => void,
  flow?: FlowExport,
  heading?: RegisterHeading,
): Promise<Blob> {
  const ExcelJS = (await import("exceljs")).default;
  const wb = new ExcelJS.Workbook();
  const template = await (await fetch(templateDataUrl)).arrayBuffer();
  await wb.xlsx.load(template);
  const ws = wb.worksheets[0];
  const head = reserveTitle(ws, heading);
  await fillFindingsSheet(wb, ws, items, inspectionMs, onProgress, head);
  await drawTitle(wb, ws, heading, ws.getRow(head).getCell(COL.extra).value ? COL.extra : COL.action);
  onProgress?.({ stage: "building" });
  return writeWorkbook(wb, flow);
}

// head: the heading row (the template's row 1, or under the title rows)
async function fillFindingsSheet(wb: import("exceljs").Workbook, ws: import("exceljs").Worksheet, items: ExcelFinding[], inspectionMs: number, onProgress?: (progress: ExcelProgress) => void, head = 1) {
  const totalPhotos = items.reduce((n, i) => n + i.photos.length, 0);
  let donePhotos = 0;
  onProgress?.({ stage: "photos", done: 0, total: totalPhotos });

  // Description column: wide enough for two 5 cm photos side by side when
  // any finding has more than one, plus padding either side.
  const multiPhoto = items.some((i) => i.photos.length > 1);
  const neededPx = PAD + PHOTO_W + (multiPhoto ? GAP + PHOTO_W : 0) + PAD + 4;
  const descCol = ws.getColumn(COL.description);
  const descPx = Math.max(colPx(descCol.width ?? 46), Math.ceil(neededPx));
  descCol.width = colWidthFor(descPx);
  // Ref: wide enough that "Outstanding" / "Rectified" under a ref doesn't
  // wrap, when there's one (12 wrapped in Excel zoomed out)
  if (items.some((i) => defectTypeStyle(i.finding.defectType)?.refText)) {
    const refCol = ws.getColumn(COL.ref);
    refCol.width = Math.max(refCol.width ?? 10.8, 16);
  }
  const locPx = colPx(ws.getColumn(COL.location).width ?? 19);
  const actionPx = colPx(ws.getColumn(COL.action).width ?? 40);

  const date = excelDate(inspectionMs);
  let rowNum = head + 1; // under the template's header
  let extraPx = 0; // Additional photos column's width, if any finding needs it

  // B–G merged, for heading text
  let headingPx = 0;
  for (let c: number = COL.location; c <= COL.action; c++) headingPx += colPx(ws.getColumn(c).width ?? 10);

  for (const reportRow of reportRows(items)) {
    if (reportRow.kind !== "finding") {
      const text = reportRow.kind === "uncategorised" ? "Uncategorised" : reportRow.name;
      const fill = { section: SECTION_FILL, group: GROUP_FILL, item: ITEM_FILL, uncategorised: UNCATEGORISED_FILL }[reportRow.kind];
      const row = ws.getRow(rowNum);
      row.height = Math.min(409, Math.ceil(Math.max(20, estimateTextPx(text, headingPx) + 6) * 0.75));
      for (let c: number = COL.ref; c <= COL.action; c++) {
        const cell = row.getCell(c);
        cell.font = { ...FONT, bold: true };
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: fill } };
        cell.border = { left: THIN, right: THIN, top: THIN, bottom: THIN };
        cell.alignment = { horizontal: "left", vertical: "middle", wrapText: true };
      }
      row.getCell(COL.ref).value = reportRow.kind === "uncategorised" ? null : reportRow.code;
      row.getCell(COL.location).value = text;
      ws.mergeCells(rowNum, COL.location, rowNum, COL.action);
      rowNum++;
      continue;
    }
    const { entry: { finding, photos }, ref } = reportRow;
    const locationText = [finding.level, finding.location].filter(Boolean).join("\n");
    const noteH = estimateTextPx(finding.note, descPx);
    const locH = estimateTextPx(locationText, locPx);
    const rectified = finding.defectType === "rectified";
    // a rectified defect needs no corrective action
    const suggestion = rectified ? undefined : suggestedCorrectiveAction(finding);
    const confidenceLine = suggestion ? `Confidence: ${suggestion.confidence}` : "";
    const options = suggestion ? [suggestion.defect, suggestion.alternative].filter((d) => d !== undefined) : [];
    const optionText = (i: number) => (options.length > 1 ? `Option ${i + 1}:\n` : "");
    const actionText = options.map((d, i) => optionText(i) + brandWording(d.wording)).join("\n\n");
    // the inspector's own rectification notes, first, over the suggestion
    const rectification = finding.rectification?.trim() ?? "";
    const actionH = estimateTextPx(
      [rectification && `Inspector notes:\n${rectification}`, suggestion && `${confidenceLine}\n\n${actionText}`].filter(Boolean).join("\n\n"),
      actionPx,
    );

    const prepared: PreparedPhoto[] = [];
    for (const p of photos) {
      // Re-drawn to stamp the timestamp on, which also turns sideways
      // camera photos upright (Excel ignores the JPEG rotation flag). Capped
      // at EXPORT_MAX_EDGE: shown 5 cm wide, so full camera resolution only
      // costs memory and file size.
      const { blob: jpeg, width, height } = await excelPhoto(p);
      const bytes = new Uint8Array(await jpeg.arrayBuffer());
      // ExcelJS writes `buffer` straight into the zip; its type says Buffer
      // (Node) but a Uint8Array is what the browser build accepts.
      const imageId = wb.addImage({ buffer: bytes as unknown as ArrayBuffer, extension: "jpeg" });
      prepared.push({ imageId, heightPx: (PHOTO_W * height) / width });
      onProgress?.({ stage: "photos", done: ++donePhotos, total: totalPhotos });
    }

    // Lay the photos out under the note, all in the finding's one row
    // (no extra rows, so the sheet's formatting holds): the first four two
    // per line, made smaller if they'd pass Excel's max row height; any
    // more in the Additional photos column, two lines of them, same size.
    const placements: { imageId: number; col: number; x: number; y: number; w: number; h: number }[] = [];
    const top = PAD + (noteH ? noteH + GAP : 0);
    // Rectified / Outstanding add a second line under the Ref
    const refLines = defectTypeStyle(finding.defectType)?.previousInspection ? 2 : 1;
    const rowFloor = Math.max(top, PAD + locH + PAD, PAD + actionH + PAD, PAD + refLines * LINE_PX + PAD, MIN_ROW_PX);
    const main = prepared.slice(0, MAIN_PHOTOS);
    const extra = prepared.slice(MAIN_PHOTOS);
    const { perLine, scale } = fitPhotos(main.map((p) => p.heightPx), MAX_ROW_PX - top - PAD, PHOTO_W, GAP);
    const w = PHOTO_W * scale;
    let y = top;
    for (let i = 0; i < main.length; i += perLine) {
      const line = main.slice(i, i + perLine);
      const lineH = Math.max(...line.map((p) => p.heightPx * scale));
      line.forEach((p, j) => placements.push({ imageId: p.imageId, col: COL.description, x: PAD + j * (w + GAP), y, w, h: p.heightPx * scale }));
      y += lineH + GAP;
    }
    let extraBottom = 0;
    if (extra.length) {
      const across = Math.ceil(extra.length / 2);
      let ey = PAD;
      for (let i = 0; i < extra.length; i += across) {
        const line = extra.slice(i, i + across);
        const lineH = Math.max(...line.map((p) => p.heightPx * scale));
        line.forEach((p, j) => placements.push({ imageId: p.imageId, col: COL.extra, x: PAD + j * (w + GAP), y: ey, w, h: p.heightPx * scale }));
        ey += lineH + GAP;
      }
      extraBottom = ey - GAP + PAD;
      extraPx = Math.max(extraPx, PAD + across * (w + GAP) - GAP + PAD);
    }
    const rowHeights = [Math.max(rowFloor, extraBottom, prepared.length ? y - GAP + PAD : y + PAD)];

    const first = rowNum;
    const last = rowNum + rowHeights.length - 1;

    rowHeights.forEach((px, i) => {
      const row = ws.getRow(first + i);
      row.height = Math.min(409, Math.ceil(px * 0.75));
      for (let c: number = COL.ref; c <= COL.action; c++) {
        const cell = row.getCell(c);
        cell.font = FONT;
        // Description spans several rows without inner lines, so it reads
        // as one box.
        const inner = c === COL.description;
        cell.border = {
          left: THIN,
          right: THIN,
          top: inner && i > 0 ? undefined : THIN,
          bottom: inner && i < rowHeights.length - 1 ? undefined : THIN,
        };
      }
    });

    const topLeft = { horizontal: "left", vertical: "top", wrapText: true } as const;
    const centred = { horizontal: "center", vertical: "middle", wrapText: true } as const;
    const row = ws.getRow(first);

    const refCell = row.getCell(COL.ref);
    // a defect from a previous inspection says so under its Ref
    const previous = defectTypeStyle(finding.defectType);
    refCell.value =
      previous?.previousInspection && previous.refText
        ? { richText: [{ text: ref ? `${ref}\n` : "", font: FONT }, { text: previous.label, font: { ...FONT, bold: true, color: { argb: previous.refText } } }] }
        : (ref ?? null);
    refCell.alignment = topLeft;

    const loc = row.getCell(COL.location);
    loc.value = locationText || null;
    loc.alignment = topLeft;

    const desc = row.getCell(COL.description);
    desc.value = finding.note || null;
    desc.alignment = topLeft;

    const dateCell = row.getCell(COL.date);
    dateCell.value = date;
    dateCell.numFmt = "dd/mm/yy";
    dateCell.alignment = centred;

    const risk = row.getCell(COL.risk);
    const defect = defectTypeStyle(finding.defectType);
    // rectified: the Risk box is left empty, the Status box says so
    if (defect && !rectified) {
      risk.value = riskValue(defect);
      risk.fill = { type: "pattern", pattern: "solid", fgColor: { argb: `FF${defect.bg.slice(1).toUpperCase()}` } };
      risk.font = { ...FONT, bold: true, color: { argb: `FF${defect.text.slice(1).toUpperCase()}` } };
    }
    risk.alignment = centred;

    const status = row.getCell(COL.status);
    // rectified: closed on the day it was found fixed, shown as a blue
    // box with "Rectified" over the date (dd/mm/yyyy)
    status.value = "Open";
    if (rectified && defect) {
      const d = new Date(inspectionMs);
      const dmy = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
      const ink = `FF${defect.text.slice(1).toUpperCase()}`;
      status.value = { richText: [{ text: "Rectified\n", font: { ...FONT, size: 11, bold: true, color: { argb: ink } } }, { text: dmy, font: { ...FONT, size: 11, color: { argb: ink } } }] };
      status.fill = { type: "pattern", pattern: "solid", fgColor: { argb: `FF${defect.bg.slice(1).toUpperCase()}` } };
    }
    status.alignment = centred;

    const actionCell = row.getCell(COL.action);
    actionCell.alignment = topLeft;
    if (suggestion || rectification) {
      // the inspector's notes (if any) in black, then "Confidence: High" in
      // bold over the suggested wording, all red until checked;
      // two possible matches: "Option 1:" / "Option 2:" in bold over each
      const bold = { ...FONT, bold: true, color: { argb: SUGGESTED_COLOUR } };
      const plain = { ...FONT, color: { argb: SUGGESTED_COLOUR } };
      actionCell.value = {
        richText: [
          ...(rectification ? [{ text: "Inspector notes:\n", font: { ...FONT, bold: true } }, { text: rectification, font: FONT }] : []),
          ...(rectification && suggestion ? [{ text: "\n\n", font: FONT }] : []),
          ...(suggestion ? [{ text: `${confidenceLine}\n\n`, font: bold }] : []),
          ...options.flatMap((d, i) => [
            ...(i ? [{ text: "\n\n", font: plain }] : []),
            ...(optionText(i) ? [{ text: optionText(i), font: bold }] : []),
            { text: brandWording(d.wording), font: plain },
          ]),
        ],
      };
      actionCell.font = suggestion ? { ...FONT, color: { argb: SUGGESTED_COLOUR } } : FONT;
    }

    if (last > first) {
      for (const c of [COL.ref, COL.location, COL.date, COL.risk, COL.status, COL.action]) {
        ws.mergeCells(first, c, last, c);
      }
    }

    for (const p of placements) {
      ws.addImage(p.imageId, {
        // native anchors are exact EMU offsets from the cell's top-left
        tl: {
          nativeCol: p.col - 1,
          nativeColOff: Math.round(p.x * EMU_PER_PX),
          nativeRow: first - 1,
          nativeRowOff: Math.round(p.y * EMU_PER_PX),
        } as never,
        ext: { width: p.w + 1e-6, height: p.h },
        editAs: "oneCell",
      });
    }

    rowNum = last + 1;
  }

  if (extraPx) {
    const extraHead = ws.getRow(head).getCell(COL.extra);
    extraHead.style = JSON.parse(JSON.stringify(ws.getRow(head).getCell(COL.action).style));
    extraHead.value = "Additional photos";
    ws.getColumn(COL.extra).width = colWidthFor(extraPx);
  }

  // keep the header visible while scrolling through tall photo rows
  ws.views = [{ state: "frozen", ySplit: head, topLeftCell: `A${head + 1}`, activeCell: `A${head + 1}` }];

}

// Stored, not deflated: the photos are already JPEG-compressed, so
// deflating the zip only burns time (it runs on the main thread and
// freezes the loading screen) for a negligible saving on the XML.
async function writeWorkbook(wb: import("exceljs").Workbook, flow?: FlowExport): Promise<Blob> {
  const charts = flow?.tests.length ? await addFlowSheets(wb, flow.tests, flow.site) : [];
  for (const stair of flow?.stairs ?? []) {
    if (!stair.tests.length) continue;
    const { addStairSheets, addStairPhotoSheets } = await import("./stairExcel");
    addStairSheets(wb, stair.tests, stair.sys, flow!.site);
    await addStairPhotoSheets(wb, stair.tests, stair.sys);
  }
  if (flow?.ffcp?.length) await (await import("./ffcpExcel")).addFfcpSheet(wb, flow.ffcp, flow.site);
  const buffer = await wb.xlsx.writeBuffer({ zip: { compression: "STORE" } } as never);
  const bytes = await addFlowCharts(new Uint8Array(buffer as ArrayBuffer), charts);
  return new Blob([bytes as BlobPart], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

const two = (n: number) => String(n).padStart(2, "0");
// "29/09/26" over "09:02", in the phone's local time
function dateAndTime(ms: number): string {
  const d = new Date(ms);
  return `${two(d.getDate())}/${two(d.getMonth() + 1)}/${two(d.getFullYear() % 100)}\n${two(d.getHours())}:${two(d.getMinutes())}`;
}

// The Excel register for a Projects site: Photo · Location · Notes · Date ·
// Risk level, one row per finding with no ESR sections, in the order given
// (the export screen sorts Projects findings by when their photos were
// taken — see lib/projectReport). A finding's photos are stacked in its
// Photo cell, carrying on into extra rows past Excel's row height limit;
// Date is its first photo's (or, with none, when it was written).
export async function buildProjectWorkbook(
  items: ExcelFinding[],
  onProgress?: (progress: ExcelProgress) => void,
  flow?: FlowExport,
  heading?: RegisterHeading,
): Promise<Blob> {
  const totalPhotos = items.reduce((n, i) => n + i.photos.length, 0);
  let donePhotos = 0;
  onProgress?.({ stage: "photos", done: 0, total: totalPhotos });

  const ExcelJS = (await import("exceljs")).default;
  const wb = new ExcelJS.Workbook();
  const template = await (await fetch(templateDataUrl)).arrayBuffer();
  await wb.xlsx.load(template);
  const ws = wb.worksheets[0];

  // the template's header styling, on five headings instead of seven
  const header = ws.getRow(1);
  const headStyle = JSON.parse(JSON.stringify(header.getCell(1).style));
  for (let c = 1; c <= 7; c++) {
    const cell = header.getCell(c);
    if (c <= PROJECT_HEADINGS.length) {
      cell.style = JSON.parse(JSON.stringify(headStyle));
      cell.value = PROJECT_HEADINGS[c - 1];
    } else {
      cell.value = null;
      cell.style = {};
    }
  }
  const photoPx = PAD + PHOTO_W + PAD + 4;
  ws.getColumn(PCOL.photo).width = colWidthFor(photoPx);
  ws.getColumn(PCOL.location).width = 22;
  ws.getColumn(PCOL.notes).width = 46;
  ws.getColumn(PCOL.date).width = 12;
  ws.getColumn(PCOL.risk).width = 18;
  for (const c of [6, 7]) ws.getColumn(c).width = 9;
  const locPx = colPx(22);
  const notesPx = colPx(46);
  const head = reserveTitle(ws, heading);

  let rowNum = head + 1;
  for (const { finding, photos } of items) {
    const locationText = [finding.level, finding.location].filter(Boolean).join("\n");
    const textFloor = Math.max(PAD + estimateTextPx(locationText, locPx) + PAD, PAD + estimateTextPx(finding.note, notesPx) + PAD, MIN_ROW_PX, 2 * LINE_PX + 2 * PAD);

    // photos one under another in the Photo column
    const rowHeights: number[] = [];
    const placements: { imageId: number; rowIdx: number; y: number; h: number }[] = [];
    let rowIdx = 0;
    let y = PAD;
    for (const p of photos) {
      const { blob: jpeg, width, height } = await excelPhoto(p);
      const bytes = new Uint8Array(await jpeg.arrayBuffer());
      const imageId = wb.addImage({ buffer: bytes as unknown as ArrayBuffer, extension: "jpeg" });
      const h = (PHOTO_W * height) / width;
      if (y + h + PAD > MAX_ROW_PX && y > PAD) {
        rowHeights.push(y - GAP + PAD);
        rowIdx++;
        y = PAD;
      }
      placements.push({ imageId, rowIdx, y, h });
      y += h + GAP;
      onProgress?.({ stage: "photos", done: ++donePhotos, total: totalPhotos });
    }
    rowHeights.push(photos.length ? y - GAP + PAD : 0);
    for (let i = 0; i < rowHeights.length; i++) rowHeights[i] = Math.max(rowHeights[i], i === 0 ? textFloor : MIN_ROW_PX);

    const first = rowNum;
    const last = rowNum + rowHeights.length - 1;
    rowHeights.forEach((px, i) => {
      const row = ws.getRow(first + i);
      row.height = Math.min(409, Math.ceil(px * 0.75));
      for (let c = 1; c <= PROJECT_HEADINGS.length; c++) {
        const cell = row.getCell(c);
        cell.font = FONT;
        const inner = c === PCOL.photo; // one box across its rows
        cell.border = {
          left: THIN,
          right: THIN,
          top: inner && i > 0 ? undefined : THIN,
          bottom: inner && i < rowHeights.length - 1 ? undefined : THIN,
        };
      }
    });

    const topLeft = { horizontal: "left", vertical: "top", wrapText: true } as const;
    const centred = { horizontal: "center", vertical: "middle", wrapText: true } as const;
    const row = ws.getRow(first);
    const loc = row.getCell(PCOL.location);
    loc.value = locationText || null;
    loc.alignment = topLeft;
    const notes = row.getCell(PCOL.notes);
    notes.value = finding.note || null;
    notes.alignment = topLeft;
    const date = row.getCell(PCOL.date);
    date.value = dateAndTime(photos.length ? Math.min(...photos.map((p) => p.takenAt)) : finding.createdAt);
    date.alignment = centred;
    const risk = row.getCell(PCOL.risk);
    const defect = defectTypeStyle(finding.defectType);
    if (defect) {
      risk.value = riskValue(defect);
      risk.fill = { type: "pattern", pattern: "solid", fgColor: { argb: `FF${defect.bg.slice(1).toUpperCase()}` } };
      risk.font = { ...FONT, bold: true, color: { argb: `FF${defect.text.slice(1).toUpperCase()}` } };
    }
    risk.alignment = centred;
    row.getCell(PCOL.photo).alignment = topLeft;

    if (last > first) for (const c of [PCOL.location, PCOL.notes, PCOL.date, PCOL.risk]) ws.mergeCells(first, c, last, c);

    for (const p of placements) {
      ws.addImage(p.imageId, {
        tl: {
          nativeCol: PCOL.photo - 1,
          nativeColOff: Math.round(PAD * EMU_PER_PX),
          nativeRow: first - 1 + p.rowIdx,
          nativeRowOff: Math.round(p.y * EMU_PER_PX),
        } as never,
        ext: { width: PHOTO_W_EMU / EMU_PER_PX + 1e-6, height: p.h },
        editAs: "oneCell",
      });
    }
    rowNum = last + 1;
  }

  ws.views = [{ state: "frozen", ySplit: head, topLeftCell: `A${head + 1}`, activeCell: `A${head + 1}` }];
  await drawTitle(wb, ws, heading, PCOL.risk);
  onProgress?.({ stage: "building" });
  return writeWorkbook(wb, flow);
}
