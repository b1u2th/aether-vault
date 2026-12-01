<%*
/* Keep what the note already says (2026-11-15): Templater sometimes applies this to a note that a script or agent
   wrote whole, and merges this frontmatter over it, so type became capture and an existing id was replaced. Read the
   note as it is on disk and reuse its values; only missing keys get the defaults below. */
let __fm = {};
try {
  const __cur = await app.vault.read(tp.config.target_file);
  const __m = __cur.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (__m) __fm = tp.obsidian.parseYaml(__m[1]) || {};
} catch (e) { __fm = {}; }
const keep = (k, dflt) => {
  const v = __fm[k];
  if (v == null || v === "") return dflt;
  return v instanceof Date ? v.toISOString().slice(0, 10) : v;   // YAML dates parse as Date objects
};
-%>
---
title: <% keep("title", tp.file.title) %>
date: <% keep("date", tp.date.now("YYYY-MM-DD")) %>
tags:
-
type: <% keep("type", "capture") %> # capture | digest | study | finance | task | signal | journal | evergreen
status: <% keep("status", "inbox") %> # inbox | queued | active | done | archived
access: <% keep("access", "") %> # operator | local | cloud | shared (G-081; empty = the vault's default)
triage: <% keep("triage", "") %> # promote | task | journal | distill | park (set at weekly triage)
id: <% keep("id", tp.date.now("YYYYMMDD") + "-" + Math.random().toString(16).slice(2, 8).padEnd(6, "0")) %>
cssclasses:
  - toolbar
toolbar:
  - label: Capture
    path: System/LandingPages/Capture Landing
    icon: scan
  - label: Main
    path: Main
    icon: home
toolbar-mode: # daily | inbox
---
<%*
/* Æther default note (2026-11-09). Templater applies this to every new, empty note (Settings → Templater →
   File regex templates: daily-note names first, then .* here), so a note made by hand or by Obsidian's
   "new note" carries the house frontmatter and toolbar theme.
   - Key order is the house order; Cortex's tools/frontmatter_normalize.py keeps every note in it.
   - id: unique per note (date + 6 random hex), the stable id Cortex keys recall and links on. Never copy one.
   - Plain YAML, UTF-8, LF; no emoji in keys or paths.
   Notes written whole by agents or scripts are not empty when created, so Templater leaves them alone.
   No tp.file.cursor(): with "auto jump to cursor" off, Templater leaves its marker in the note as text. */
-%>
