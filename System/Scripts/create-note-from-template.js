 // Create-note-from-template.js
 // Exposes window.__OC_CreateNoteFromTemplate(type, title)
 module.exports = async function(dv) {
  window.__OC_CreateNoteFromTemplate = async function(type, title) {
    // 1. Logic Split: Metadata vs. Folder Structure
    const rawInput = String(type).toLowerCase(); // e.g., "tasks"
    
    // Metadata Type (Always singular for YAML 'type: task')
    const metaType = rawInput.endsWith('s') ? rawInput.slice(0, -1) : rawInput;
    
    // Structure Type (Always plural for 'Inbox/Tasks' and 'Template-Tasks')
    const folderBase = metaType.charAt(0).toUpperCase() + metaType.slice(1);
    // Only "Task" pluralizes; every other type keeps its singular/literal form.
    const destName = folderBase === "Task" ? "Tasks" : folderBase;
    
    const templatePath = `System/Templates/Template-${destName}.md`;
    // Template fallback: support singular template variants if plural is missing
    let tmplFile = app.vault.getAbstractFileByPath(templatePath);
    let usedTemplatePath = templatePath;
    if (!tmplFile) {
      const altTemplatePath = `System/Templates/Template-${folderBase}.md`;
      const altFile = app.vault.getAbstractFileByPath(altTemplatePath);
      if (altFile) {
        tmplFile = altFile;
        usedTemplatePath = altTemplatePath;
      }
    }
    
    const now = new Date();
    // Local calendar date, not toISOString() (UTC): in a UTC-7/-8 evening the UTC
    // date is already tomorrow, which stamped new notes onto the wrong calendar day.
    const pad2 = (n) => String(n).padStart(2, "0");
    const dateStr = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;

    // 2. Pathing (No date suffix)
    const displayTitle = title || "Untitled";
    // Strip a leading date from the title if present, to avoid date prefixes in filenames
    const strippedTitleForFilename = displayTitle.replace(/^\d{4}-\d{2}-\d{2}\s+/ , '');
    let fileName = strippedTitleForFilename
      .replace(/[\\/:*?"<>|]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\.+$/, ''); // Windows disallows trailing dots/spaces in filenames
    // Title used in template content (use sanitized title for consistency)
    const templateTitleForContent = strippedTitleForFilename || displayTitle;
    // A person isn't an open item: it files straight to Notes/People (G-137). Mirrors global-loader main.js.
    // An organization likewise files to Notes/Organizations (2026-11-30).
    const destDirFinal = metaType === "person" ? "Notes/People"
      : metaType === "organization" ? "Notes/Organizations"
      : metaType === "event" ? "Inbox/Capture" : `Inbox/${destName}`;   // events file with captures (2026-12-16)
    let destPath = `${destDirFinal}/${fileName}.md`;

    // Debug information for troubleshooting
    console.debug('[OC] CreateNoteFromTemplate paths', {
      templatePath,
      usedTemplatePath,
      destDirFinal,
      destPath
    });

    // 3. Check for existence and resolve duplicates by appending (n)
    if (app.vault.getAbstractFileByPath(destPath)) {
      let suffix = 1;
      const baseName = fileName;
      while (true) {
        const candidateName = `${baseName} (${suffix})`;
        const candidatePath = `${destDirFinal}/${candidateName}.md`;
        if (!app.vault.getAbstractFileByPath(candidatePath)) {
          fileName = candidateName;
          destPath = candidatePath;
          break;
        }
        suffix++;
      }
    }

    try {
      // Ensure parent and destination folders exist
      const parentDir = 'Inbox';
      if (!app.vault.getAbstractFileByPath(parentDir)) {
        await app.vault.createFolder(parentDir);
      }
      if (!app.vault.getAbstractFileByPath(destDirFinal)) {
        await app.vault.createFolder(destDirFinal);
      }
    } catch (e) {
      console.warn('[OC] Could not ensure destination folder exists:', e);
    }

    try {
      // Use the resolved template file (with fallback if necessary)
      if (!tmplFile) {
        throw new Error(`Template not found: ${usedTemplatePath}`);
      }
      // Debug: which template is being used
      console.info('[OC] Using template for note creation:', usedTemplatePath);
      let content = await app.vault.read(tmplFile);
        // 4. Precise Replacements
        // Global replacement for {{DATE}} and {{TITLE}} (two-pass for robustness)
        content = content.replace(/{{DATE}}/g, dateStr);
        // Use sanitized title for TITLE placeholders
        content = content.replace(/{{TITLE}}/g, templateTitleForContent); 
        // Extra safeguard in case templates escape braces differently
        content = content.replace(/\{\{TITLE\}\}/g, templateTitleForContent);
      // Fix Header: look for '# <Title>' and replace with the actual title
      content = content.replace(/^# <Title>$/gm, `# ${templateTitleForContent}`);
      // Fix YAML Type: look for 'type:' and force it to be singular 'task'
      content = content.replace(/^type:\s*.*$/gm, `type: ${metaType}`);
      // Templater treats a new note with nothing below its frontmatter as empty and merges its catch-all
      // Template-Note into it, which appends list fields (the toolbar showed every button twice). One blank
      // body line makes Templater only resolve the <% %> commands already in the note.
      content = content.replace(/\n---\s*$/, "\n---\n\n");
      // Fill the template's own tags here, so notes come out whole without Templater (mirrors aeFillTemplate in
      // global-loader/main.js; b1u 2026-12-06).
      content = content.replace(/\r\n/g, "\n")
        .replace(/<%[_-]?\*[\s\S]*?([_-]?)%>(\s*)/g, (m, trim, ws) => trim === "_" ? "" : trim === "-" ? ws.replace(/^\r?\n/, "") : ws)
        .replace(/<%[_-]?\s*tp\.date\.now\(\s*"([^"]*)"\s*\)\s*[_-]?%>/g, (m, fmt) => window.moment().format(fmt))
        .replace(/<%[_-]?\s*tp\.file\.title\s*[_-]?%>/g, () => templateTitleForContent)
        .replace(/<%[_-]?\s*Math\.random\(\)\.toString\(16\)\.slice\(2,\s*8\)\.padEnd\(6,\s*"0"\)\s*[_-]?%>/g, () => Math.random().toString(16).slice(2, 8).padEnd(6, "0"));
      const newFile = await app.vault.create(destPath, content);
      return newFile.path;
    } catch (err) {
      if (err.message.includes("exists")) throw err;

      // Fallback
      const fallback = `---\ntype: ${metaType}\ntitle: "${displayTitle}"\nstatus: inbox\ndate: ${dateStr}\ntags: []\n---\n# ${displayTitle}\n\nCreated via fallback.`;
      
      try {
        const nf = await app.vault.create(destPath, fallback);
        return nf.path;
      } catch (e) {
        throw new Error(e.message || "Unknown error");
      }
    }
  }
}
