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

Æther doesn't come with an AI. Bring your own: Claude Code, Codex, Hermes, or anything that speaks MCP. They all reach the vault the same way, through **Cortex**, a local memory server that indexes your notes and answers with citations.

Setting it up is one command. It writes the config for the harness you pick and shows you the file before it touches anything. Your API key stays in your own environment, never in the vault. See the quick-start's `harness_setup.py`.

**What the agent can see** depends on each note's `access` property:

| access | who can read it |
|---|---|
| blank or `local` | only models on your own machine |
| `cloud` | also cloud models (the default ceiling) |
| `shared` | anyone you share with |
| `operator` | nobody but you; never indexed |

A blank `access` counts as `local`, so a new note stays private until you say otherwise. These tutorial notes are `shared`, which makes them safe to test with.

**Do:** once your harness is connected, ask it: *"What does my vault say about the calendar?"* It should answer from [[04 The calendar]] and cite it.

Next: [[06 Bring your old vault]]
