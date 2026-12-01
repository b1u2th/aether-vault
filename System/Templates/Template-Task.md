---
title: {{TITLE}}
date: {{DATE}}
tags:
- 
type: # capture | digest | study | finance | task | signal | journal | evergreen
status: inbox # inbox | queued | active | blocked | done | archived
access: # operator | local | cloud | shared (G-081; empty = the vault's default)
due: # YYYY-MM-DD deadline (optional; places it on the calendar)
calendar: # YYYY-MM-DD: the day it sits on the calendar (deliberate placement)
start: # HH:MM, optional time block (needs calendar or due)
duration: # minutes, optional (default 60 when start is set)
owner: # operator | b1u2th | claude
next: # one line, verb first
review: # YYYY-MM-DD, when to look at this again
goal: # G-NNN in the Hermes goal ledger (optional)
id: <% tp.date.now("YYYYMMDD") %>-<% Math.random().toString(16).slice(2, 8).padEnd(6, "0") %>
cssclasses:
  - toolbar
toolbar:
  - label: Tasks
    path: System/LandingPages/Task Landing
    icon: target
  - label: Main
    path: Main
    icon: home
toolbar-mode: # daily | inbox
kanban: # t_xxxxxxxx Hermes kanban task id (optional)
---
