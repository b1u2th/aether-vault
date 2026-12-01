---
id: 20261201-fd2afe
title: Bring your old vault
type: evergreen
status: active
date: 2026-12-01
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
# Bring your old vault

> [!note] Needs Cortex (coming later)
> Import runs through **Cortex**, which isn't part of this release yet. Until then you can copy notes in by hand: Æther reads any Markdown, and a note without Æther's properties still opens, links and searches normally.

Any vault, any folders, any properties, most languages. Your old vault is never changed: notes are copied, never moved.

Once Cortex is installed, the drop zone on an empty tab needs one setting: *Settings → Æther Loader → Import a vault → Import command*, the path to Cortex's import command. Blank (the default) hides the drop zone.

This is how it will work:

1. **Plan.** Drag the old vault's folder onto an empty tab (desktop), or run `cortex import "<old vault>" --into "<this vault>"`. Nothing is copied yet. You get a plan note in `System/Imports`: one line per note, with where it would go and as what type.
2. **Tick.** Read the plan and untick anything you'd rather leave behind. Daily notes are filed as daily notes; archive rows and pasted AI chats start unticked.
3. **Map, if needed.** If the old vault has its own system (a `category` property, a `Recipes` folder, another language), say so in the import map beside the plan, or ask your agent to write it.
4. **Apply.** Drag the ticked plan onto an empty tab, or run `cortex import --apply "<plan>"`.
5. **Undo.** Changed your mind? Drag the undo note it leaves in `System/Imports`. Everything it copied goes, and nothing else does.

Nothing that's already here is overwritten. A note with the same name lands beside the existing one.

That's the tour. Delete `Notes/Start Here` whenever you like.
