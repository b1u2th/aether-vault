# Quick start

From download to a working vault in about five minutes.

## 1. Download

- **ZIP:** Code → Download ZIP, then unpack it.
- **git:** `git clone <this repository's URL> Aether`

Put the folder anywhere that is *not* inside another Obsidian vault. Rename it if you like; the folder name becomes the vault's name.

## 2. Open it in Obsidian

You need Obsidian 1.9 or later.

1. Open Obsidian. If a vault is already open: the vault switcher (bottom left) → *Manage vaults*.
2. *Open folder as vault* → pick the folder.

## 3. Trust the plugins

Obsidian asks whether to trust the vault's author. Choose **Trust author and enable plugins**.

The vault ships six plugins, already set up:

| Plugin | Why |
|---|---|
| Æther Loader | home screen, capture, calendar, toolbars, settings |
| Æther 3D Graph | the 3D graph view (desktop only) |
| Dataview, Datacore | lists and tables on the landing pages |
| Templater | fills in a new note from its type's template |
| Iconic | icons in the file list, by type and folder |

If you chose *Browse vault in restricted mode* by mistake: Settings → Community plugins → *Turn on community plugins*.

**What you should see:** a short start-up animation, then **Main**: a greeting, a capture box, and tiles for Today, Calendar, Tasks, Goals, Money and Overview. If Main shows only a few lines of properties instead, the Loader isn't running: check that community plugins are on, then reload (Ctrl/Cmd+R).

## 4. First steps

1. Open `Notes/Start Here/00 Start here`. Six short notes walk through capture, today's note, landing pages and the calendar.
2. Type something into Main's capture box and press Enter. It lands in `Inbox/Capture`.
3. Optional: Settings → Æther Loader. Set your name, your region and currency, and a location if you want weather and the map on Main. Pick a theme preset and accents.
4. Optional: the graph. Settings → Æther Loader → Graph → *Living graph* turns dots into icons. See `System/Docs/Graph` for what works now and what needs Cortex.

## 5. Make it yours

- The example year (`Inbox/`, `Notes/<year>/`, `Notes/Library/`, `System/Agents/Goals.md`) is made up. Delete what you don't want; nothing in the machinery depends on it. Keep the empty `Inbox/<Type>` folders.
- `Notes/Start Here` can go once you've read it.
- The schema (types, statuses, properties) is in `System/Docs/Schema`.

## Not in this release

**Cortex**, the local memory layer: assistants reading the vault with citations, vault import, suggested links and the organism layout. The tutorial's steps 5 and 6 describe it and are marked "needs Cortex (coming later)".

## Troubleshooting

- **A new note came out empty or with the wrong properties:** Templater fills every new note from `System/Templates`. Settings → Templater shows the rules.
- **Something looks off after an update to Obsidian:** Settings → Community plugins → turn Æther Loader off and on, or reload.
- **Console messages** start with `[ÆL]` (the Loader) and `[Æ3D]` (the 3D graph): View → Toggle Developer Tools.
