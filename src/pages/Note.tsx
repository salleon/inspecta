import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useNavigate, useParams, useSearchParams, useLocation as useRouterLocation } from "react-router-dom";
import type { DefectType, Finding, Photo } from "../db/types";
import {
  addPhoto,
  createFinding,
  deleteFinding,
  deletePhoto,
  setPhotoMarks,
  getFinding,
  getSite,
  getThumbnail,
  listFindings,
  listPhotos,
  photoCount,
  savedScreenCopy,
  withMarked,
  updateFinding,
} from "../db/db";
import { capturePhoto, markUpPhoto, pickFromGallery } from "../lib/capture";
import { warmCamera } from "../lib/cameraStream";
import { shownBlob } from "../lib/markup";
import { confirmFirst } from "../components/Message";
import { IconRetake, IconTrash, IconChevronLeft, IconPlus, IconCamera, IconCheck, IconPen, IconGallery } from "../components/Icons";
import RoundIconButton from "../components/RoundIconButton";
import DefectTypePill from "../components/DefectTypePill";
import LevelField from "../components/LevelField";
import LocationSuggestions from "../components/LocationSuggestions";
import { siteLocations, suggestLocations } from "../lib/locationSuggestions";
import { pickerDefectTypes } from "../lib/defectTypes";
import { learnCategory, suggestCategories, unlearnCategory, type CategorySuggestion } from "../lib/esrSuggest";
import { EsrBrowseSheet, EsrLink, EsrSelectedCard, EsrSuggestionList } from "../components/EsrCategory";
import { useBackHandler } from "../lib/backButton";
import PhotoViewer from "../components/PhotoViewer";
import { useTourScene } from "../lib/tour";
import { testFindingUrl, type TestKind } from "../lib/testPhotos";

interface PhotoRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

type FindingFields = Pick<Finding, "note" | "rectification" | "location" | "defectType" | "level" | "esrCategory">;

const sameFields = (a: FindingFields, b: FindingFields | null) =>
  !!b && a.note === b.note && a.rectification === b.rectification && a.location === b.location && a.defectType === b.defectType && a.level === b.level && a.esrCategory === b.esrCategory;

// how long after the last keystroke typed text is saved
const TYPING_SAVE_MS = 700;

export default function Note() {
  const { siteId, findingId } = useParams<{ siteId: string; findingId: string }>();
  const navigate = useNavigate();
  const routerLocation = useRouterLocation();
  // a stair test's photo or note, or a flow test's defect (lib/testPhotos):
  // it stays with the test, and leaving goes back to where in the test it
  // was opened from
  const [search] = useSearchParams();
  const testKind: TestKind = search.get("flow") ? "flow" : "stair";
  const testId = search.get("flow") || search.get("test") || undefined;
  const leaveTo = (testId && search.get("back")) || `/site/${siteId}/findings`;
  const nextUrl = (id: string) => (testId ? testFindingUrl(siteId!, testId, id, leaveTo, testKind) : `/site/${siteId}/finding/${id}/note`);
  const ofTest = testId ? (testKind === "flow" ? { flowTestId: testId } : { stairTestId: testId }) : {};
  const flowDefect = !!testId && testKind === "flow";

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const [fullUrls, setFullUrls] = useState<string[]>([]);
  // small copies for the thumbnail strip (see lib/thumbnail), by photo id
  const [thumbUrls, setThumbUrls] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState(0);
  const [note, setNote] = useState("");
  const [rectification, setRectification] = useState("");
  const [location, setLocation] = useState("");
  // locations already used on this site's other findings, most recent
  // first, for the suggestion buttons under the Location box
  const [siteLocs, setSiteLocs] = useState<string[]>([]);
  const [locationFocused, setLocationFocused] = useState(false);
  const [defectType, setDefectType] = useState<DefectType | undefined>(undefined);
  const [level, setLevel] = useState<string | undefined>(undefined);
  // the level "Save & next finding" copied over from the previous finding,
  // so we can say so under the field until it's changed
  const carriedLevel = (routerLocation.state as { carriedLevel?: string } | null)?.carriedLevel;
  const [pickingDefectType, setPickingDefectType] = useState(false);
  // ESR category: the picked item code, the top 5
  // suggestions for what's typed so far, and whether the suggestions are
  // reopened over a picked one ("Change") or the full list is open
  const [esrCategory, setEsrCategory] = useState<string | undefined>(undefined);
  const [categorySuggestions, setCategorySuggestions] = useState<CategorySuggestion[]>([]);
  const [changingCategory, setChangingCategory] = useState(false);
  // the "Quick add" box starts closed; tapping it drops the suggestions down
  const [categoryOpen, setCategoryOpen] = useState(false);
  // the tour opens Quick add to show the suggestions
  useTourScene("quick-add", () => setCategoryOpen(true), () => setCategoryOpen(false));
  const [browsingCategories, setBrowsingCategories] = useState(false);
  const [busy, setBusy] = useState(false);
  // when a text field has focus (keyboard is up), shrink the photo so both
  // Note and Location stay visible above the keyboard without scrolling
  const [fieldFocused, setFieldFocused] = useState(false);
  // Projects sites have no ESR category section (see lib/projectReport)
  const [isProject, setIsProject] = useState(false);

  // the tapped thumbnail's on-screen position, handed over from Findings
  // via navigation state — captured once at mount, used to grow the photo
  // card out from that exact spot instead of just cutting to this screen
  const photoBoxRef = useRef<HTMLDivElement>(null);
  const originRectRef = useRef<PhotoRect | undefined>(
    (routerLocation.state as { photoRect?: PhotoRect } | null)?.photoRect,
  );

  useLayoutEffect(() => {
    const origin = originRectRef.current;
    const el = photoBoxRef.current;
    if (!origin || !el) return;
    const final = el.getBoundingClientRect();
    if (final.width === 0 || final.height === 0) return;
    const dx = origin.left - final.left;
    const dy = origin.top - final.top;
    const sx = origin.width / final.width;
    const sy = origin.height / final.height;
    el.style.transformOrigin = "top left";
    el.style.transition = "none";
    el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    // force a reflow so the browser registers that starting transform
    // before we animate away from it
    void el.offsetHeight;
    el.style.transition = "transform 380ms cubic-bezier(0.16, 1, 0.3, 1)";
    el.style.transform = "none";
    const clear = () => {
      el.style.transition = "";
      el.style.transform = "";
      el.style.transformOrigin = "";
    };
    el.addEventListener("transitionend", clear, { once: true });
    return () => el.removeEventListener("transitionend", clear);
    // one-shot entrance transition — deliberately runs once on mount only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // the finding whose fields are on screen (null until it's loaded), and
  // those fields as last loaded or saved: nothing is saved or deleted
  // before the finding has loaded, as the screen's fields are blank until
  // then, and nothing unchanged is written again
  const loadedFor = useRef<string | null>(null);
  const savedFields = useRef<FindingFields | null>(null);
  // a stair test photo's stair and run, carried on by Save & next like the level
  const stairRun = useRef<{ stairId?: string; run?: number }>({});

  async function refresh(selectIndex?: number) {
    if (!findingId) return;
    const f = await getFinding(findingId);
    if (f) {
      savedFields.current = { note: f.note ?? "", rectification: f.rectification ?? "", location: f.location ?? "", defectType: f.defectType, level: f.level, esrCategory: f.esrCategory };
      loadedFor.current = findingId;
      stairRun.current = { ...(f.stairId ? { stairId: f.stairId } : {}), ...(f.run !== undefined ? { run: f.run } : {}) };
    }
    setNote(f?.note ?? "");
    setRectification(f?.rectification ?? "");
    setLocation(f?.location ?? "");
    setDefectType(f?.defectType);
    setLevel(f?.level);
    setEsrCategory(f?.esrCategory);
    const p = await listPhotos(findingId);
    setPhotos(p);
    setSelected((prev) => {
      const target = selectIndex ?? prev;
      return Math.max(0, Math.min(target, p.length - 1));
    });
  }

  useEffect(() => {
    if (!siteId) return;
    let cancelled = false;
    listFindings(siteId).then((findings) => {
      if (!cancelled) setSiteLocs(siteLocations(findings, findingId));
    });
    getSite(siteId).then((site) => {
      if (!cancelled) setIsProject(site?.kind === "project");
    });
    return () => {
      cancelled = true;
    };
  }, [siteId, findingId]);

  useEffect(() => {
    refresh(0);
    // a note-only finding (the pen button) starts with the keyboard up
    if ((routerLocation.state as { noteOnly?: boolean } | null)?.noteOnly) document.getElementById("noteInput")?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [findingId]);

  // marked-up photos: their full-size marked copy is made (db/withMarked)
  // and shown as soon as it's ready
  useEffect(() => {
    if (!photos.some((p) => p.marks?.length && !p.marked)) return;
    let cancelled = false;
    void Promise.all(photos.map(withMarked)).then((done) => {
      if (!cancelled) setPhotos(done);
    });
    return () => {
      cancelled = true;
    };
  }, [photos]);

  // Shown from the saved screen-size copy where there is one (a 12 MP
  // original is ~48 MB to decode, every time a finding opens); the original
  // only when zoomed in, full screen. A photo just taken shows its original
  // until its copy's made.
  useEffect(() => {
    let cancelled = false;
    const made: string[] = [];
    const url = (b: Blob) => {
      const u = URL.createObjectURL(b);
      made.push(u);
      return u;
    };
    void (async () => {
      const copies = await Promise.all(photos.map((p) => savedScreenCopy(p.id).catch(() => undefined)));
      if (cancelled) return;
      const shown = photos.map((p, i) => url(copies[i] ?? shownBlob(p)));
      setPhotoUrls(shown);
      setFullUrls(photos.map((p, i) => (copies[i] ? url(shownBlob(p)) : shown[i])));
    })();
    return () => {
      cancelled = true;
      made.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [photos]);

  // Thumbnail URLs live in a ref keyed by photo id, so a refresh (e.g.
  // after adding a photo) only makes the new ones and drops removed ones —
  // existing thumbnails never flicker.
  const thumbCache = useRef(new Map<string, string>());
  useEffect(() => {
    let cancelled = false;
    const cache = thumbCache.current;
    const ids = new Set(photos.map((p) => p.id));
    for (const [id, url] of cache) {
      if (!ids.has(id)) {
        URL.revokeObjectURL(url);
        cache.delete(id);
      }
    }
    setThumbUrls(Object.fromEntries(cache));
    (async () => {
      for (const p of photos) {
        if (cache.has(p.id)) continue;
        const thumb = await getThumbnail(p).catch(() => null);
        if (cancelled) return;
        if (!thumb) continue;
        cache.set(p.id, URL.createObjectURL(thumb));
        setThumbUrls(Object.fromEntries(cache));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [photos]);
  useEffect(() => {
    const cache = thumbCache.current;
    return () => cache.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  // re-ranked a moment after typing stops, not on every keystroke
  useEffect(() => {
    const t = setTimeout(() => setCategorySuggestions(suggestCategories(note, location)), 250);
    return () => clearTimeout(t);
  }, [note, location]);

  const wasCollapsedRef = useRef(false);
  // guards the pen button against a double tap making two findings
  const startingNoteOnly = useRef(false);
  // the thumbnail strip scrolls sideways under the pinned + / gallery
  // tiles; a fade on either edge shows there are more photos that way
  const stripRef = useRef<HTMLDivElement>(null);
  const [stripFade, setStripFade] = useState({ left: false, right: false });
  function updateStripFade() {
    const el = stripRef.current;
    const next = el ? { left: el.scrollLeft > 1, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 } : { left: false, right: false };
    setStripFade((f) => (f.left === next.left && f.right === next.right ? f : next));
  }
  useEffect(() => {
    updateStripFade();
    window.addEventListener("resize", updateStripFade);
    return () => window.removeEventListener("resize", updateStripFade);
  }, [photos, fieldFocused]);
  // keep the selected photo's thumbnail in view (e.g. just added)
  useEffect(() => {
    const thumb = stripRef.current?.children[selected] as HTMLElement | undefined;
    thumb?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [selected, photos.length]);
  // the full-screen photo viewer, and where the photo sat when it opened
  const [viewing, setViewing] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  // Android back: close the defect type picker if it's open, otherwise
  // save and go to the findings list — same as the on-screen back arrow
  // (without this, back left the screen without saving what was typed).
  // Called before the early return below — hooks must always run.
  useBackHandler(() => {
    if (pickingDefectType) setPickingDefectType(false);
    else if (!busy) void handleBack();
    return true;
  });

  if (!siteId || !findingId) return null;

  const activePhoto = photos[selected];
  const activeUrl = photoUrls[selected] ?? null;

  // leaving: going off this finding (back, Save & close, Save & next)
  async function persist(leaving = false) {
    if (!findingId || loadedFor.current !== findingId) return;
    const fields: FindingFields = { note, rectification, location, defectType, level, esrCategory };
    // a finding left with nothing in it (e.g. the pen button tapped by
    // mistake) isn't kept; the level alone doesn't count, it's carried over.
    // Photos are counted in the database, not on screen: one just taken
    // may not be showing yet.
    if (leaving && !note.trim() && !rectification.trim() && !location.trim() && !defectType && !esrCategory && !(await photoCount(findingId))) {
      await deleteFinding(findingId);
      return;
    }
    if (sameFields(fields, savedFields.current)) return;
    await updateFinding(findingId, fields);
    if (loadedFor.current === findingId) savedFields.current = fields;
  }

  // the phone locks, or another app comes up: what's typed so far is saved,
  // so Android closing the app in the background doesn't lose it
  const persistNow = useRef(persist);
  persistNow.current = persist;
  useEffect(() => {
    const away = () => {
      if (document.visibilityState === "hidden") void persistNow.current();
    };
    document.addEventListener("visibilitychange", away);
    window.addEventListener("pagehide", away);
    return () => {
      document.removeEventListener("visibilitychange", away);
      window.removeEventListener("pagehide", away);
    };
  }, []);

  // typing is saved after a short pause too, so a crash or a restart
  // (e.g. after an app update) doesn't lose it
  useEffect(() => {
    if (loadedFor.current !== findingId) return;
    const t = setTimeout(() => void persistNow.current(), TYPING_SAVE_MS);
    return () => clearTimeout(t);
  }, [note, rectification, location, findingId]);

  // Used by both the back button and "Save & close" — they're the same
  // action (persist the note/location, then return to the list).
  async function handleBack() {
    await persist(true);
    navigate(leaveTo);
  }

  // the pen part of Save & next: the next finding without a photo — no
  // camera, straight into a blank finding with the keyboard up
  async function handleSaveAndNextNoteOnly() {
    if (!siteId || busy || startingNoteOnly.current) return;
    startingNoteOnly.current = true;
    try {
      await persist(true);
      const carry = level || undefined;
      const finding = await createFinding(siteId, { ...(carry ? { level: carry } : {}), ...ofTest, ...(testId ? stairRun.current : {}) });
      navigate(nextUrl(finding.id), { state: { carriedLevel: carry, noteOnly: true } });
    } finally {
      startingNoteOnly.current = false;
    }
  }

  async function handleSaveAndNextFinding() {
    if (!siteId || busy) return;
    await persist(true);
    // Launch the camera straight away for the next finding — no
    // intermediate screen. Cancelling just leaves you on Findings, since a
    // finding can't exist without a first photo.
    setBusy(true);
    try {
      // carry the level over to the next finding — a
      // cleared level carries nothing, so the next one starts empty too
      const carry = level || undefined;
      const shot = await capturePhoto({ title: "Next finding", level: carry, siteId });
      if (!shot) {
        navigate(leaveTo);
        return;
      }
      const finding = await createFinding(siteId, { ...(carry ? { level: carry } : {}), ...ofTest, ...(testId ? stairRun.current : {}) });
      await addPhoto(finding.id, siteId, shot.blob, undefined, shot.marks);
      navigate(nextUrl(finding.id), carry ? { state: { carriedLevel: carry } } : undefined);
    } finally {
      setBusy(false);
    }
  }

  async function handleRetake() {
    if (!findingId || !siteId || busy || !activePhoto) return;
    setBusy(true);
    try {
      const shot = await capturePhoto({ title: "Retake", level: level || undefined, siteId });
      if (!shot) return; // cancelled
      const idx = selected;
      // the new photo is saved first, so a failed save never loses the old one
      await addPhoto(findingId, siteId, shot.blob, undefined, shot.marks);
      await deletePhoto(activePhoto.id);
      await refresh(idx);
    } finally {
      setBusy(false);
    }
  }

  async function handleAddPhoto() {
    if (!findingId || !siteId || busy) return;
    setBusy(true);
    try {
      await persist(); // don't lose a typed note/location while the camera is open
      const shot = await capturePhoto({ title: `Photo ${photos.length + 1}`, level: level || undefined, siteId });
      if (!shot) return; // cancelled
      await addPhoto(findingId, siteId, shot.blob, undefined, shot.marks);
      await refresh(photos.length); // select the newly added photo
    } finally {
      setBusy(false);
    }
  }

  // ✎ Mark up the photo on show: circles, measurements etc. over the
  // original, which is kept so they can be changed again later
  async function handleMarkUp() {
    if (!activePhoto || busy) return;
    const r = await markUpPhoto(activePhoto.blob, activePhoto.marks ?? []);
    if (!r) return; // cancelled
    setBusy(true);
    try {
      await setPhotoMarks(activePhoto.id, r.marks, r.blob);
      const url = thumbCache.current.get(activePhoto.id);
      if (url) URL.revokeObjectURL(url);
      thumbCache.current.delete(activePhoto.id);
      await refresh(selected);
    } finally {
      setBusy(false);
    }
  }

  // photos already on the phone: one or several, added after the others in
  // the order picked, stamped with when they were taken
  async function handleAddFromGallery() {
    if (!findingId || !siteId || busy) return;
    setBusy(true);
    try {
      await persist(); // don't lose a typed note/location while the picker is open
      const picked = await pickFromGallery();
      if (!picked.length) return; // cancelled
      for (const p of picked) await addPhoto(findingId, siteId, p.blob, p.takenAt);
      await refresh(photos.length); // select the first one added
    } finally {
      setBusy(false);
    }
  }

  // Tapping the photo while it's collapsed (a text field has focus) should
  // just bring it back to full size — not jump straight to the camera. We
  // read fieldFocused on pointerdown rather than in the click handler
  // because tapping the photo blurs the focused field first, which would
  // otherwise make every tap look like the field was never focused by the
  // time onClick runs.
  function handlePhotoPointerDown() {
    wasCollapsedRef.current = fieldFocused;
  }
  // with a photo: open it full screen; without one: open the camera (more
  // photos are added with the dashed "+" tile)
  function handlePhotoTap() {
    if (wasCollapsedRef.current) return; // this tap just re-expanded it
    const box = photoBoxRef.current;
    if (!activeUrl || !box) {
      handleAddPhoto();
      return;
    }
    const r = box.getBoundingClientRect();
    setViewing({ x: r.left, y: r.top, w: r.width, h: r.height });
  }

  // Saved straight away (not just on leaving the screen) so a picked type
  // is never lost. Picking is always optional — undefined clears it.
  async function handlePickDefectType(type: DefectType | undefined) {
    setDefectType(type);
    setPickingDefectType(false);
    if (findingId) await updateFinding(findingId, { defectType: type });
  }

  // Saved straight away, like the defect type. A pick also teaches the
  // suggestions this note's wording (see lib/esrSuggest).
  async function handlePickCategory(code: string | undefined) {
    // a changed or cleared pick was a mis-tap: don't keep learning from it
    if (esrCategory && esrCategory !== code) unlearnCategory(note, esrCategory);
    if (code && code !== esrCategory) learnCategory(note, code);
    setEsrCategory(code);
    setChangingCategory(false);
    setCategoryOpen(false);
    setBrowsingCategories(false);
    if (findingId) await updateFinding(findingId, { esrCategory: code });
  }

  // defect type and level always; ESR categories are for AFSS reports
  // only: never on a Projects site
  const showDefectType = true;
  const showLevel = true;
  // nor on a stair test's photos, which aren't in the site's report
  const showCategory = !isProject && !testId;

  async function handleDelete() {
    if (!activePhoto || !findingId) return;
    await deletePhoto(activePhoto.id);
    const remaining = await listPhotos(findingId);
    // Deleting the last photo just leaves the finding photo-less (the
    // camera placeholder + "Tap to add picture" state below already
    // handles that) — it does NOT delete the finding itself. The note and
    // location text the person already typed stays exactly as it was;
    // they can retake/add a photo from here the same way they did the
    // first time.
    await refresh(Math.min(selected, Math.max(remaining.length - 1, 0)));
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
      {/* top bar */}
      <div style={{ flexShrink: 0, padding: "18px 18px 12px", display: "flex", alignItems: "center", gap: 12 }}>
        <RoundIconButton size={32} ariaLabel={flowDefect ? "Save and back to the flow test" : testId ? "Save and back to the test" : "Save and back to findings"} onClick={handleBack}>
          <IconChevronLeft size={20} strokeWidth={2.2} />
        </RoundIconButton>
        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontSize: 15, fontWeight: 800 }}>{flowDefect ? "Photo or defect" : testId ? "Photo or note" : "Finding"}</div>
          {testId && <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)" }}>{flowDefect ? "Flow test · Defects" : "Stair test · Photos & notes"}</div>}
        </div>
      </div>

      {/* .finding-scroll stops every section in here from shrinking — the
          column scrolls instead, however many fields get added below */}
      <div className="finding-scroll" style={{ flexGrow: 1, overflowY: "auto", padding: "4px 18px 18px", display: "flex", flexDirection: "column", gap: fieldFocused ? 10 : 16 }}>
        {/* photo — collapses when a text field is focused so Note and
            Location stay visible above the keyboard without scrolling.
            Grows in from the tapped thumbnail's position on first mount
            (see the useLayoutEffect above) when arriving from Findings. */}
        <div
          data-tour="photo"
          ref={photoBoxRef}
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: fieldFocused ? undefined : "4/3",
            height: fieldFocused ? 96 : undefined,
            borderRadius: 16,
            overflow: "hidden",
            background: "linear-gradient(160deg, var(--panel-2), #050f1a)",
            border: "1px solid var(--border)",
            flexShrink: 0,
            transition: "height 180ms ease",
          }}
        >
          {/* tapping the photo opens it full screen (the camera when there's
              no photo yet). If a text field currently has focus, this first
              tap just re-expands the collapsed photo instead. */}
          <button
            aria-label={activeUrl ? "View photo full screen" : "Take a photo for this finding"}
            onPointerDown={handlePhotoPointerDown}
            onClick={handlePhotoTap}
            disabled={busy}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              padding: 0,
              border: "none",
              background: "none",
            }}
          >
            {activeUrl ? (
              <img
                key={activePhoto?.id}
                src={activeUrl}
                alt=""
                className="photo-fade"
                // hidden while the viewer shows it, so it looks like it lifted out
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: viewing ? 0 : 1 }}
              />
            ) : (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: 0.3,
                }}
              >
                <IconCamera size={40} color="var(--text)" strokeWidth={1.4} />
              </div>
            )}
          </button>
          {activePhoto && !fieldFocused && (
            <button
              type="button"
              data-tour="mark-up"
              onClick={handleMarkUp}
              disabled={busy}
              style={{
                position: "absolute",
                right: 12,
                bottom: 12,
                padding: "7px 11px",
                borderRadius: 10,
                background: "rgba(7,27,44,0.85)",
                border: "1px solid rgba(245,165,92,0.6)",
                color: "#f7b977",
                fontSize: 12,
                fontWeight: 800,
                whiteSpace: "nowrap",
              }}
            >
              ✎ Mark up
            </button>
          )}
          {!activePhoto && !fieldFocused && (
            <button
              type="button"
              onClick={handleAddFromGallery}
              disabled={busy}
              style={{
                position: "absolute",
                left: "50%",
                bottom: 12,
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(7,27,44,0.8)",
                border: "1px solid var(--border-strong)",
                fontSize: 13,
                fontWeight: 800,
                color: "var(--text)",
                whiteSpace: "nowrap",
              }}
            >
              <IconGallery size={16} color="var(--accent)" /> Choose from gallery
            </button>
          )}
          {!activePhoto && !fieldFocused && (
            <div
              style={{
                position: "absolute",
                top: "58%",
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: 16,
                fontWeight: 800,
                color: "rgba(255,255,255,0.55)",
                textShadow: "0 1px 2px rgba(0,0,0,0.4)",
                pointerEvents: "none",
                textAlign: "center",
              }}
            >
              Tap to add picture
            </div>
          )}
          {photos.length > 1 && (
            <div
              style={{
                position: "absolute",
                left: 10,
                top: 8,
                fontSize: 11,
                fontWeight: 800,
                color: "#ffffff",
                background: "rgba(7,27,44,0.7)",
                borderRadius: 8,
                padding: "3px 8px",
              }}
            >
              {selected + 1} / {photos.length}
            </div>
          )}

          {/* retake / delete — overlaid on the photo instead of a row below
              it, so the thumbnail strip below always has full room */}
          {activePhoto && !fieldFocused && (
            <div style={{ position: "absolute", right: 8, top: 8, display: "flex", flexDirection: "column", gap: 6 }}>
              <button
                aria-label="Retake photo"
                onClick={handleRetake}
                onPointerDown={warmCamera}
                disabled={busy}
                style={overlayIconButtonStyle}
              >
                <IconRetake size={15} color="#fff" />
              </button>
              <button
                aria-label="Delete photo"
                onClick={() => confirmFirst("Delete this photo?", "It comes off the finding.", () => void handleDelete())}
                disabled={busy}
                style={overlayIconButtonStyle}
              >
                <IconTrash size={15} color="#e07a7a" />
              </button>
            </div>
          )}
        </div>

        {/* thumbnail strip — every photo on this finding is reachable, not
            just the latest; hidden while typing to leave Note + Location
            both visible above the keyboard */}
        {photos.length > 0 && !fieldFocused && (
          // Fixed height (thumbnail + scrollbar room) as well as the
          // .finding-scroll no-shrink rule: a horizontal scroller in a flex
          // column is otherwise the first thing squashed when the screen
          // gets taller than the phone.
          // The + and gallery tiles are pinned on the right; only the
          // thumbnails scroll, so adding stays one tap however many there are.
          <div data-tour="photo-strip" style={{ flexShrink: 0, display: "flex", gap: 8 }}>
            <div
              ref={stripRef}
              onScroll={updateStripFade}
              style={{
                flex: 1,
                minWidth: 0,
                height: THUMB_SIZE + 4,
                minHeight: THUMB_SIZE + 4,
                display: "flex",
                gap: 8,
                overflowX: "auto",
                overflowY: "hidden",
                paddingBottom: 2,
                scrollbarWidth: "none",
                maskImage: stripFadeMask(stripFade),
                WebkitMaskImage: stripFadeMask(stripFade),
              }}
            >
              {photos.map((p, i) => (
                <button
                  key={p.id}
                  aria-label={`View photo ${i + 1}`}
                  onClick={() => setSelected(i)}
                  className="thumb-in"
                  style={{
                    flexShrink: 0,
                    width: THUMB_SIZE,
                    height: THUMB_SIZE,
                    borderRadius: 10,
                    overflow: "hidden",
                    padding: 0,
                    position: "relative",
                    background: "var(--panel-2)",
                    border: i === selected ? "2px solid var(--accent)" : "1px solid var(--border-strong)",
                  }}
                >
                  {thumbUrls[p.id] && (
                    <img src={thumbUrls[p.id]} alt="" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
                  )}
                  {p.marks?.length ? (
                    <span
                      aria-label="Marked up"
                      style={{ position: "absolute", right: 2, bottom: 2, padding: "1px 4px", borderRadius: 5, background: "rgba(0,0,0,.6)", color: "#f7b977", fontSize: 10, fontWeight: 800, lineHeight: "14px" }}
                    >
                      ✎
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
            <button aria-label="Add another photo to this finding" onClick={handleAddPhoto} onPointerDown={warmCamera} disabled={busy} style={addTileStyle}>
              <IconPlus size={18} strokeWidth={2.2} />
            </button>
            <button aria-label="Add photos from the gallery" onClick={handleAddFromGallery} disabled={busy} style={addTileStyle}>
              <IconGallery size={20} />
            </button>
          </div>
        )}

        {/* note */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label htmlFor="noteInput" style={labelStyle}>{isProject ? "Note" : "Defect"}</label>
          <textarea
            id="noteInput"
            rows={fieldFocused ? 2 : 3}
            placeholder="Tap to add"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onFocus={() => setFieldFocused(true)}
            onBlur={() => setFieldFocused(false)}
            style={fieldStyle}
          />
        </div>

        {/* the inspector's rectification notes, apart from the defect (AFSS
            sites: they go in the reports beside the corrective action) */}
        {!isProject && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="rectificationInput" style={labelStyle}>Rectification notes</label>
            <textarea
              id="rectificationInput"
              rows={fieldFocused ? 2 : 3}
              placeholder="Tap to add"
              value={rectification}
              onChange={(e) => setRectification(e.target.value)}
              onFocus={() => setFieldFocused(true)}
              onBlur={() => setFieldFocused(false)}
              style={fieldStyle}
            />
          </div>
        )}

        {/* location, with suggestions from this site's other findings while
            typing (data-keep-visible keeps the buttons above the keyboard) */}
        <div data-keep-visible style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label htmlFor="locationInput" style={labelStyle}>Location</label>
          <input
            id="locationInput"
            type="text"
            placeholder="Tap to add"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onFocus={() => {
              setFieldFocused(true);
              setLocationFocused(true);
            }}
            onBlur={() => {
              setFieldFocused(false);
              setLocationFocused(false);
            }}
            style={fieldStyle}
          />
          {locationFocused && (
            <LocationSuggestions suggestions={suggestLocations(siteLocs, location)} onPick={setLocation} />
          )}
        </div>

        {/* level — optional, carried to the next finding */}
        {showLevel && (
          <div data-tour="level" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="levelInput" style={labelStyle}>Level</label>
            <LevelField
              value={level}
              onChange={setLevel}
              onFocus={() => setFieldFocused(true)}
              onBlur={() => setFieldFocused(false)}
              fieldStyle={fieldStyle}
            />
            {carriedLevel && level === carriedLevel && (
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--accent)" }}>Same level as your last finding</div>
            )}
          </div>
        )}

        {/* defect type */}
        {showDefectType && (
          <div data-tour="defect-type" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label htmlFor="defectTypeInput" style={labelStyle}>Defect type</label>
            <button
              id="defectTypeInput"
              type="button"
              // Don't let this tap blur a focused Note/Location first: the
              // blur re-expands the photo, shoving this button down so the
              // tap misses it (it'd take a second tap to open).
              onPointerDown={(e) => e.preventDefault()}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                (document.activeElement as HTMLElement | null)?.blur();
                setPickingDefectType(true);
              }}
              style={{ ...fieldStyle, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, textAlign: "left", padding: defectType ? "9px 14px" : fieldStyle.padding }}
            >
              {defectType ? (
                <DefectTypePill type={defectType} />
              ) : (
                <span style={{ color: "var(--muted-2)" }}>Tap to select (optional)</span>
              )}
              <IconChevronLeft size={16} color="var(--muted-2)" style={{ transform: "rotate(-90deg)", flexShrink: 0 }} />
            </button>
          </div>
        )}

        {/* ESR category — advanced controls; suggested from the note as
            it's typed, optional (none = Uncategorised) */}
        {showCategory && (
          <div data-tour="esr" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={labelStyle}>ESR category</div>
            {esrCategory && !changingCategory ? (
              <>
                <EsrSelectedCard code={esrCategory} onClear={() => handlePickCategory(undefined)} />
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <EsrLink onClick={() => setChangingCategory(true)}>Change ›</EsrLink>
                </div>
              </>
            ) : !categoryOpen && !changingCategory ? (
              <CategoryBoxButton label="Quick add" open={false} onClick={() => setCategoryOpen(true)} />
            ) : (
              <>
                <CategoryBoxButton
                  label={changingCategory ? "Change category" : "Quick add"}
                  open
                  onClick={() => {
                    setCategoryOpen(false);
                    setChangingCategory(false);
                  }}
                />
                {categorySuggestions.length ? (
                  <EsrSuggestionList suggestions={categorySuggestions} current={esrCategory} onPick={handlePickCategory} />
                ) : (
                  <div style={{ fontSize: 12, fontWeight: 500, color: "var(--muted-2)", padding: "2px 2px 0" }}>Suggestions appear here as you type the note.</div>
                )}
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <EsrLink onClick={() => setBrowsingCategories(true)}>Browse all categories ›</EsrLink>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* save bar — "Save & next finding" is the most-used action so it's
          the visually bigger button; the two sit side by side, Save & close
          on the left and Save & next finding on the right */}
      <div style={{ flexShrink: 0, padding: "12px 18px calc(26px + var(--sa-bottom))", display: "flex", flexDirection: "row", gap: 10 }}>
        <button
          data-tour="save-close"
          onClick={handleBack}
          style={{
            flex: 1,
            textAlign: "center",
            padding: "13px 0",
            borderRadius: 14,
            background: "var(--panel)",
            border: "1px solid var(--border)",
            fontSize: 13,
            fontWeight: 700,
            color: "var(--text)",
          }}
        >
          {flowDefect ? "Back to the flow test" : testId ? "Back to the test" : <>Save &amp; close</>}
        </button>
        {/* pen on the left: next finding without a photo; the rest opens
            the camera for the next finding, as before */}
        <div className="split-button" data-tour="save-next" style={{ flex: 1.35 }}>
          <button className="split-pen" aria-label="Save and next finding without a photo" onClick={handleSaveAndNextNoteOnly} disabled={busy}>
            <IconPen size={18} />
          </button>
          <button
            onClick={handleSaveAndNextFinding}
            onPointerDown={warmCamera}
            disabled={busy}
            className="glow-sweep"
            style={{
              position: "relative",
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              padding: "15px 0",
              background: "none",
              border: "none",
              fontSize: 14,
              fontWeight: 800,
              color: "var(--accent-text)",
              overflow: "hidden",
            }}
          >
            {busy ? (
              "Opening camera…"
            ) : (
              <>
                <IconCamera size={16} strokeWidth={2.2} /> Save &amp; next
              </>
            )}
          </button>
        </div>
      </div>

      {pickingDefectType && (
        <div
          className="sheet-backdrop"
          style={{ position: "absolute", inset: 0, background: "rgba(10,11,13,0.6)", display: "flex", alignItems: "flex-end" }}
          onClick={() => setPickingDefectType(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="sheet-panel"
            style={{ width: "100%", background: "var(--panel)", borderRadius: "20px 20px 0 0", padding: "22px 20px calc(28px + var(--sa-bottom))", display: "flex", flexDirection: "column", gap: 10 }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Defect type</div>
            {pickerDefectTypes(isProject).map((t, i, shown) => {
              const active = t.value === defectType;
              // AFSS sites only: the AFSS ones and Rectified / Outstanding under their own headings
              const heading = t.afss && !shown[i - 1]?.afss ? "AFSS" : t.previousInspection && !shown[i - 1]?.previousInspection ? "From a previous inspection" : "";
              return (
                <Fragment key={t.value}>
                  {heading && (
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10, fontSize: 12, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>
                      {heading}
                      <span style={{ flexGrow: 1, height: 1, background: "var(--border)" }} />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => handlePickDefectType(t.value)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background: "var(--panel-2)",
                      border: active ? "1px solid var(--accent)" : "1px solid var(--border)",
                      borderRadius: 12,
                      padding: "12px 14px",
                    }}
                  >
                    <DefectTypePill type={t.value} />
                    {active && <IconCheck size={18} color="var(--accent)" strokeWidth={2.6} />}
                  </button>
                </Fragment>
              );
            })}
            <button
              type="button"
              onClick={() => handlePickDefectType(undefined)}
              style={{ background: "none", border: "none", padding: "8px 0 0", fontSize: 13, fontWeight: 700, color: "var(--muted)" }}
            >
              {defectType ? "Clear defect type" : "Skip"}
            </button>
          </div>
        </div>
      )}

      {browsingCategories && (
        <EsrBrowseSheet current={esrCategory} onPick={handlePickCategory} onClose={() => setBrowsingCategories(false)} />
      )}

      {viewing && (
        <PhotoViewer
          urls={photoUrls}
          fullUrls={fullUrls}
          startIndex={selected}
          source={viewing}
          radius={16}
          note={note.trim() || undefined}
          place={[location.trim(), level].filter(Boolean).join(" · ") || undefined}
          onClose={(i) => {
            setSelected(i);
            setViewing(null);
          }}
        />
      )}
    </div>
  );
}

// photo thumbnail strip under the main photo
const THUMB_SIZE = 56;

// the dashed "+" (camera) and gallery tiles at the end of the strip
const addTileStyle: CSSProperties = {
  flexShrink: 0,
  width: THUMB_SIZE,
  height: THUMB_SIZE,
  borderRadius: 10,
  border: "1.5px dashed var(--border-strong)",
  background: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--muted)",
  padding: 0,
};

// fades the strip's edge where more thumbnails are scrolled out of view
function stripFadeMask({ left, right }: { left: boolean; right: boolean }) {
  if (!left && !right) return undefined;
  return `linear-gradient(to right, ${left ? "transparent, #000 24px" : "#000"}, ${right ? "#000 calc(100% - 24px), transparent" : "#000"})`;
}

const labelStyle: CSSProperties = {
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: "0.04em",
  textTransform: "uppercase",
  color: "var(--muted-2)",
};

const fieldStyle: CSSProperties = {
  background: "var(--panel-2)",
  border: "1px solid rgba(var(--accent-rgb), 0.28)",
  borderRadius: 12,
  padding: "13px 14px",
  fontSize: 14,
  fontWeight: 500,
  color: "var(--text)",
  outline: "none",
  resize: "none",
};

const overlayIconButtonStyle: CSSProperties = {
  width: 32,
  height: 32,
  borderRadius: "50%",
  background: "rgba(7,27,44,0.7)",
  border: "1px solid rgba(255,255,255,0.15)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
};

// The ESR category box: closed it reads "Quick add ⌄"; open, it heads the
// suggestions (teal, ⌃) and tapping it folds them away again.
function CategoryBoxButton({ label, open, onClick }: { label: string; open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-expanded={open}
      // same as the defect type button: don't let the blur of a focused
      // field shift the layout under the tap
      onPointerDown={(e) => e.preventDefault()}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => {
        (document.activeElement as HTMLElement | null)?.blur();
        onClick();
      }}
      style={{ ...fieldStyle, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, textAlign: "left", borderColor: open ? "var(--accent)" : "rgba(var(--accent-rgb), 0.28)" }}
    >
      <span style={{ color: open ? "var(--muted)" : "var(--muted-2)" }}>{label}</span>
      <IconChevronLeft size={16} color={open ? "var(--accent)" : "var(--muted-2)"} style={{ transform: open ? "rotate(90deg)" : "rotate(-90deg)", flexShrink: 0 }} />
    </button>
  );
}
