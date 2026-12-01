---
id: 20261201-9a17f2
title: Graph
type: evergreen
status: active
date: 2026-12-01
access: shared
tags:
  - reference
---

# Graph: what works today

Æther decorates Obsidian's graph view and adds a 3D view. Some of it needs **Cortex**, Æther's local memory server, which isn't in this release yet. This page says which part is which.

## Works now

| Feature | Where to turn it on | What you see |
|---|---|---|
| **Living graph** | Settings → Æther Loader → Graph → Living graph | Each dot becomes the note's icon (Iconic's icon, else its type's, else its folder's). In crowded patches icons shrink instead of turning back into dots. |
| **Hub glow** | same section, Glow | The best-linked notes (top 5 % by default) glow softly in their own colour. |
| **3D graph** | ribbon orbit icon, or the command *Æther 3D Graph: Open 3D graph* (desktop only) | The same notes, filter and colour groups as the graph view, laid out as a flat disc with depth, Main at the centre. Hover a note for its card; click to open it. It draws only while something moves. |

## Needs Cortex (coming later)

| Feature | What it adds |
|---|---|
| **Spine and organism layout** | Map notes that tie every note to a hub, and fixed places for each hub (`System/Agents/Map/layout.json`). Without it, Layout stays *Free* and the 3D view stays a disc. |
| **Suggested links** | Dashed lines between notes that look related, with the reason on click, and Keep / Dismiss. Nothing is written until you keep one. |
| **Agent activity** | When an assistant reads or files a note through Cortex, the note flickers in that assistant's colour and fades over 90 s. |
| **Person notes for the Library** | One note per director, actor or author, so "what else did she make?" is one hop. The example Library links people who don't have notes yet. |

Turning these settings on without Cortex is harmless: they show nothing until Cortex's files exist.
