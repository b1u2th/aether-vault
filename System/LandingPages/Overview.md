---
title: Overview
date: 2026-04-16
tags:
- 
type: # capture | digest | study | finance | task | signal | journal | evergreen
status: # inbox | queued | active | done | archived
id: 20260416-f7b0fb
cssclasses:
  - toolbar
toolbar:
  - label: Main
    path: Main
    icon: home
toolbar-mode: inbox # daily | inbox
---
---
> [!INFO]-
> This is a hub page that enumerates per-type landing pages and provides quick access.
```datacorejsx
const { useState, useEffect, useMemo, useRef } = dc;

// ── ICON COMPONENT (same as in content-dashboard.jsx) ────────────────────────
function Icon({ name, size = 16, color }) {
  // Hooks before any early return (Rules of Hooks), as in aether-command-v2.jsx's Icon.
  const renderer = window.renderIcon;
  // Already loaded (the usual case): draw on the first pass instead of mounting empty and re-rendering (G-111).
  const [initialized, setInitialized] = useState(() => !!window.__iconifyLucideLoaded);
  useEffect(() => {
    let mounted = true;
    if (renderer && !initialized) {
      renderer.init().then(() => { if (mounted) setInitialized(true); })
        .catch(() => { if (mounted) setInitialized(true); });
    }
    return () => { mounted = false; };
  }, [renderer, initialized]);

  if (!name || !renderer || !initialized) return null;

  try {
    const svg = renderer(name, { width: size, height: size, color: color || 'currentColor' });
    return (
      <span
        className="dc-icon-wrapper"
        style={{ display: 'inline-flex', alignItems: 'center', lineHeight: 0 }}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    );
  } catch (e) {
    console.warn('Icon render error:', e);
    return null;
  }
}

// ── STATUS CONFIG ─────────────────────────────────────────────────────────
// Defined locally since this file no longer assumes a global from
// content-dashboard.jsx. Adjust labels/colors to taste.
// "inbox" (and any unrecognized status) rides the vault's live day/night
// accent — --interactive-accent is tweened by applyAccent() in
// global-loader/main.js — rather than a hardcoded grey.
const ACCENT_FG = "var(--interactive-accent)";
const ACCENT_BG = "color-mix(in srgb, var(--interactive-accent) 12%, transparent)";

const STATUS_CFG = {
  unread:   { label: "New",      fg: "#25ebe0", bg: "#25ebe015"},
  bug:      { label: "Bug",      fg: "#d9063d", bg: "#d9063d15" },
  inbox:    { label: "Inbox",    fg: ACCENT_FG, bg: ACCENT_BG },
  queued:   { label: "Queued",   fg: "#d97706", bg: "#d9770615" },
  active:   { label: "Active",   fg: "#2563eb", bg: "#2563eb15" },
  done:     { label: "Done",     fg: "#16a34a", bg: "#16a34a15" },
  archived: { label: "Archived", fg: "#9333ea", bg: "#9333ea15" },
};

// Declaration order above doubles as the canonical status ordering used to
// tie-break same-date sorts (see `filtered` in OverviewDashboard). unread/bug
// are sanctioned statuses (blessed 2026-07-19); any still-unrecognized status
// ranks after every known one.
const STATUS_ORDER = Object.keys(STATUS_CFG);
const statusRank = status => {
  const i = STATUS_ORDER.indexOf(status);
  return i === -1 ? STATUS_ORDER.length : i;
};

// ── STYLES ───────────────────────────────────────────────────────────────
const card = {
  background: "var(--background-secondary)",
  border: "1px solid var(--background-modifier-border)",
  borderRadius: 8,
  boxShadow: "var(--shadow-s)",
};

const pill = (color, bg) => ({
  display: "inline-flex", alignItems: "center",
  gap: 4, padding: "2px 8px", borderRadius: 999,
  fontSize: 10, fontWeight: 700,
  color, background: bg,
  // color-mix (not string concat) so this also works when `color` is a CSS
  // var() like ACCENT_FG, not just a literal hex.
  border: `1px solid color-mix(in srgb, ${color} 40%, transparent)`,
});

const tabStyle = (active) => ({
  padding: "5px 9px",
  borderRadius: 6,
  border: active ? "1px solid var(--interactive-accent)" : "1px solid var(--background-modifier-border)",
  background: active ? "var(--interactive-accent)" : "var(--background-primary)",
  color: active ? "var(--text-on-accent)" : "var(--text-normal)",
  fontSize: 11,
  fontWeight: 600,
  cursor: "pointer",
  whiteSpace: "nowrap",
  flex: "0 0 auto",
});

const selectStyle = {
  fontFamily: "var(--font-interface)",
  fontSize: 12,
  fontWeight: 600,
  padding: "5px 10px",
  borderRadius: 6,
  border: "1px solid var(--background-modifier-border)",
  background: "var(--background-primary)",
  color: "var(--text-normal)",
  cursor: "pointer",
};

const sortBtnStyle = (active) => ({
  fontFamily: "var(--font-interface)",
  fontSize: 12,
  fontWeight: 600,
  padding: "5px 10px",
  borderRadius: 6,
  border: active ? "1px solid var(--interactive-accent)" : "1px solid var(--background-modifier-border)",
  background: active ? "color-mix(in srgb, var(--interactive-accent) 12%, transparent)" : "var(--background-primary)",
  color: active ? "var(--interactive-accent)" : "var(--text-normal)",
  cursor: "pointer",
  whiteSpace: "nowrap",
});

// ── HELPERS ───────────────────────────────────────────────────────────────
// Dates are handled as LOCAL calendar days. A bare "YYYY-MM-DD" handed to
// new Date() parses as UTC midnight (the previous evening in US timezones), and
// toISOString() reports the UTC day — together they shifted rows by a day.
const localYmd = dt => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;

const fmtDate = d => {
  if (!d) return "—";
  const ymd = typeof d === "string" ? d.match(/^(\d{4})-(\d{2})-(\d{2})$/) : null;
  const dt = ymd ? new Date(+ymd[1], +ymd[2] - 1, +ymd[3]) : new Date(d);
  try { return dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
  catch { return d; }
};

const parseDate = d => {
  if (!d) return null;
  let clean = typeof d === "string" ? d.split('#')[0].trim() : d;
  const ts = clean?.ts || clean?.value || clean;
  if (typeof ts === "string" && /^\d{4}-\d{2}-\d{2}/.test(ts)) return ts.slice(0, 10);
  if (ts && !isNaN(new Date(ts).getTime())) {
    return localYmd(new Date(ts));
  }
  return null;
};

// Some frontmatter fields come back as plain scalars, others as Field-wrapper
// objects ({ key, value, raw }) depending on how Datacore indexed them.
// Always unwrap defensively rather than assuming either shape.
const unwrap = v => (v && typeof v === "object" && "value" in v) ? v.value : v;

// ── NOTE‑FETCHING HOOK ──────────────────────────────────────────────────────
function useInboxNotes() {
  // Grab all pages under ~/Inbox/. Datacore's query language uses path(),
  // not Dataview's `from "..."` — and there's no in-string SORT keyword,
  // sorting happens on the returned DataArray instead.
  const raw = dc.useQuery('@page and path("Inbox")');

  return useMemo(() => {
    if (!raw?.length) return [];
    return raw
      .map(n => {
        const fm = n.$frontmatter || {};
        // `type` is the layer classifier (capture, digest, evergreen, ...).
        // Lowercased defensively so tab matching is case-insensitive even
        // though the field is documented as already-lowercase.
        const type = String(unwrap(fm.type) ?? "").toLowerCase() || "misc";
        const status = unwrap(fm.status) ?? "inbox";
        const date = parseDate(unwrap(fm.date)) ?? "";
        const datePosted = parseDate(unwrap(fm["date-posted"])) ?? "";
        const platformRaw = unwrap(fm.platform);
        return {
          path: n.$path,
          title: String(unwrap(fm.title) ?? n.$name),
          status,
          platforms: (Array.isArray(platformRaw) ? platformRaw : []).map(p => String(p).toLowerCase()),
          type,
          date,
          datePosted,
          sortKey: datePosted || date || "",
          // Native file mtime (Luxon DateTime, not a frontmatter field) —
          // used to break same-date ties with real chronological precision
          // and to show "last touched" in the row meta line.
          mtime: n.$mtime ?? null,
          link: unwrap(fm.link) ?? null,
        };
      })
      // newest first
      .sort((a, b) => (b.sortKey || "").localeCompare(a.sortKey || ""));
  }, [raw]);
}

// ── TAB COMPONENTS (one per layer) ───────────────────────────────────────
const layers = [
  { id: "all",       label: "All" },
  { id: "capture",   label: "Capture" },
  { id: "digest",    label: "Digest" },
  { id: "evergreen", label: "References" },
  { id: "finance",   label: "Finance" },
  { id: "health",    label: "Health" },
  { id: "journal",   label: "Journal" },
  { id: "signal",    label: "Signal" },
  { id: "study",     label: "Study" },
  { id: "task",      label: "Task" },
  { id: "misc",      label: "Misc" },
];

// Lists notes for whichever layer the parent has already filtered down to.
// `showType` is set for the "All" tab, where types are mixed together and a
// per-row badge is needed to tell them apart.
function LayerTab({ notes, showType }) {
  return (
    <div style={{ ...card, padding: "12px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
      {notes.length === 0 ? (
        <div style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>No notes in this layer</div>
      ) : (
        notes.map((n) => (
          <div key={n.path} style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Icon name="file-text" size={16} color="var(--text-muted)" />

            <div style={{ flex: 1, minWidth: 0 }}>
              <a
                href={`/${n.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  const newTab = e.metaKey || e.ctrlKey;
                  app.workspace.openLinkText(n.path, "", newTab);
                }}
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--text-normal)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  display: "block",
                }}
              >
                {n.title}
              </a>
              <div style={{ fontSize: 10, color: "var(--text-muted)" }}>
                {fmtDate(n.datePosted || n.date)}
                {showType ? ` · ${layers.find(l => l.id === n.type)?.label ?? n.type}` : ""}
                {n.mtime ? ` · ${n.mtime.toRelative()}` : ""}
              </div>
            </div>

            <span style={pill((STATUS_CFG[n.status]?.fg ?? ACCENT_FG), (STATUS_CFG[n.status]?.bg ?? ACCENT_BG))}>
              {STATUS_CFG[n.status]?.label ?? n.status}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

// ── LANDINGS (Overview is the catch-all: every landing and library page is one tap away) ──
// Inbox types show their open count; library pages show what they hold. Add a page here, not on Main.
const LANDINGS = [
  { group: "Inbox", items: [
    { label: "Tasks",     path: "System/LandingPages/Task Landing",      icon: "list-checks", type: "task" },
    { label: "Capture",   path: "System/LandingPages/Capture Landing",   icon: "inbox",       type: "capture" },
    { label: "Digest",    path: "System/LandingPages/Digest Landing",    icon: "newspaper",   type: "digest" },
    { label: "References",path: "System/LandingPages/Evergreen Landing", icon: "sprout",      type: "evergreen" },
    { label: "Finance",   path: "System/LandingPages/Finance Landing",   icon: "wallet",      type: "finance" },
    { label: "Health",    path: "System/LandingPages/Health Landing",    icon: "heart-pulse", type: "health" },
    { label: "Journal",   path: "System/LandingPages/Journal Landing",   icon: "notebook-pen",type: "journal" },
    { label: "Signal",    path: "System/LandingPages/Signal Landing",    icon: "radio",       type: "signal" },
    { label: "Study",     path: "System/LandingPages/Study Landing",     icon: "graduation-cap", type: "study" },
    { label: "Agent intake", path: "System/LandingPages/Agent Intake Landing", icon: "bot" },
  ]},
  { group: "Library", items: [
    { label: "Watchlist", path: "System/LandingPages/Watchlist Landing", icon: "clapperboard", tags: ["film", "series"] },
    { label: "Books",     path: "System/LandingPages/Books Landing",     icon: "book-open",    tags: ["book"] },
  ]},
];

function Landings({ notes }) {
  const library = dc.useQuery('@page and path("Notes/Library")');
  const count = it => {
    if (it.type) return notes.filter(n => n.type === it.type && n.status !== "done" && n.status !== "archived").length;
    if (it.tags) return (library || []).filter(p => {
      const t = unwrap(p.$frontmatter?.tags);
      const arr = (Array.isArray(t) ? t : [t]).map(x => String(unwrap(x) ?? "").toLowerCase());
      return it.tags.some(tag => arr.includes(tag));
    }).length;
    return null;
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "4px 0 18px" }}>
      {LANDINGS.map(g => (
        <div key={g.group}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 6 }}>{g.group}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(132px, 1fr))", gap: 8 }}>
            {g.items.map(it => {
              const n = count(it);
              return (
                <a key={it.path} href={`/${it.path}`}
                  onClick={e => { e.preventDefault(); app.workspace.openLinkText(it.path, "", e.metaKey || e.ctrlKey); }}
                  style={{ ...card, display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", textDecoration: "none", color: "var(--text-normal)", fontSize: 12, fontWeight: 600, minWidth: 0 }}>
                  <Icon name={it.icon} size={15} color="var(--interactive-accent)" />
                  <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.label}</span>
                  {n != null ? <span style={{ fontFamily: "var(--font-monospace)", fontSize: 11, color: "var(--text-muted)" }}>{n}</span> : null}
                </a>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── MAIN COMPONENT ───────────────────────────────────────────────────────
const LAST_TAB_KEY = "datacore-overview-last-tab";
const LAST_SORT_KEY_KEY = "datacore-overview-last-sort-key";
const LAST_SORT_DIR_KEY = "datacore-overview-last-sort-dir";
const LAST_STATUS_FILTER_KEY = "datacore-overview-last-status-filter";

function OverviewDashboard() {
  const [tab, setTab] = useState(() => localStorage.getItem(LAST_TAB_KEY) || "capture");

  useEffect(() => {
    localStorage.setItem(LAST_TAB_KEY, tab);
  }, [tab]);

  const notes = useInboxNotes();

  const [statusFilter, setStatusFilter] = useState(() => localStorage.getItem(LAST_STATUS_FILTER_KEY) || "all");
  const [sortKey, setSortKey] = useState(() => localStorage.getItem(LAST_SORT_KEY_KEY) || "date");
  const [sortDir, setSortDir] = useState(() => {
    const stored = Number(localStorage.getItem(LAST_SORT_DIR_KEY));
    return stored === 1 || stored === -1 ? stored : -1;
  });

  useEffect(() => {
    localStorage.setItem(LAST_SORT_KEY_KEY, sortKey);
    localStorage.setItem(LAST_SORT_DIR_KEY, String(sortDir));
  }, [sortKey, sortDir]);

  useEffect(() => {
    localStorage.setItem(LAST_STATUS_FILTER_KEY, statusFilter);
  }, [statusFilter]);

  const toggleSort = key => {
    if (sortKey === key) setSortDir(d => -d);
    else { setSortKey(key); setSortDir(-1); }
  };

  // Only fade an edge of the tab scroller when that side actually has more
  // content to scroll to — a static always-on fade made the leftmost tab
  // look clipped even when every tab already fit in view.
  const tabScrollRef = useRef(null);
  const [tabEdges, setTabEdges] = useState({ left: false, right: false });

  const updateTabEdges = () => {
    const el = tabScrollRef.current;
    if (!el) return;
    setTabEdges({
      left: el.scrollLeft > 1,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
    });
  };

  useEffect(() => {
    updateTabEdges();
    window.addEventListener("resize", updateTabEdges);
    return () => window.removeEventListener("resize", updateTabEdges);
  }, []);

  const tabMask = !tabEdges.left && !tabEdges.right
    ? "none"
    : `linear-gradient(to right, ${tabEdges.left ? "transparent 0, black 16px" : "black 0"}, ${tabEdges.right ? "black calc(100% - 16px), transparent 100%" : "black 100%"})`;

  // Filtered/sorted once here so the stat cell and LayerTab agree on what
  // "the current tab's units" means — count and order reflect the selected
  // layer, status filter, and sort choice, not the whole unfiltered Inbox.
  const filtered = useMemo(() => {
    let out = notes.filter(n =>
      tab === "all" ||
      n.type === tab   // untyped notes already map to "misc"; Inbox/Misc retired 2026-10-02
    );
    if (statusFilter !== "all") out = out.filter(n => n.status === statusFilter);
    out = [...out].sort((a, b) => {
      const va = sortKey === "title" ? a.title.toLowerCase() : a.sortKey;
      const vb = sortKey === "title" ? b.title.toLowerCase() : b.sortKey;
      if (va < vb) return -sortDir;
      if (va > vb) return sortDir;
      if (sortKey === "date") {
        // Same-date ties: break by real file mtime (millisecond precision)
        // first, so same-day items land in actual chronological order
        // instead of the previous arbitrary/query-order fallback. Fixed
        // direction (independent of sortDir) so flipping date asc/desc
        // doesn't also flip recency order within a tied day.
        if (a.mtime && b.mtime) {
          const mtimeDiff = b.mtime.toMillis() - a.mtime.toMillis();
          if (mtimeDiff !== 0) return mtimeDiff;
        }
        // Final fallback (mtime ties are effectively impossible at
        // millisecond precision): STATUS_ORDER declaration order, i.e.
        // new → bug → inbox → queued → active → done → archived.
        return statusRank(a.status) - statusRank(b.status);
      }
      return 0;
    });
    return out;
  }, [notes, tab, statusFilter, sortKey, sortDir]);

  return (
    <div style={{ fontFamily: "var(--font-interface)", padding: "0 0 40px 0" }}>
      <style>{`
        .oc-tab-scroll { scrollbar-width: thin; }
        .oc-tab-scroll::-webkit-scrollbar { height: 4px; }
        .oc-tab-scroll::-webkit-scrollbar-thumb { background: var(--background-modifier-border); border-radius: 999px; }
        .oc-tab-scroll::-webkit-scrollbar-track { background: transparent; }
      `}</style>

      <Landings notes={notes} />

      {/* Tab bar — horizontally scrollable so narrow (mobile) viewports get a
          single scrolling strip instead of the buttons wrapping into a
          multi-row sheet. The edge fade (tabMask) only appears on whichever
          side still has more tabs to scroll to. */}
      <div
        ref={tabScrollRef}
        onScroll={updateTabEdges}
        className="oc-tab-scroll"
        style={{
          display: "flex", gap: 3, flexWrap: "nowrap", overflowX: "auto", paddingBottom: 6,
          maskImage: tabMask, WebkitMaskImage: tabMask,
        }}
      >
        {layers.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={tabStyle(tab === t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Unit count + sort/status controls share one row — count on the
          left, styled like the sort/status pills instead of a separate
          card-boxed cell; no repeated layer-name label since the tab bar
          already shows which layer is selected. */}
      <div style={{ display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", margin: "10px 0 20px 0" }}>
        <span style={sortBtnStyle(false)}>
          {filtered.length} unit{filtered.length !== 1 ? "s" : ""}
        </span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => toggleSort("date")} style={sortBtnStyle(sortKey === "date")}>
            Date{sortKey === "date" ? (sortDir === -1 ? " ↓" : " ↑") : ""}
          </button>
          <button onClick={() => toggleSort("title")} style={sortBtnStyle(sortKey === "title")}>
            Title{sortKey === "title" ? (sortDir === -1 ? " ↓" : " ↑") : ""}
          </button>
          <select style={selectStyle} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            {Object.keys(STATUS_CFG).map(s => <option key={s} value={s}>{STATUS_CFG[s].label}</option>)}
          </select>
        </div>
      </div>

      {/* Render only the selected layer */}
      <LayerTab notes={filtered} showType={tab === "all"} />
    </div>
  );
}

return <OverviewDashboard />;
```