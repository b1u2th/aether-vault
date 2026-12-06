---
title: Person Landing
date: 2026-11-29
cssclasses:
  - toolbar
toolbar:
  - label: Overview
    path: System/LandingPages/Overview
    icon: telescope
  - label: Main
    path: Main
    icon: home
---

```ae-landing
folder: Notes/People
group: role
```

```dataviewjs
// New person (2026-11-30): one Template-Person, the relation chip pre-fills `relation` ("a friend template" is the
// Friend chip). Writes Notes/People/<name>.md with access blank (local only) and opens it. Nothing is looked up.
const RELS = ["self", "family", "friend", "colleague", "acquaintance", "public figure"];
const box = dv.container.createDiv({ attr: { style: "display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:.4em 0 1em" } });
const input = box.createEl("input", { attr: { type: "text", placeholder: "New person…", style: "flex:1 1 180px;min-width:140px" } });
let rel = "friend";
const chips = RELS.map((r) => {
  const b = box.createEl("button", { text: r });
  b.onclick = () => { rel = r; chips.forEach((c) => c.toggleClass("mod-cta", c === b)); };
  if (r === rel) b.addClass("mod-cta");
  return b;
});
const go = box.createEl("button", { text: "Create" });
const msg = dv.container.createDiv({ attr: { style: "font-size:12px;color:var(--text-muted)" } });
const create = async () => {
  const name = (input.value || "").replace(/[\\/:*?"<>|#^\[\]]+/g, " ").replace(/\s+/g, " ").trim().replace(/[. ]+$/, "");
  if (!name) { msg.setText("Type a name first."); return; }
  const path = `Notes/People/${name}.md`;
  const existing = app.vault.getAbstractFileByPath(path);
  if (existing) { msg.setText(`${name} already has a note (one person, one note): opened it.`); await app.workspace.getLeaf(false).openFile(existing); return; }
  const tmpl = app.vault.getAbstractFileByPath("System/Templates/Template-Person.md");
  const text = tmpl ? await app.vault.read(tmpl) : "---\ntype: person\naccess:\nrelation:\n---\n";
  const f = await app.vault.create(path, text);
  await app.fileManager.processFrontMatter(f, (fm) => {
    if (rel === "public figure") { delete fm.relation; fm.access = null; }
    else fm.relation = [rel];
  });
  msg.setText(`created: ${path}`);
  input.value = "";
  await app.workspace.getLeaf(false).openFile(f);
};
go.onclick = create;
input.addEventListener("keydown", (e) => { if (e.key === "Enter") create(); });
```

## Contacts

![[People.base#Contacts]]

## Everyone

![[People.base#Gallery]]

![[People.base#People]]
