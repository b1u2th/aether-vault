---
date:
tags:
 - daily-notes
id: <% tp.date.now("YYYYMMDD") %>-<% Math.random().toString(16).slice(2, 8).padEnd(6, "0") %>
cssclasses:
  - toolbar
toolbar:
  - label: Main
    path: Main
    icon: home
toolbar-mode: daily
---
<%*
// ─── Templater: auto-name + folder creation ───────────────
// Derives the target date from the file currently being processed,
// NOT from new Date(). This makes the template safe when fired by
// Templater's auto-trigger on any stub — Today, Prev, or Next.

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
const MONTH_PAD = [
  "01","02","03","04","05","06",
  "07","08","09","10","11","12"
];
const WEEKDAYS = [
  "Sunday","Monday","Tuesday","Wednesday",
  "Thursday","Friday","Saturday"
];

function ordinal(n) {
  const s = ["th","st","nd","rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0]);
}

function formatName(d) {
  return `${WEEKDAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${ordinal(d.getDate())} ${d.getFullYear()}`;
}

// ── Derive date from current file title if it parses, else today ──
// This handles stubs created by Prev/Next (already correctly named)
// as well as brand-new stubs with generic names like "Untitled".
const currentTitle = tp.file.title;
const parsedMatch  = currentTitle.match(/,\s+(\w+)\s+(\d+)(?:st|nd|rd|th)\s+(\d{4})$/);
let   targetDate;

if (parsedMatch) {
  // File is already named as a daily note — use its date exactly.
  // This path is taken when Templater fires on a Prev/Next stub that
  // openLinkText created with the correct name already in place.
  const month = MONTHS.indexOf(parsedMatch[1]);
  targetDate  = new Date(Number(parsedMatch[3]), month, Number(parsedMatch[2]), 12, 0, 0);
} else {
  // Generic stub name (e.g. "Untitled") — fall back to today.
  targetDate = new Date();
  targetDate.setHours(12, 0, 0, 0);
}

const name = formatName(targetDate);
const pad  = MONTH_PAD[targetDate.getMonth()];
const mon  = MONTHS[targetDate.getMonth()];
const year = targetDate.getFullYear();

// Ensure folder hierarchy exists: Notes/2026/02 - February/
const folderPath = `Notes/${year}/${pad} - ${mon}`;
await app.vault.createFolder(folderPath).catch(() => {});

const destPath   = `${folderPath}/${name}.md`;
const thisFile   = app.vault.getAbstractFileByPath(tp.file.find_tfile(currentTitle)?.path ?? "");
const alreadyThere = thisFile?.path === destPath;

if (alreadyThere) {
  // File is already at the correct path (Today button flow).
  // Nothing to move — Templater will continue processing tp.* below.
} else {
  // Move and rename into the correct folder.
  await tp.file.move(`${folderPath}/${name}`);
}
_%>
```ae-tarot
```
```ae-checkin
```

## Morning

## Plan
```ae-day
```

## Log
```ae-log
```

## Done
```ae-done
```

## Notes and ideas

## Digest

## Good fortunes

## Reflection
