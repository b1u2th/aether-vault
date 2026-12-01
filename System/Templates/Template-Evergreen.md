---
title: {{TITLE}}
date: {{DATE}}
tags:
- 
type: # capture | digest | study | finance | task | signal | journal | evergreen
status: # inbox | queued | active | done | archived
access: # operator | local | cloud | shared (G-081; empty = the vault's default)
id: <% tp.date.now("YYYYMMDD") %>-<% Math.random().toString(16).slice(2, 8).padEnd(6, "0") %>
cssclasses:
  - toolbar
toolbar:
  - label: References
    path: System/LandingPages/Evergreen Landing
    icon: sticky-note
  - label: Main
    path: Main
    icon: home
toolbar-mode: # daily | inbox
---
