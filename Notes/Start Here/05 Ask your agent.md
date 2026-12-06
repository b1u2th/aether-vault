---
id: 20261205-7de5b6
title: Ask your agent
type: evergreen
status: active
date: 2026-12-05
access: shared
tags:
  - tutorial
cssclasses:
  - toolbar
toolbar:
  - label: Start here
    path: Notes/Start Here/00 Start here
    icon: flag
  - label: Main
    path: Main
    icon: home
---
# Ask your agent

Æther doesn't come with an AI, and doesn't need one. If you use an assistant that can read files (Claude Code, Codex and the like), point it at this vault's folder: every note is plain Markdown, so it can read and search them as they are.

**Who may read a note** is up to you, in its `access` property:

| access | meant for |
|---|---|
| blank or `local` | only models on your own machine |
| `cloud` | also cloud models |
| `shared` | anyone you share with |
| `operator` | nobody but you |

A blank `access` counts as `local`, so a new note stays private until you say otherwise. Today it's a label you set and assistants are asked to respect; **Cortex**, Æther's memory layer (coming later), will enforce it and answer from your notes with citations.

**Do:** open this note's properties and look at its `access`: it's `shared`, which makes the tutorial notes safe to test with. Try setting it to `local` and back.

Next: [[06 Bring your old vault]]
