---
title: Organization Landing
date: 2026-11-30
cssclasses:
  - toolbar
toolbar:
  - label: People
    path: System/LandingPages/Person Landing
    icon: user-round
  - label: Main
    path: Main
    icon: home
---

```ae-landing
folder: Notes/Organizations
group: kind
```

```dataviewjs
// New organization (2026-11-30): Template-Organization -> Notes/Organizations/<name>.md, access blank (local), opened.
const box = dv.container.createDiv({ attr: { style: "display:flex;gap:6px;align-items:center;margin:.4em 0 1em" } });
const input = box.createEl("input", { attr: { type: "text", placeholder: "New organization…", style: "flex:1" } });
const go = box.createEl("button", { text: "Create" });
const msg = dv.container.createDiv({ attr: { style: "font-size:12px;color:var(--text-muted)" } });
const create = async () => {
  const name = (input.value || "").replace(/[\/:*?"<>|#^\[\]]+/g, " ").replace(/\s+/g, " ").trim().replace(/[. ]+$/, "");
  if (!name) { msg.setText("Type a name first."); return; }
  const path = `Notes/Organizations/${name}.md`;
  const existing = app.vault.getAbstractFileByPath(path);
  if (existing) { msg.setText(`${name} already has a note: opened it.`); await app.workspace.getLeaf(false).openFile(existing); return; }
  if (!app.vault.getAbstractFileByPath("Notes/Organizations")) await app.vault.createFolder("Notes/Organizations");
  const tmpl = app.vault.getAbstractFileByPath("System/Templates/Template-Organization.md");
  const f = await app.vault.create(path, tmpl ? await app.vault.read(tmpl) : "---\ntype: organization\naccess:\n---\n");
  msg.setText(`created: ${path}`);
  input.value = "";
  await app.workspace.getLeaf(false).openFile(f);
};
go.onclick = create;
input.addEventListener("keydown", (e) => { if (e.key === "Enter") create(); });
```

> [!INFO]- About this page
> Organizations (`type: organization`) in `Notes/Organizations`: employers, studios, bands, schools, anything a person's `work` links. Cortex's `tools/person_notes.py` writes one for each studio the Library links as a producer (`access: cloud`, `kind: studio`) and never touches it once you edit it. One you make here starts with blank access (local only). Its body shows the Library works and the people that link it.

![[Organizations.base#Organizations]]
