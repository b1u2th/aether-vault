---
title: Finance Landing
date: 2026-04-16
tags:
  - bug
type:
status:
id: 20260416-10c822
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
amount: "+120"
---

```ae-finance
```

A finance note carries `kind` (bill, subscription, expense, income), `amount`, `due` (puts it on the calendar), `recurring`, `category` and `paid`. Quick spending can also go in the daily note as a table: `| Cost | Item | Category |`. Why it's built this way: [[Finance ledger, lessons from Universe-Public]].

### All records

![[Finance.base#Bills to pay]]

![[Finance.base#By month]]

### What b1u2th spent

```dataviewjs
// G-110 receipts: per day, from System/Agents/hermes-status.json (sessions: tokens and estimated cost).
// Electricity for local models needs seconds per call, which the router doesn't log yet.
const p = "System/Agents/hermes-status.json";
if (!(await app.vault.adapter.exists(p))) { dv.paragraph("No hermes-status.json in this vault: nothing to show."); }
else {
  const j = JSON.parse(await app.vault.adapter.read(p));
  const days = new Map();
  for (const s of j.sessions || []) {
    const d = String(s.started_at || s.updated_at || "").slice(0, 10); if (!d) continue;
    const r = days.get(d) || { n: 0, tin: 0, tout: 0, usd: 0, local: 0 };
    r.n += 1; r.tin += s.input_tokens || 0; r.tout += s.output_tokens || 0;
    r.usd += Number(s.estimated_cost_usd) || 0;
    if (/qwen|gemma|llama|local|lm ?studio/i.test(String(s.model || ""))) r.local += (s.input_tokens || 0) + (s.output_tokens || 0);
    days.set(d, r);
  }
  const fmt = (n) => n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? Math.round(n / 1e3) + "k" : String(n);
  const rows = [...days.entries()].sort((a, b) => b[0].localeCompare(a[0])).slice(0, 14)
    .map(([d, r]) => [d, r.n, fmt(r.tin), fmt(r.tout), fmt(r.local), "$" + r.usd.toFixed(2)]);
  dv.table(["Day", "Sessions", "Tokens in", "Tokens out", "Of which local", "Cloud cost"], rows);
  dv.paragraph(`From the last ${(j.sessions || []).length} sessions in the status file. Cloud cost is the providers' own estimate ($0 on free tiers).`);
}
```

> [!NOTE]- Notes:
> This page serves as the per-type dashboard entry into the Ledger queue.
