/* ============================================================
   icon-renderer.js — Iconify / Lucide Render Function

   Provides renderIcon(name, props?) which returns a complete
   <svg> string resolved from the locally-bundled Lucide set.

   Initialization pattern mirrors the existing vault script
   loader: both the @iconify/utils bundle and lucide.json are
   read via app.vault.read() and registered once per session.

   Usage (from main.js, after loading this module via eval):
     const renderIcon = iconRendererMod.exports;
     renderToolbar(dv, renderIcon);
     renderSplash(dv, renderIcon);

   Direct usage:
     renderIcon("lucide:calendar")
     renderIcon("lucide:arrow-left", { width: 20, height: 20 })
     renderIcon("lucide:search", { class: "icon-sm", color: "#fff" })
   ============================================================ */

/* ── CONFIG ─────────────────────────────────────────────────
   Vault-relative paths. Adjust if assets move.
   ---------------------------------------------------------- */
const ICONIFY_UTILS_PATH = "System/Scripts/iconify-utils.bundle.js";
const LUCIDE_JSON_PATH   = "System/Assets/lucide.json";

/* ── SESSION GUARD ──────────────────────────────────────────
   Prevents re-registering the collection on every note open.
   Stored on window so it survives multiple eval() calls within
   the same Obsidian session.
   ---------------------------------------------------------- */
const INIT_FLAG    = "__iconifyLucideLoaded";
const CACHE_KEY    = "__iconifyRenderCache";
const LUCIDE_KEY   = "__iconifyLucideData";
const UTILS_KEY    = "__iconifyUtils";

/* ── ALIAS REGISTRY ─────────────────────────────────────────
   Maps legacy or shorthand keys to their canonical Lucide names.
   Covers every key in icons.js plus common underscore variants
   that appear at call sites in toolbar.js and splash-screen.js.
   renderIcon resolves through this table before hitting Lucide,
   so call sites never need to know about the mapping.
   ---------------------------------------------------------- */
const ALIASES = {
  // ── Navigation ─────────────────────────────────────────
  home:        "house",
  arrow_left:  "arrow-left",
  arrow_right: "arrow-right",

  // ── Content types ──────────────────────────────────────
  calendar:    "calendar",
  inbox:       "inbox",
  book:        "book",
  layers:      "layers",
  tag:         "tag",

  // ── UI / actions ───────────────────────────────────────
  search:      "search",
  grid:        "grid-2x2",
  target:      "target",
  chart:       "bar-chart-3",

  // ── Fallback nav (toolbar drawer default) ──────────────
  compass:     "compass",
};

/* ── FALLBACK SVG ───────────────────────────────────────────
   Rendered when an icon name cannot be resolved.
   ---------------------------------------------------------- */
const FALLBACK_SVG = (w, h) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>`;

/* ── ASYNC INITIALIZER ──────────────────────────────────────
   Loads and registers the Lucide collection once.
   Must be awaited before renderIcon is called.
   ---------------------------------------------------------- */
async function initIconRenderer() {
  if (window[INIT_FLAG]) return;

  // ── Load and eval @iconify/utils bundle ──
  const utilsSrc = await app.vault.read(
    app.vault.getAbstractFileByPath(ICONIFY_UTILS_PATH)
  );
  const utilsMod = { exports: {} };
  eval(`(function(module,exports){${utilsSrc}})(utilsMod,utilsMod.exports)`);
  window[UTILS_KEY] = utilsMod.exports;

  // ── Load and parse lucide.json ──
  const lucideRaw = await app.vault.read(
    app.vault.getAbstractFileByPath(LUCIDE_JSON_PATH)
  );
  window[LUCIDE_KEY] = JSON.parse(lucideRaw);

  // ── Initialize render cache ──
  if (!window[CACHE_KEY]) window[CACHE_KEY] = {};

  window[INIT_FLAG] = true;
}

/* ── RENDER FUNCTION ────────────────────────────────────────
   Synchronous once init has completed.

   @param {string} name
     Fully-qualified Iconify name: "lucide:calendar"
     Also accepts bare Lucide names: "calendar"

   @param {object} [props]
     Optional SVG attribute overrides:
       width    {number|string}  default: 24
       height   {number|string}  default: 24
       color    {string}         default: "currentColor"
       class    {string}         extra class on <svg>
       style    {string}         inline style on <svg>
       stroke   {string}         stroke color override

   @returns {string} Complete <svg>…</svg> markup
   ---------------------------------------------------------- */
function renderIcon(name, props = {}) {
  // ── Guard: init must have run ──
  if (!window[INIT_FLAG]) {
    console.warn("[icon-renderer] renderIcon called before init. Call await initIconRenderer() first.");
    const w = props.width  ?? 24;
    const h = props.height ?? 24;
    return FALLBACK_SVG(w, h);
  }

  // ── Resolve aliases: "arrow_right" → "arrow-right", "home" → "house" ──
  // Strip prefix if present, check alias table, then re-apply lucide: prefix.
  const stripped  = name.includes(":") ? name.split(":")[1] : name;
  const resolved  = ALIASES[stripped] ?? stripped;
  const fullName  = `lucide:${resolved}`;
  const iconName = resolved;

  // ── Resolve props with defaults ──
  const width  = props.width  ?? 24;
  const height = props.height ?? 24;
  const color  = props.color  ?? props.stroke ?? "currentColor";

  // ── Cache key includes dimensions and color ──
  const cacheKey = `${fullName}__${width}x${height}__${color}`;
  const cache    = window[CACHE_KEY];

  if (cache[cacheKey]) {
    // Re-apply class/style from props if present since those aren't cached
    return applyExtraAttrs(cache[cacheKey], props);
  }

  // ── Resolve icon data ──
  const { getIconData, iconToSVG, iconToHTML } = window[UTILS_KEY];
  const lucideData = window[LUCIDE_KEY];

  const iconData = getIconData(lucideData, iconName);
  if (!iconData) {
    console.warn(`[icon-renderer] Icon not found: ${fullName}`);
    return FALLBACK_SVG(width, height);
  }

  // ── Generate SVG ──
  const renderData = iconToSVG(iconData, {
    width:  String(width),
    height: String(height),
  });

  // ── Override stroke/fill color via currentColor ──
  // iconToHTML merges body + attributes into a complete <svg> string
  const svgAttrs = {
    ...renderData.attributes,
    xmlns: "http://www.w3.org/2000/svg",
  };

  let svgStr = iconToHTML(renderData.body, svgAttrs);

  // ── Apply color: replace currentColor if an explicit color was passed ──
  if (color !== "currentColor") {
    svgStr = svgStr.replace(/currentColor/g, color);
  }

  cache[cacheKey] = svgStr;
  return applyExtraAttrs(svgStr, props);
}

/* ── HELPER: inject class / style onto cached svg string ────
   These are not cached since they vary per call site.
   ---------------------------------------------------------- */
function applyExtraAttrs(svgStr, props) {
  if (!props.class && !props.style) return svgStr;
  let out = svgStr;
  if (props.class) {
    out = out.replace(/^<svg /, `<svg class="${props.class}" `);
  }
  if (props.style) {
    out = out.replace(/^<svg /, `<svg style="${props.style}" `);
  }
  return out;
}

/* ── EXPORTS ────────────────────────────────────────────────
   module.exports is the renderIcon function directly, matching
   the calling convention in main.js:

     const renderIcon = iconRendererMod.exports;
   ---------------------------------------------------------- */
renderIcon.init = initIconRenderer;
module.exports  = renderIcon;

window.renderIcon = renderIcon;
