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

## 4. The tutorial

Main shows **Getting started · 0/11**. Click it. Eleven short steps show what Æther adds, each with a quick demo
on your own vault and then your turn:

capture · money · the globe · today's note · the calendar · types · privacy · the graph · the 3D graph · a new
tab · settings

Steps that ask you to do something tick themselves when you do it. **Esc** skips a step and *Stop tutorial* ends it;
progress is kept. Restart any time from the command palette (*Tutorial: start*) or Settings → Æther Loader →
Startup and new tab. At the end it offers to remove the few demo notes it made.

The questions about map data and a VPN, if you're on one, are asked during the Globe step, not before.

The same ground in writing: `Notes/Start Here`.

## 5. Make it yours

- This vault starts clean: the home screen, calendar and landing pages fill up as you capture. To see a full year first, open the **Sandbox** (a separate download on the Releases page) as its own vault; nothing in it touches this one.
- `Notes/Start Here` can go once you've read it.
- The schema (types, statuses, properties) is in `System/Docs/Schema`.

## Updates

Æther checks GitHub once a day for a newer release and offers it in a notice (*Update*, *What's new*, *Later*).
Updating replaces only Æther's own plugin files and CSS snippets, each backed up first (`<file>.bak-<version>`);
it never touches your notes, templates or settings. Reload when it says so.

Settings → Æther Loader → Advanced shows your version and has *Check now* and a switch to turn the daily check off.
The only request is to `api.github.com` and the release's download links.

## Syncing between devices

Æther is a normal Obsidian vault, so any sync works. Pick one:

- **Obsidian Sync** (paid, simplest): Settings → Sync.
- **Syncthing** (free, device to device): share the vault folder. Keep each device's own view state out of sync by
  adding these to the vault's `.stignore`, or a phone can undo your desktop's graph and plugin choices:

  ```
  .obsidian/workspace*.json
  .obsidian/graph.json
  .obsidian/community-plugins.json
  ```
- **git** (free, versioned): the repository's `.gitignore` already leaves out per-device files.

Whichever you use, let one device finish an update (above) before opening the vault on another.

## Not in this release

**Cortex**, the local memory layer: assistants reading the vault with citations, vault import, suggested links, and re-laying the helix as the vault grows. The helix ships laid out for the example vault; notes you add settle in near the notes they link to until Cortex can place them. `Notes/Start Here/05` and `06` describe Cortex and are marked "needs Cortex (coming later)".

## Troubleshooting

- **A new note came out empty or with the wrong properties:** Templater fills every new note from `System/Templates`. Settings → Templater shows the rules.
- **Something looks off after an update to Obsidian:** Settings → Community plugins → turn Æther Loader off and on, or reload.
- **Console messages** start with `[ÆL]` (the Loader) and `[Æ3D]` (the 3D graph): View → Toggle Developer Tools.
