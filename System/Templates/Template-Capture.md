---
title: {{TITLE}}
date: {{DATE}}
tags:
- 
type: # capture | digest | study | finance | task | signal | journal | evergreen
status: inbox # inbox | queued | active | done | archived
access: # operator | local | cloud | shared (G-081; empty = the vault's default)
triage: # promote | task | journal | distill | park (set at weekly triage)
source: # where it came from: Brave Leo, ChatGPT, b1u2th, a URL, a person
model: # the AI model, when an assistant wrote it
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
toolbar-mode: # daily | inbox
---
