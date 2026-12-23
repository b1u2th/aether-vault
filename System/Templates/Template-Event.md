---
title: {{TITLE}}
date: {{DATE}}
tags: []
type: event
status: inbox # inbox | queued | active | done | archived
access: # operator | local | cloud | shared (G-081; empty = the vault's default)
calendar: # the day it happens, YYYY-MM-DD
start: # time, HH:MM (24-hour); empty = all day
duration: # minutes
id: <% tp.date.now("YYYYMMDD") %>-<% Math.random().toString(16).slice(2, 8).padEnd(6, "0") %>
cssclasses:
  - toolbar
toolbar:
  - label: Capture
    path: System/LandingPages/Capture Landing
    icon: scan
  - label: Main
    path: Main
    icon: home
toolbar-mode:
---

