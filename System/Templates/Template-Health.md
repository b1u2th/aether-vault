---
title: {{TITLE}}
date: {{DATE}}
tags:
- 
type: # capture | digest | study | finance | task | signal | journal | evergreen
status: inbox # inbox | queued | active | done | archived
access: # operator | local | cloud | shared (G-081; empty = the vault's default)
calendar: # YYYY-MM-DD: the day it sits on the calendar (deliberate placement)
start: # HH:MM, optional time block (needs calendar or due)
duration: # minutes, optional (default 60 when start is set)
kind: log # log | habit
id: <% tp.date.now("YYYYMMDD") %>-<% Math.random().toString(16).slice(2, 8).padEnd(6, "0") %>
cssclasses:
  - toolbar
toolbar:
  - label: Health
    path: System/LandingPages/Health Landing
    icon: heart-pulse
  - label: Main
    path: Main
    icon: home
toolbar-mode: # daily | inbox
habit: # habit name, for habit notes
target: # e.g. 3x/week, for habit notes
---
