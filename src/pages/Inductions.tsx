import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import RoundIconButton from "../components/RoundIconButton";
import { IconChevronLeft } from "../components/Icons";
import FormActions from "../components/FormActions";
import ConfirmDialog from "../components/ConfirmDialog";
import { useBackHandler } from "../lib/backButton";
import { deleteInduction, deleteInductionGroup, listInductions, saveInduction, saveInductionGroup } from "../db/db";
import { DUE_COLOURS, bySoonest, daysLeft, dueStage, dueText, type Induction, type InductionGroup } from "../lib/inductions";

// Settings → Site inductions (see lib/inductions). Folders by name, then the
// codes in no folder; codes soonest due first. Each code has a Copy button,
// and its due date changes colour as it gets closer. Tap a code to edit it,
// a folder's name to fold it.

type CodeDraft = { kind: "code"; id?: string; createdAt?: number; name: string; code: string; expires: string; noExpiry: boolean; groupId?: string; newFolder: string | null; tried: boolean };
type FolderDraft = { kind: "folder"; id: string; name: string; error: string };
type Draft = CodeDraft | FolderDraft;

const newCode = (): CodeDraft => ({ kind: "code", name: "", code: "", expires: "", noExpiry: false, newFolder: null, tried: false });

// copies with the web clipboard, or the older way where that's refused
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    // fall through
  }
  const t = document.createElement("textarea");
  t.value = text;
  t.setAttribute("readonly", "");
  t.style.position = "fixed";
  t.style.opacity = "0";
  document.body.appendChild(t);
  t.select();
  try {
    document.execCommand("copy");
  } finally {
    t.remove();
  }
}

const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";
const inputStyle: CSSProperties = { background: "var(--panel-2)", border: "1px solid var(--border)", borderRadius: 12, padding: "12px 14px", color: "var(--text)", fontSize: 15, fontWeight: 600, outline: "none", width: "100%", minWidth: 0 };
const labelStyle: CSSProperties = { fontSize: 12, fontWeight: 700, color: "var(--muted)" };

function DueBadge({ expires }: { expires?: string }) {
  if (!expires) return null;
  const c = DUE_COLOURS[dueStage(expires)];
  return (
    <span data-testid="due" data-stage={dueStage(expires)} style={{ flexShrink: 0, fontSize: 11.5, fontWeight: 800, padding: "3px 8px", borderRadius: 8, whiteSpace: "nowrap", color: c, background: `${c}29` }}>
      {dueText(expires)}
    </span>
  );
}

function CodeLine({ code, copied, onCopy }: { code: string; copied: boolean; onCopy: () => void }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
      <span data-testid="code" style={{ flexGrow: 1, minWidth: 0, fontFamily: MONO, fontSize: 15, fontWeight: 700, letterSpacing: ".02em", background: "var(--panel-2)", borderRadius: 9, padding: "7px 10px", overflowWrap: "anywhere", userSelect: "text" }}>{code}</span>
      <button
        type="button"
        aria-label={`Copy ${code}`}
        onClick={(e) => {
          e.stopPropagation();
          onCopy();
        }}
        style={{ flexShrink: 0, height: 34, borderRadius: 9, border: "none", padding: "0 12px", display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 800, background: copied ? "var(--panel-2)" : "var(--accent)", color: copied ? "var(--accent)" : "var(--accent-text)" }}
      >
        {copied ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>
        )}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function Switch({ on }: { on: boolean }) {
  return (
    <span style={{ width: 36, height: 22, borderRadius: 11, flexShrink: 0, position: "relative", background: on ? "var(--accent)" : "var(--panel)", border: `1px solid ${on ? "var(--accent)" : "var(--border)"}` }}>
      <span style={{ position: "absolute", top: 2, left: on ? 16 : 2, width: 16, height: 16, borderRadius: 8, background: on ? "var(--accent-text)" : "var(--muted)", transition: "left .15s" }} />
    </span>
  );
}

const FolderIcon = ({ colour }: { colour: string }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={colour} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);
const Required = () => <span style={{ fontSize: 12, fontWeight: 700, color: "#f7b977" }}>Required</span>;
const gone = (c: Induction) => !!c.expires && daysLeft(c.expires) <= 0;

export default function Inductions() {
  const navigate = useNavigate();
  const [folders, setFolders] = useState<InductionGroup[] | null>(null);
  const [codes, setCodes] = useState<Induction[]>([]);
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [draft, setDraft] = useState<Draft | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const saving = useRef(false);

  async function load() {
    const all = await listInductions();
    setFolders(all.groups);
    setCodes(all.sites);
  }
  useEffect(() => {
    void load();
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  useBackHandler(() => {
    if (confirmDelete) {
      setConfirmDelete(false);
      return true;
    }
    if (draft) {
      setDraft(null);
      return true;
    }
    return false;
  });

  function say(text: string) {
    setToast(text);
    timers.current.push(window.setTimeout(() => setToast((t) => (t === text ? null : t)), 1600));
  }

  async function copy(c: Induction) {
    await copyText(c.code);
    setCopied(c.id);
    say(`Copied ${c.code}`);
    timers.current.push(window.setTimeout(() => setCopied((k) => (k === c.id ? null : k)), 1600));
  }

  if (!folders) return null;
  const q = query.trim().toLowerCase();
  const hit = (c: Induction) => !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);

  const openCode = (c: Induction) =>
    setDraft({ kind: "code", id: c.id, createdAt: c.createdAt, name: c.name, code: c.code, expires: c.expires ?? "", noExpiry: !c.expires, groupId: c.groupId, newFolder: null, tried: false });

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!draft || saving.current) return; // one save per tap, however fast the taps come
    if (draft.kind === "folder") {
      const name = draft.name.trim();
      const error = !name ? "Required" : folders!.some((f) => f.id !== draft.id && f.name.toLowerCase() === name.toLowerCase()) ? "Already used" : "";
      if (error) return setDraft({ ...draft, error });
      const f = folders!.find((x) => x.id === draft.id)!;
      saving.current = true;
      await saveInductionGroup({ id: f.id, name, colour: f.colour, createdAt: f.createdAt });
      say("Saved");
    } else {
      const name = draft.name.trim();
      const code = draft.code.trim();
      const nf = draft.newFolder?.trim() ?? "";
      if (!name || !code || (!draft.noExpiry && !draft.expires) || (draft.newFolder !== null && !nf)) return setDraft({ ...draft, tried: true });
      saving.current = true;
      let groupId = draft.groupId;
      if (draft.newFolder !== null) {
        const found = folders!.find((f) => f.name.toLowerCase() === nf.toLowerCase());
        groupId = found ? found.id : (await saveInductionGroup({ id: crypto.randomUUID(), name: nf })).id;
      }
      await saveInduction({ id: draft.id ?? crypto.randomUUID(), createdAt: draft.createdAt, name, groupId, code, expires: draft.noExpiry ? undefined : draft.expires });
      if (groupId) setCollapsed((c) => new Set([...c].filter((k) => k !== groupId)));
      say(draft.id ? "Saved" : "Added");
    }
    setDraft(null);
    await load();
    saving.current = false;
  }

  async function remove() {
    if (!draft?.id) return;
    if (draft.kind === "folder") await deleteInductionGroup(draft.id);
    else await deleteInduction(draft.id);
    say(draft.kind === "folder" ? "Folder deleted" : "Deleted");
    setConfirmDelete(false);
    setDraft(null);
    await load();
  }

  const card = (c: Induction, inFolder: boolean) => (
    <div
      key={c.id}
      data-testid="ind-code"
      role="button"
      tabIndex={0}
      onClick={() => openCode(c)}
      style={
        inFolder
          ? { padding: "11px 12px 12px 14px", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 8 }
          : { flexShrink: 0, background: "var(--panel)", border: `1px solid ${gone(c) ? "rgba(255,107,107,.45)" : "var(--border)"}`, borderRadius: 14, padding: "12px 12px 12px 14px", display: "flex", flexDirection: "column", gap: 8 }
      }
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
        <span style={{ flexGrow: 1, minWidth: 0, fontSize: inFolder ? 14.5 : 15, fontWeight: inFolder ? 700 : 800, lineHeight: 1.3 }}>{c.name}</span>
        <DueBadge expires={c.expires} />
      </div>
      <CodeLine code={c.code} copied={copied === c.id} onCopy={() => void copy(c)} />
    </div>
  );

  // folders by name, then the codes in no folder
  const sections: ReactNode[] = [];
  for (const f of [...folders].sort((a, b) => a.name.localeCompare(b.name))) {
    const folderHit = !!q && f.name.toLowerCase().includes(q);
    const items = bySoonest(codes.filter((c) => c.groupId === f.id && (folderHit || hit(c))));
    if (q && !items.length) continue;
    const open = !collapsed.has(f.id) || !!q;
    sections.push(
      <div key={f.id} data-testid="ind-folder" style={{ flexShrink: 0, background: "var(--panel)", border: `1px solid ${items.some(gone) ? "rgba(255,107,107,.45)" : "var(--border)"}`, borderRadius: 14, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px" }}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setCollapsed((c) => (c.has(f.id) ? new Set([...c].filter((k) => k !== f.id)) : new Set([...c, f.id])))}
            style={{ display: "flex", alignItems: "center", gap: 9, flexGrow: 1, minWidth: 0, background: "none", border: "none", padding: "2px 0", color: "var(--text)", textAlign: "left" }}
          >
            <FolderIcon colour={f.colour} />
            <b style={{ fontSize: 15, fontWeight: 800, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</b>
            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--muted-2)" }}>{items.length}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--muted-2)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, transform: open ? undefined : "rotate(-90deg)", transition: "transform .15s" }}>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <button type="button" onClick={() => setDraft({ kind: "folder", id: f.id, name: f.name, error: "" })} style={{ background: "none", border: "none", color: "var(--accent)", fontSize: 12.5, fontWeight: 800, padding: "4px 2px" }}>
            Rename
          </button>
        </div>
        {open && items.map((c) => card(c, true))}
      </div>,
    );
  }
  for (const c of bySoonest(codes.filter((c) => !c.groupId && hit(c)))) sections.push(card(c, false));
  const empty = !folders.length && !codes.length;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
      <div style={{ flexShrink: 0, padding: "18px 18px 8px", display: "flex", alignItems: "center", gap: 12 }}>
        <RoundIconButton size={32} ariaLabel="Back" onClick={() => navigate("/settings")}>
          <IconChevronLeft size={20} strokeWidth={2.2} />
        </RoundIconButton>
        <div style={{ fontSize: 20, fontWeight: 800 }}>Site inductions</div>
      </div>
      <div style={{ flexGrow: 1, overflowY: "auto", padding: "0 16px calc(96px + var(--sa-bottom))", display: "flex", flexDirection: "column", gap: 8 }}>
        {empty ? (
          <div style={{ flexShrink: 0, textAlign: "center", color: "var(--muted)", fontSize: 13.5, fontWeight: 600, padding: "48px 12px" }}>No induction codes yet.</div>
        ) : (
          <>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search" style={{ ...inputStyle, flexShrink: 0, fontWeight: 500, fontSize: 14, padding: "11px 14px" }} />
            {sections.length ? sections : <div style={{ flexShrink: 0, textAlign: "center", color: "var(--muted)", fontSize: 13, padding: "32px 0" }}>Nothing matches “{query}”</div>}
          </>
        )}
      </div>
      <button
        type="button"
        onClick={() => setDraft(newCode())}
        style={{ position: "absolute", left: 16, right: 16, bottom: "calc(22px + var(--sa-bottom))", height: 52, borderRadius: 14, border: "none", background: "var(--accent)", color: "var(--accent-text)", fontSize: 15.5, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 6px 18px rgba(0,0,0,.4)" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        Add induction code
      </button>
      {toast && (
        <div role="status" style={{ position: "absolute", left: "50%", bottom: "calc(96px + var(--sa-bottom))", transform: "translateX(-50%)", background: "#e8eef3", color: "#071b2c", borderRadius: 20, padding: "9px 16px", fontSize: 13, fontWeight: 800, whiteSpace: "nowrap", zIndex: 4 }}>
          {toast}
        </div>
      )}

      {draft && <Sheet draft={draft} setDraft={setDraft} folders={folders} onSave={save} onDelete={() => setConfirmDelete(true)} />}
      {confirmDelete && draft && (
        <div style={{ position: "absolute", inset: 0, zIndex: 6 }}>
          <ConfirmDialog title={draft.kind === "folder" ? "Delete this folder?" : "Delete this code?"} message="" onCancel={() => setConfirmDelete(false)} onConfirm={() => void remove()} />
        </div>
      )}
    </div>
  );
}

function Sheet({ draft, setDraft, folders, onSave, onDelete }: { draft: Draft; setDraft: (d: Draft | null) => void; folders: InductionGroup[]; onSave: (e: FormEvent) => void; onDelete: () => void }) {
  const chip = (pressed: boolean): CSSProperties => ({
    border: `1px solid ${pressed ? "var(--accent)" : "var(--border)"}`,
    background: pressed ? "rgba(var(--accent-rgb), .16)" : "var(--panel-2)",
    color: pressed ? "var(--accent)" : "var(--text)",
    borderRadius: 18,
    padding: "7px 12px",
    fontSize: 13,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    gap: 6,
  });
  const title = (text: string, del: string | null) => (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div style={{ fontSize: 16, fontWeight: 800, flexGrow: 1 }}>{text}</div>
      {del && (
        <button type="button" onClick={onDelete} style={{ background: "none", border: "none", color: "#ff6b6b", fontSize: 13, fontWeight: 700 }}>
          {del}
        </button>
      )}
    </div>
  );

  let body: ReactNode;
  if (draft.kind === "folder") {
    body = (
      <>
        {title("Folder", "Delete folder")}
        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={labelStyle}>Name</span>
          <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} style={inputStyle} />
          {draft.error && <span style={{ fontSize: 12, fontWeight: 700, color: "#f7b977" }}>{draft.error}</span>}
        </label>
      </>
    );
  } else {
    const d = draft;
    const set = (patch: Partial<CodeDraft>) => setDraft({ ...d, ...patch });
    const missing = (v: string) => d.tried && !v.trim();
    body = (
      <>
        {title(d.id ? "Edit induction code" : "Add induction code", d.id ? "Delete" : null)}
        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={labelStyle}>Title</span>
          <input value={d.name} onChange={(e) => set({ name: e.target.value })} style={inputStyle} />
          {missing(d.name) && <Required />}
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={labelStyle}>Induction number</span>
          <input value={d.code} onChange={(e) => set({ code: e.target.value })} autoCapitalize="characters" autoCorrect="off" spellCheck={false} style={{ ...inputStyle, fontFamily: MONO }} />
          {missing(d.code) && <Required />}
        </label>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={labelStyle}>Expires</span>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="date" aria-label="Expires" value={d.expires} disabled={d.noExpiry} onChange={(e) => set({ expires: e.target.value })} style={{ ...inputStyle, flexGrow: 1, colorScheme: "dark", opacity: d.noExpiry ? 0.4 : 1 }} />
            <button type="button" role="switch" aria-checked={d.noExpiry} onClick={() => set({ noExpiry: !d.noExpiry })} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", color: "var(--muted)", fontSize: 13, fontWeight: 700, whiteSpace: "nowrap" }}>
              <Switch on={d.noExpiry} />
              None
            </button>
          </div>
          {!d.noExpiry && d.expires ? <span style={{ fontSize: 12, fontWeight: 700, color: DUE_COLOURS[dueStage(d.expires)] }}>{dueText(d.expires)}</span> : !d.noExpiry && d.tried && <Required />}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={labelStyle}>Folder</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button type="button" aria-pressed={!d.groupId && d.newFolder === null} onClick={() => set({ groupId: undefined, newFolder: null })} style={chip(!d.groupId && d.newFolder === null)}>
              None
            </button>
            {[...folders]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((f) => (
                <button key={f.id} type="button" aria-pressed={d.groupId === f.id && d.newFolder === null} onClick={() => set({ groupId: f.id, newFolder: null })} style={chip(d.groupId === f.id && d.newFolder === null)}>
                  <FolderIcon colour={f.colour} />
                  {f.name}
                </button>
              ))}
            {d.newFolder === null && (
              <button type="button" onClick={() => set({ groupId: undefined, newFolder: "" })} style={{ ...chip(false), borderStyle: "dashed", color: "var(--muted)" }}>
                + New folder
              </button>
            )}
          </div>
          {d.newFolder !== null && <input autoFocus aria-label="New folder name" value={d.newFolder} onChange={(e) => set({ newFolder: e.target.value })} style={inputStyle} />}
          {d.newFolder !== null && missing(d.newFolder) && <Required />}
        </div>
      </>
    );
  }

  return (
    <div className="sheet-backdrop" style={{ position: "absolute", inset: 0, background: "rgba(10,11,13,0.6)", display: "flex", alignItems: "flex-end", zIndex: 5 }} onClick={() => setDraft(null)}>
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={onSave}
        noValidate
        className="sheet-panel"
        autoComplete="off"
        style={{ width: "100%", maxHeight: "92%", overflowY: "auto", background: "var(--panel)", borderRadius: "20px 20px 0 0", padding: "22px 20px calc(26px + var(--sa-bottom))", display: "flex", flexDirection: "column", gap: 14 }}
      >
        {body}
        <FormActions onCancel={() => setDraft(null)} />
      </form>
    </div>
  );
}
