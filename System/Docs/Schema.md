---
id: 20261201-5c4e3a
title: Schema
type: evergreen
status: active
date: 2026-12-01
access: shared
tags:
  - reference
---

# Schema: the one page

How the vault is organised. The templates and the note-creation buttons follow it; you can bend any of it.

## Where a note goes

| You're writing... | type | Lands in |
|---|---|---|
| a quick thought, anything unsure | `capture` | `Inbox/Capture` |
| something to read or distil | `digest` | `Inbox/Digest` |
| a draft of a lasting idea | `evergreen` | `Inbox/Evergreen` |
| a to-do, a bug, a hand-off | `task` | `Inbox/Tasks` |
| money: a bill, income, a purchase | `finance` | `Inbox/Finance` |
| body: a walk, sleep, a symptom | `health` | `Inbox/Health` |
| a reflection that isn't a day | `journal` | `Inbox/Journal` |
| a pattern you noticed, a metric | `signal` | `Inbox/Signal` |
| learning: a course, a lesson | `study` | `Inbox/Study` |
| a person | `person` | `Notes/People` |
| an organization: an employer, a studio, a band | `organization` | `Notes/Organizations` |
| a day | (none) | `Notes/<year>/<MM - Month>/<Weekday, Month Dth year>` |

A bug is a `task` with the tag `bug`. Films, series and books live in `Notes/Library/` and need no type.

Filing is by `type`: every type has its own folder, `Inbox/<Type>`. `task` is the one that pluralises, `Inbox/Tasks`. A note with no type still works; it just doesn't show on a landing page.

## Status: where it is in its life

`unread` (just arrived) -> `inbox` -> `queued` -> `active` -> `done` -> `archived`.

## Access: who may read it

Æther marks every note with who may read it, for when you connect an assistant later. Nothing in the vault enforces it on its own; a memory server that reads the vault does.

`local` (only models on this machine; the default when blank) · `cloud` (cloud models too) · `shared` (agents may also write) · `operator` (only you; never indexed). The toolbar's bot icon cycles it.

## Properties, in the order they appear

1. **Always:** `title`, `date`, `tags`, `type`, `status`, `access`
2. **When it's scheduled:** `due` (puts it on the calendar), `calendar`, `start`, `duration`
3. **When it's work:** `owner`, `next`, `review`, `goal`, `priority`, `triage`
4. **Where it came from:** `kind`, `source`, `author`, `model`
5. **Plumbing (leave alone):** `id`, `cssclasses`, `toolbar`, `toolbar-mode`, `banner`

Finance notes add `kind` (bill, subscription, expense, income), `amount`, `recurring`, `category`, `paid`.

People (`type: person`) may carry `relation`, `role`, `work`, `birthday`, `phone`, `email`, `socials`, `address`, `met`, `partner`, `parents`, `children`, `siblings`, `friends`, `family`, `cover`, `aliases`. All optional; a value that is a person or an organization is a link. Contacts stay `local` unless you say otherwise.

## Tags

Tags say what a note is *about*, never its type or status (those have their own properties). Lower-case and hyphenated. A tag earns its place when two or more notes share it.

## Maps of content

A map of content is any note that mostly links to others: the landing pages (`System/LandingPages/<Type> Landing`), Overview and Main.

## Weekly sort of captures

Each capture gets one of five fates: `promote` (to Evergreen) · `task` · `journal` · `distill` (to Digest) · `park`.
