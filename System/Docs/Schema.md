---
title: Schema
type: evergreen
status: active
---
# Schema: the one page

The types, statuses and properties Æther's notes use, on one page.

## Where a note goes

| You're writing... | type | Lands in |
|---|---|---|
| a quick thought, anything unsure | `capture` | `Inbox/Capture` |
| something to read or distil | `digest` | `Inbox/Digest` |
| a draft of a lasting idea | `evergreen` | `Inbox/Evergreen`, later `Notes/Reference` or `Notes/Projects` |
| a to-do, a bug, a hand-off | `task` | `Inbox/Tasks` |
| money: a bill, income, a purchase | `finance` | `Inbox/Finance` |
| body: a walk, sleep, a symptom | `health` | `Inbox/Health` |
| a reflection that isn't a day | `journal` | `Inbox/Journal` |
| a pattern you noticed, a metric | `signal` | `Inbox/Signal` |
| learning: a course, a lesson | `study` | `Inbox/Study` |
| a person: a director, an actor, a friend, family | `person` | `Notes/People` (never the Inbox) |
| an organization: an employer, a studio, a band | `organization` | `Notes/Organizations` (never the Inbox) |
| a day | (none) | `Notes/<year>/<MM - Month>/<Weekday, Month Dth year>` |

A bug is a `task` with the tag `bug`. Films, series and books live in `Notes/Library/` (no type). A person note (`type: person`) is named exactly as the Library links the person. Contacts are person notes too: see People and contacts below. Notes an agent writes go to `System/Agents/Intake/` until you approve them.

## Status: where it is in its life

`unread` (just arrived) -> `inbox` -> `queued` -> `active` -> `done` -> `archived`. Done and archived notes leave the Inbox for `System/Archive/`.

## Access: who may read it

`local` (only this machine's models; the default when blank) · `cloud` (cloud models and hosted agents) · `shared` (agents may also write) · `operator` (only you; never indexed). The toolbar's bot icon cycles it.

## Properties, in the order they appear

1. **Always:** `title`, `date`, `tags`, `type`, `status`, `access`
2. **When it's scheduled:** `due` (puts it on the calendar), `calendar`, `start`, `duration`
3. **When it's work:** `owner`, `next`, `review`, `goal`, `priority`, `triage`
4. **Where it came from:** `kind`, `source`, `author`, `model`
5. **Plumbing (leave alone):** `id`, `cssclasses`, `toolbar`, `toolbar-mode`, `banner`

A person's keys (`relation`, `role`, `work`, `birthday` ... `met`, see People and contacts) sit right after `access`; `aliases` and `cover` follow `banner`.

Finance notes add `kind` (bill, subscription, expense, income), `amount`, `recurring`, `category`, `paid`.

## People and contacts

One person, one note (`type: person`, `Notes/People`), whether a public figure, a contact, or both: a friend who wrote a book, a repo, a play or a game gets one note and their works link it. Everything is optional; a value that is a person or an organization is a link.

| Property | What it holds |
|---|---|
| `access` | blank = local only (the default for contacts); `cloud` on public-figure notes |
| `relation` | `self` · `family` · `friend` · `colleague` · `acquaintance` (any value makes the note a contact) |
| `role` | what they make or do: director, actor, writer, author, developer, playwright, game designer, musician... |
| `work` | `"[[Org]]"` links: employer, studio, band (`type: organization` notes) |
| `birthday` | `YYYY-MM-DD`, or `--MM-DD` without the year |
| `phone`, `email`, `socials` | lists; socials are profile URLs or handles |
| `address`, `met` | text; `met` is where or when you met (or a date) |
| `partner` | `"[[Person]]"` (spouse, partner) |
| `parents`, `children`, `siblings`, `friends` | lists of `"[[Person]]"` |
| `family` | other kin (grandparents, cousins, in-laws...) as `"[[Person]]"` |
| `banner`, `cover` | the banner strip and the profile photo (`"[[Name Photo.jpg]]"`, the key films use) |
| `aliases` | other spellings or nicknames |

- **Contacts are yours.** A contact is never written by an agent, never looked up on the web, and never shown to a cloud model (blank access = local). Kin and friend links are yours to write; Cortex (coming later) only *proposes* a missing reciprocal one (you list Sam as a friend, Sam's note doesn't list you) as a dashed suggestion on the graph.
- **Public figures** come from the Library's credits. With Cortex (coming later) their notes, a credited Wikidata photo and a banner of their works' covers can be made for you; it stops the moment you edit the note.
- **Media** live in `Notes/People/Covers`. You choose a contact's photo and banner; if they have Library works, a suggested banner may be left there to adopt.
- **Organizations** (`type: organization`, `Notes/Organizations`): `kind` (studio, employer, band, school...), `aliases`, `cover`.

## Tags

Tags say what a note is *about*, never its type or status (those have their own properties). Lower-case, hyphenated: `gardening`, `travel`, `bug`. A tag earns its place when two or more notes share it.

## Maps of content

A MOC is any note that mostly links to others: the type landing pages (`System/LandingPages/<Type> Landing`), Overview, Main. Agents don't write new MOCs without asking.

## Triage buckets (captures, weekly)

`promote` (to Evergreen) · `task` · `journal` · `distill` (to Digest) · `park`.

