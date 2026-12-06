---
title: Agent Intake Landing
date: 2026-10-02
tags:
  - 
type:
status:
id: 20261002-a91e7c
cssclasses:
  - toolbar
toolbar:
  - label: Overview
    path: System/LandingPages/Overview
    icon: telescope
  - label: Main
    path: Main
    icon: home
toolbar-mode: inbox
---

```ae-landing
folder: System/Agents/Intake
group: moderation
```

### Waiting for review

```dataview
TABLE file.link as Note, kind, target, by, date
FROM "System/Agents/Intake"
WHERE moderation = "pending" OR !moderation
SORT date DESC
```

### Decided, waiting to be moved

```dataview
TABLE file.link as Note, moderation, target, date
FROM "System/Agents/Intake"
WHERE moderation = "approved" OR moderation = "rejected"
SORT date DESC
```
