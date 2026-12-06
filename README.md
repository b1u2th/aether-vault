# Æther

Æther is an Obsidian vault with a custom plugin on top and a few community plugins underneath. It gives a plain Markdown vault a home screen, a calendar, typed notes with their own landing pages, and a theme, without locking anything into a format of its own. Every note stays an ordinary Markdown file with YAML properties.

This repository *is* the vault: a clean one, ready for your own notes. Download it, open the folder in Obsidian, and it works. To look around a full one first, download the Sandbox (below).

## What's in it

| Part | What it does |
|---|---|
| **Æther Loader** (`.obsidian/plugins/global-loader`) | The home screen (Main), a capture box that files notes by type, the calendar (month, week, day, year), per-note toolbars, the property editor, the living graph, settings for language, region and accessibility. Desktop and mobile. |
| **Æther 3D Graph** (`.obsidian/plugins/aether-graph-3d`) | A 3D view of the vault that uses the graph view's own filter and colour groups. Draws only when something changes. Desktop only. |
| **Glass** (`.obsidian/themes/Glass`) | The theme, light and dark, with presets. |
| **Snippets** (`.obsidian/snippets`) | Toolbar and layout styles the Loader relies on. |
| **Templates, landing pages, Bases** (`System/`) | One template and one landing page per note type; Bases for tasks, finance, the Library and more. |
| **Docs** (`System/Docs`) | The schema (types, statuses, properties) and what the graph features need. |
| **Tutorial** | A guided tour on first open (a dozen short steps, about three minutes), then six short notes in `Notes/Start Here` to read and try at your own pace (about ten minutes). |
| **Sandbox** (separate download) | The same vault filled with a made-up year of notes: captures, tasks, bills, journal entries, daily notes, a Library of invented films, series and books. Download *Aether-Sandbox* from the [Releases](https://github.com/b1u2th/aether-vault/releases) page to see everything working before you start your own, like Obsidian's own sandbox vault. Everything in it is fictional. |

Community plugins bundled as released by their authors, under their own licences: Dataview, Templater, Datacore, Iconic.

## Install

Requirements: Obsidian 1.9 or later (the Bases core plugin), desktop or mobile.

1. Download this repository (Code → Download ZIP, or `git clone`) and unpack it somewhere outside any existing vault.
2. In Obsidian: *Open another vault → Open folder as vault*, and pick the folder.
3. When Obsidian asks, choose **Trust author and enable plugins**. The vault depends on its plugins; without them you see plain notes.
4. Open **Main**, then `Notes/Start Here/00 Start here`.

Step-by-step, with what you should see at each point: [QUICKSTART.md](QUICKSTART.md).

## What it does not do

The full list of what leaves your device, and when, is in [PRIVACY.md](PRIVACY.md).

- No account, no server, no telemetry.
- Network use is limited to fetching public data for features you use: map tiles and weather once you set a location (map fetching asks first), and a daily exchange rate only while a note uses a second currency (it sends only your primary currency; *Convert other currencies* turns it off). Library notes link out to Open Library, IMDb and the like; nothing is fetched until you click. An update check asks this repository's GitHub releases for a newer version about once a day; it sends nothing about you, and *Settings → Æther Loader → Advanced → Check for updates daily* turns it off.
- The memory layer (**Cortex**: a local index that assistants query, suggested links, vault import) is a separate project and is not in this release. The parts of the vault that use it say "needs Cortex (coming later)" and stay quiet without it.

## Layout

```
Main.md, Calendar.md      home screen and calendar (rendered by the Loader)
Inbox/<Type>/             new notes, filed by their `type`
Notes/<year>/<MM - Month> daily notes
Notes/Library/            films, series, books
Notes/Start Here/         the tutorial
System/                   templates, landing pages, Bases, scripts, assets, docs
.obsidian/                plugins, theme, snippets, shipped settings
```

## The Æther suite

This vault is the centre of a small set of tools that share its look. The others live in separate repositories and are coming soon:

- **Æther VPN**: a desktop OpenVPN client in the same glass style.
- **Æther Keep**: a password and API-key manager in the same glass style.
- **b1u2th Activity**: a synced watch-together Discord Activity with a channel guide.

## Licence

- **Code** (the Æther Loader and Æther 3D Graph plugins, the Glass theme, the CSS snippets, `System/Scripts`): [PolyForm Noncommercial 1.0.0](LICENSE). Free to use, change and share for personal and noncommercial purposes; selling it, or using it commercially, needs permission. It's source-available, not open source by the OSI definition.
- **Content** (notes, docs, templates, landing pages, Bases, the tutorial, example notes and their images): CC BY-NC 4.0, see [LICENSE-CONTENT](LICENSE-CONTENT).
- Bundled community plugins, libraries and map data keep their own licences; both files list them.
