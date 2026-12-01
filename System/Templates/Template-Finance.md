---
title: {{TITLE}}
date: {{DATE}}
tags:
- 
type: # capture | digest | study | finance | task | signal | journal | evergreen
status: inbox # inbox | queued | active | done | archived
access: # operator | local | cloud | shared (G-081; empty = the vault's default)
due: # YYYY-MM-DD bill due date (places it on the calendar)
id: <% tp.date.now("YYYYMMDD") %>-<% Math.random().toString(16).slice(2, 8).padEnd(6, "0") %>
cssclasses:
  - toolbar
toolbar:
  - label: Finances
    path: System/LandingPages/Finance Landing
    icon: dollar-sign
  - label: Main
    path: Main
    icon: home
toolbar-mode: # daily | inbox
kind: # bill | subscription | expense | income (G-110)
amount: # number, no currency sign
recurring: # none | weekly | monthly | yearly
category: # e.g. rent, phone, food, work
paid: # YYYY-MM-DD once paid (empty = still owed)
---
