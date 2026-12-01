---
title: {{TITLE}}
date: {{DATE}}
tags:
- 
type: # capture | digest | study | finance | task | signal | journal | evergreen
status: inbox # inbox | queued | active | done | archived
access: # operator | local | cloud | shared (G-081; empty = the vault's default)
kind: reflection # reflection | review | checkin
id: <% tp.date.now("YYYYMMDD") %>-<% Math.random().toString(16).slice(2, 8).padEnd(6, "0") %>
cssclasses:
  - toolbar
toolbar:
  - label: Journal
    path: System/LandingPages/Journal Landing
    icon: notebook
  - label: Main
    path: Main
    icon: home
toolbar-mode: # daily | inbox
period: # daily | weekly | monthly (for reviews)
---

## Check-in
- What moved forward today?
- What drained me, and what would I change?
- One thing to carry into tomorrow:
