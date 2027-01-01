// ─────────────────────────────────────────────────────────────────────
// Styles for the injected UI
//
// Plain strings, adopted into each shadow root. The look borrows Gmail's
// own vocabulary - Google Sans, its blue, its elevation shadows, pill
// buttons - so the board reads as part of Gmail rather than something
// bolted on. Light or dark follows the operating system, unless a theme
// is picked from the logo's menu (see Themes, below).
// ─────────────────────────────────────────────────────────────────────

(function () {
  'use strict';

  const ns = (globalThis.gkb = globalThis.gkb || {});

  // ── Themes ───────────────────────────────────────────────────────────
  //
  // Every colour is a custom property on the shadow host; a theme is a set
  // of them, picked by the host's data-theme (board.js, from the logo's
  // menu). Without one, light or dark follows the operating system.
  // The coloured themes start from light or dark and change what makes
  // them theirs, so a property added later needs adding only once.

  const DARK = `
  --bg: #131314;
  --bar: #131314;
  --col: #1e1f20;
  --surface: #2a2b2d;
  --menu: #2d2e30;
  --fg: #e3e3e3;
  --fg-2: #c4c7c5;
  --fg-3: #a2a5a3;
  --accent: #a8c7fa;
  --on-accent: #062e6f;
  --accent-soft: #004a77;
  --on-accent-soft: #c2e7ff;
  --border: #3a3b3d;
  --border-strong: #5c5e60;
  --hover: rgba(227, 227, 227, .08);
  --press: rgba(227, 227, 227, .14);
  --focus: #a8c7fa;
  --danger: #f2b8b5;
  --on-danger: #601410;
  --star: #fdd663;
  --inverse: #e3e3e3;
  --on-inverse: #1f1f1f;
  --inverse-accent: #0b57d0;
  --scrim: rgba(0, 0, 0, .55);
  --shadow-1: 0 1px 2px rgba(0, 0, 0, .5), 0 1px 3px 1px rgba(0, 0, 0, .25);
  --shadow-2: 0 1px 3px rgba(0, 0, 0, .6), 0 2px 8px 2px rgba(0, 0, 0, .3);
  --shadow-3: 0 4px 10px 3px rgba(0, 0, 0, .45), 0 1px 3px rgba(0, 0, 0, .6);
  --c-red: #f28b82;
  --c-orange: #fcad70;
  --c-yellow: #fdd663;
  --c-green: #81c995;
  --c-blue: #8ab4f8;
  --c-purple: #c58af9;
  --c-grey: #9aa0a6;
  --mark: #6b5800;
  --mark-current: #fdd663;
  --on-mark-current: #1f1f1f;
  --scratch: #2a2617;
  --scratch-edge: #4a4122;
  --scratch-ink: #fdd663;
  color-scheme: dark;`;

  // Sage: a calm green paper, forest-green controls.
  const SAGE = `
  --bg: #eef3ee;
  --bar: #eef3ee;
  --col: #dfe9e0;
  --fg: #1b1f1b;
  --fg-2: #3f4a41;
  --fg-3: #536058;
  --accent: #2e6b45;
  --accent-soft: #c6e5cf;
  --on-accent-soft: #0b2914;
  --border: #d3ddd4;
  --border-strong: #afbdb1;
  --hover: rgba(40, 72, 50, .08);
  --press: rgba(40, 72, 50, .14);
  --focus: #2e6b45;
  --inverse: #24302a;
  --on-inverse: #eef3ee;
  --inverse-accent: #9fd5b0;`;

  // Midnight: deep navy, violet controls.
  const MIDNIGHT = `
  --bg: #0e1322;
  --bar: #0e1322;
  --col: #171f35;
  --surface: #212a44;
  --menu: #252f4c;
  --fg: #e6e9f2;
  --fg-2: #bcc3d6;
  --fg-3: #959eb6;
  --accent: #b9adff;
  --on-accent: #1d1260;
  --accent-soft: #3a3380;
  --on-accent-soft: #e4dfff;
  --border: #2b3451;
  --border-strong: #4a5578;
  --hover: rgba(200, 210, 255, .08);
  --press: rgba(200, 210, 255, .14);
  --focus: #b9adff;
  --inverse: #e6e9f2;
  --on-inverse: #151b2e;
  --inverse-accent: #4b3fc4;
  --scrim: rgba(4, 7, 18, .6);
  --scratch: #2a2541;
  --scratch-edge: #453b68;
  --scratch-ink: #d6c8ff;`;

  // Automatic (no data-theme) is light, or dark where the system is.
  const THEMES = `
@media (prefers-color-scheme: dark) {
  :host(:not([data-theme])) {${DARK}
  }
}
:host([data-theme="dark"]) {${DARK}
}
:host([data-theme="sage"]) {${SAGE}
}
:host([data-theme="midnight"]) {${DARK}${MIDNIGHT}
}
`;

  // ── Shared ───────────────────────────────────────────────────────────

  const BASE = `
:host {
  all: initial !important;
  /* A positioned host with a z-index is its own stacking context, so
     menus and toasts inside it can layer over the board with small
     numbers instead of competing with Gmail's. */
  position: relative !important;
  z-index: 2147483000 !important;

  --bg: #f6f8fc;
  --bar: #f6f8fc;
  --col: #e9eef6;
  --surface: #ffffff;
  --menu: #ffffff;
  --fg: #1f1f1f;
  --fg-2: #444746;
  --fg-3: #5e6062;
  --accent: #0b57d0;
  --on-accent: #ffffff;
  --accent-soft: #d3e3fd;
  --on-accent-soft: #041e49;
  --border: #e1e3e1;
  --border-strong: #c4c7c5;
  --hover: rgba(68, 71, 70, .08);
  --press: rgba(68, 71, 70, .14);
  --focus: #0b57d0;
  --danger: #b3261e;
  --on-danger: #ffffff;
  --star: #e8a400;
  --inverse: #303030;
  --on-inverse: #f2f2f2;
  --inverse-accent: #a8c7fa;
  --scrim: rgba(32, 33, 36, .4);
  --shadow-1: 0 1px 2px rgba(60, 64, 67, .2), 0 1px 3px 1px rgba(60, 64, 67, .1);
  --shadow-2: 0 1px 2px rgba(60, 64, 67, .3), 0 2px 6px 2px rgba(60, 64, 67, .15);
  --shadow-3: 0 4px 8px 3px rgba(60, 64, 67, .15), 0 1px 3px rgba(60, 64, 67, .3);
  --font: "Google Sans", Roboto, Arial, sans-serif;
  /* Card colours: Google's own palette, a step lighter in dark mode so
     the stripe still reads against a dark card. */
  --c-red: #d93025;
  --c-orange: #e8710a;
  --c-yellow: #f9ab00;
  --c-green: #1e8e3e;
  --c-blue: #1a73e8;
  --c-purple: #9334e6;
  --c-grey: #80868b;
  --mark: #fde293;
  --mark-current: #f9ab00;
  --on-mark-current: #1f1f1f;
  /* The scratchpad: paper of its own colour. */
  --scratch: #fff8dc;
  --scratch-edge: #f0e1a0;
  --scratch-ink: #9a6b00;
  color-scheme: light;
}

${THEMES}

*, *::before, *::after { box-sizing: border-box; }

/* Author display rules (.pill, .overlay…) would otherwise beat the
   browser's own [hidden] { display: none }. */
[hidden] { display: none !important; }

button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  margin: 0;
  padding: 0;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
button:disabled { cursor: default; }

:focus { outline: none; }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }

.icon { display: block; flex: none; }

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--fg-2);
  flex: none;
}
.icon-btn:hover { background: var(--hover); color: var(--fg); }
.icon-btn:active { background: var(--press); }
.icon-btn:disabled { opacity: .4; background: none; }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 18px;
  border-radius: 18px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: .01em;
  white-space: nowrap;
}
.btn-primary { background: var(--accent); color: var(--on-accent); }
.btn-primary:hover { box-shadow: var(--shadow-1); }
.btn-tonal { background: var(--accent-soft); color: var(--on-accent-soft); }
.btn-text { color: var(--accent); padding: 0 12px; }
.btn-text:hover, .btn-tonal:hover { background-image: linear-gradient(var(--hover), var(--hover)); }
.btn-text.danger { color: var(--danger); }
.btn-danger { background: var(--danger); color: var(--on-danger); }
.btn-danger:hover { box-shadow: var(--shadow-1); }
.btn:disabled, .btn[aria-disabled="true"] { opacity: .5; box-shadow: none; }

/* ── Menus ── */

.menu {
  position: fixed;
  z-index: 20;
  min-width: 208px;
  max-width: 320px;
  max-height: 70vh;
  overflow-y: auto;
  padding: 8px 0;
  background: var(--menu);
  color: var(--fg);
  border-radius: 8px;
  box-shadow: var(--shadow-3);
  font-family: var(--font);
  font-size: 14px;
  line-height: 20px;
}
.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 36px;
  padding: 6px 20px 6px 12px;
  text-align: left;
}
.menu-item:hover { background: var(--hover); }
.menu-item:focus-visible { background: var(--hover); outline: 2px solid var(--focus); outline-offset: -2px; }
.menu-item:disabled { opacity: .45; background: none; }
.menu-item.danger { color: var(--danger); }
.menu-icon { width: 18px; height: 18px; display: inline-flex; color: var(--fg-2); flex: none; }
.menu-item.danger .menu-icon { color: var(--danger); }
.menu-item[aria-checked="true"] .menu-icon { color: var(--accent); }
.menu-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.menu-heading {
  padding: 8px 20px 4px 42px;
  font-size: 12px;
  font-weight: 500;
  color: var(--fg-3);
}
.menu-sep { height: 1px; margin: 8px 0; background: var(--border); }

/* ── Toasts ── */

.toasts {
  position: fixed;
  z-index: 30;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
  font-family: var(--font);
}
.toast {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  min-height: 48px;
  max-width: min(600px, calc(100vw - 32px));
  padding: 6px 6px 6px 16px;
  border-radius: 8px;
  background: var(--inverse);
  color: var(--on-inverse);
  box-shadow: var(--shadow-3);
  font-size: 14px;
  line-height: 20px;
  animation: toast-in .18s ease-out;
}
.toast-error { border-left: 4px solid #f28b82; padding-left: 12px; }
.toast-text { flex: 1; padding-right: 8px; }
.toast-action {
  height: 36px;
  padding: 0 12px;
  border-radius: 18px;
  color: var(--inverse-accent);
  font-weight: 500;
  white-space: nowrap;
}
.toast-action:hover { background: rgba(128, 128, 128, .16); }
.toast-close { color: inherit; opacity: .8; }
.toast-close:hover { background: rgba(128, 128, 128, .16); color: inherit; }
@keyframes toast-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;

  // ── Board ────────────────────────────────────────────────────────────

  const BOARD = `
.overlay {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font);
  font-size: 14px;
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
}
.overlay[hidden] { display: none; }

.bar {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 64px;
  padding: 0 12px 0 20px;
  flex: none;
  background: var(--bar);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 22px;
  font-weight: 400;
  color: var(--fg);
  white-space: nowrap;
}
.brand .logo { display: flex; }
.brand-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: -6px;
  padding: 4px 10px 4px 6px;
  border: 0;
  border-radius: 20px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.brand-btn:hover, .brand-btn[aria-expanded="true"] { background: var(--hover); }
.brand .dim { color: var(--fg-3); }
.account {
  margin-left: 14px;
  padding: 4px 12px;
  border-radius: 14px;
  background: var(--hover);
  color: var(--fg-2);
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.spacer { flex: 1; }
.updated { color: var(--fg-3); font-size: 12px; white-space: nowrap; margin-right: 2px; }

/* ── Tabs: Board | Notes ── */

.tabs {
  display: flex;
  gap: 2px;
  margin-left: 18px;
  padding: 3px;
  border-radius: 20px;
  background: var(--hover);
}
.tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px 0 10px;
  border-radius: 16px;
  color: var(--fg-2);
  font-size: 14px;
  font-weight: 500;
}
.tab:hover { color: var(--fg); }
.tab[aria-selected="true"] { background: var(--surface); color: var(--fg); box-shadow: var(--shadow-1); }
.tab[aria-selected="true"] .icon { color: var(--accent); }
.spinning .icon { animation: spin .9s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.body { flex: 1; display: flex; min-height: 0; }

.columns {
  flex: 1;
  display: flex;
  gap: 12px;
  padding: 4px 20px 20px;
  overflow-x: auto;
  overflow-y: hidden;
  min-height: 0;
}
.column {
  flex: 1 0 280px;
  min-width: 280px;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: var(--col);
  border-radius: 16px;
  transition: box-shadow .12s;
}
.column.drop-target { box-shadow: inset 0 0 0 2px var(--accent); }
.col-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 6px 6px 16px;
  flex: none;
}
.col-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--fg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.col-count {
  flex: none;
  min-width: 22px;
  padding: 0 7px;
  border-radius: 11px;
  background: var(--surface);
  color: var(--fg-2);
  font-size: 12px;
  line-height: 22px;
  text-align: center;
}
.col-flag {
  flex: none;
  padding: 0 8px;
  border-radius: 11px;
  border: 1px solid var(--border-strong);
  color: var(--fg-3);
  font-size: 11px;
  line-height: 20px;
}
.col-head .spacer { min-width: 4px; }
.col-note { padding: 0 16px 6px; font-size: 12px; color: var(--fg-3); flex: none; }

.list {
  flex: 1;
  min-height: 72px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 4px 8px 12px;
  scrollbar-width: thin;
}
.list:empty::after {
  content: attr(data-empty);
  display: block;
  margin: 2px 0;
  padding: 22px 12px;
  border: 1.5px dashed var(--border-strong);
  border-radius: 12px;
  color: var(--fg-3);
  font-size: 13px;
  text-align: center;
}

/* ── Cards ── */

.card {
  position: relative;
  flex: none;
  background: var(--surface);
  border-radius: 12px;
  box-shadow: var(--shadow-1);
  cursor: grab;
  transition: box-shadow .15s;
}
.card:hover { box-shadow: var(--shadow-2); }
.card.dragging { display: none; }
.card.lifting { opacity: .5; }
.card-main {
  display: block;
  width: 100%;
  padding: 10px 14px 12px;
  border-radius: 12px;
  text-align: left;
  cursor: inherit;
}
.card-main:focus-visible { outline-offset: -2px; }
.card-top {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 20px;
  font-size: 13px;
  color: var(--fg-2);
}
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); flex: none; }
.from { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.date { flex: none; font-size: 12px; color: var(--fg-3); }
.card:hover .date, .card:focus-within .date { visibility: hidden; }
.subject-row { display: flex; align-items: center; gap: 6px; margin-top: 3px; }
.subject {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  color: var(--fg);
}
.unread .from, .unread .subject { font-weight: 700; color: var(--fg); }
.star { color: var(--star); display: inline-flex; flex: none; }
.count {
  flex: none;
  padding: 0 6px;
  border-radius: 9px;
  background: var(--hover);
  color: var(--fg-2);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
}
.draft { flex: none; color: var(--danger); font-size: 12px; }
.snippet {
  margin-top: 3px;
  font-size: 13px;
  line-height: 18px;
  color: var(--fg-3);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.card-note {
  margin-top: 4px;
  padding-left: 8px;
  border-left: 2px solid var(--border-strong);
  font-size: 13px;
  line-height: 18px;
  color: var(--fg-2);
  white-space: pre-line;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}

[data-colour="red"] { --stripe: var(--c-red); }
[data-colour="orange"] { --stripe: var(--c-orange); }
[data-colour="yellow"] { --stripe: var(--c-yellow); }
[data-colour="green"] { --stripe: var(--c-green); }
[data-colour="blue"] { --stripe: var(--c-blue); }
[data-colour="purple"] { --stripe: var(--c-purple); }
[data-colour="grey"] { --stripe: var(--c-grey); }
.card[data-colour]::before,
.card[data-tinted]::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 6px;
  border-radius: 12px 0 0 12px;
  background: var(--stripe);
  pointer-events: none;
}
.card[data-colour] .card-main, .card[data-tinted] .card-main { padding-left: 18px; }

/* A card's coloured Gmail labels, in their own colours. */
.card-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 7px; }
.label-tag {
  max-width: 100%;
  padding: 1px 7px;
  border-radius: 4px;
  background: var(--tag-bg);
  color: var(--tag-fg);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Waiting on them: the user wrote last. A click moves the card to Waiting. */
.card-wait {
  display: flex;
  align-items: center;
  gap: 5px;
  width: fit-content;
  max-width: calc(100% - 24px);
  margin: -4px 12px 10px;
  padding: 2px 9px 2px 7px;
  border-radius: 11px;
  background: var(--hover);
  color: var(--fg-2);
  font-size: 12px;
  white-space: nowrap;
}
.card[data-colour] .card-wait, .card[data-tinted] .card-wait { margin-left: 18px; }
.card-wait .icon { flex: none; color: var(--fg-3); }
.card-wait-move { display: none; align-items: center; gap: 2px; margin-left: 2px; color: var(--accent); font-weight: 500; }
button.card-wait:hover, button.card-wait:focus-visible { background: var(--accent-soft); color: var(--on-accent-soft); }
button.card-wait:hover .card-wait-move, button.card-wait:focus-visible .card-wait-move { display: inline-flex; color: inherit; }

/* Compact cards (the logo menu, per device): no preview or note, and
   less space around what is left, so a full board fits a screen. */
:host([data-compact]) .snippet, :host([data-compact]) .card-note { display: none; }
:host([data-compact]) .list { gap: 6px; }
:host([data-compact]) .card-main { padding: 9px 12px 8px; }
/* A background picture behind the columns, chosen in the logo's menu:
   still while the columns scroll over it. */
:host([data-background]) .columns { background: var(--board-bg) center / cover no-repeat; }
/* Over a picture, a column ends after its last card, so the picture shows
   under it; a long one still scrolls inside the screen. */
:host([data-background]) .column { align-self: flex-start; max-height: 100%; }
:host([data-background]) .list { flex: 0 1 auto; }
:host([data-compact]) .card[data-colour] .card-main, :host([data-compact]) .card[data-tinted] .card-main { padding-left: 16px; }
:host([data-compact]) .subject-row { margin-top: 2px; }
/* Clear of the subject line's count, where a phone always shows it. */
:host([data-compact]) .card-menu { top: 2px; height: 28px; }
:host([data-compact]) .card-tags { margin-top: 5px; }
:host([data-compact]) .card-wait { margin: -2px 10px 7px; }
:host([data-compact]) .card[data-colour] .card-wait, :host([data-compact]) .card[data-tinted] .card-wait { margin-left: 16px; }

.card-menu {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 32px;
  height: 32px;
  opacity: 0;
  background: var(--surface);
}
.card-menu:hover { background: var(--hover); }
.card:hover .card-menu, .card:focus-within .card-menu, .card-menu[aria-expanded="true"] { opacity: 1; }
/* No hover on a touch screen: the ⋯ is always there, and the top line
   makes room for it rather than hiding the date under it. */
@media (hover: none) { .card-menu { opacity: 1; } .card .date { visibility: visible; } .card-top { padding-right: 30px; } }

.placeholder {
  flex: none;
  border-radius: 12px;
  border: 2px dashed var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}

.skeleton {
  flex: none;
  height: 92px;
  border-radius: 12px;
  background: var(--surface);
  opacity: .55;
  animation: pulse 1.4s ease-in-out infinite;
}
@keyframes pulse { 50% { opacity: .3; } }

/* ── Column search ── */

.search {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 55%;
  min-height: 0;
  margin: 0 8px 8px;
  padding: 8px;
  border-radius: 12px;
  background: var(--surface);
  box-shadow: var(--shadow-2);
}
.search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  padding: 0 2px 0 12px;
  border-radius: 20px;
  background: var(--col);
  color: var(--fg-2);
  flex: none;
}
.search-box:focus-within { outline: 2px solid var(--focus); }
.search-box input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  background: transparent;
  color: var(--fg);
  font: inherit;
  font-size: 14px;
}
.search-box input::placeholder { color: var(--fg-3); }
.search-box input:focus-visible { outline: none; }
.search-hint { padding: 0 8px; font-size: 12px; color: var(--fg-3); flex: none; }
.results { overflow-y: auto; min-height: 0; display: flex; flex-direction: column; gap: 2px; scrollbar-width: thin; }
.result {
  display: block;
  width: 100%;
  padding: 7px 10px;
  border-radius: 8px;
  text-align: left;
}
.result:hover:not(:disabled) { background: var(--hover); }
.result:disabled { opacity: .55; }
.r-top { display: flex; gap: 6px; font-size: 12px; color: var(--fg-2); }
.r-top .from { font-weight: 500; }
.r-subject {
  display: block;
  font-size: 13px;
  color: var(--fg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.r-where { display: block; font-size: 12px; color: var(--accent); margin-top: 1px; }
.result:disabled .r-where { color: var(--fg-3); }
.results-empty { padding: 12px 8px; font-size: 13px; color: var(--fg-3); text-align: center; }

/* ── Status panels ── */

.panel {
  margin: auto;
  width: min(460px, calc(100vw - 48px));
  padding: 36px 32px 32px;
  border-radius: 28px;
  background: var(--surface);
  box-shadow: var(--shadow-1);
  text-align: center;
}
.panel .panel-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--on-accent-soft);
}
.panel h2 { margin: 16px 0 8px; font-size: 22px; font-weight: 400; color: var(--fg); }
.panel p { margin: 0 0 20px; color: var(--fg-2); line-height: 1.5; }
.panel .actions { display: flex; gap: 8px; justify-content: center; }

/* The licence: the trial's chip in the bar, its dialog, and the screen
   once it is over. */
.licence-chip {
  flex: none;
  height: 28px;
  padding: 0 12px;
  border-radius: 14px;
  background: var(--accent-soft);
  color: var(--on-accent-soft);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
}
.licence-chip:hover { filter: brightness(.96); }
.licence-form { display: flex; gap: 8px; width: 100%; max-width: 440px; margin: 0 auto; }
.licence-form .licence-key { flex: 1; min-width: 0; font-family: ui-monospace, Consolas, monospace; }
.licence-error { margin: 8px 0 0; color: var(--danger); font-size: 13px; }
.licence-error:empty { display: none; }
.licence-links { display: flex; gap: 16px; justify-content: center; margin: 14px 0 0; font-size: 13.5px; }
.licence-links a { color: var(--accent); }
.licence-confirm { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.licence-confirm[hidden] { display: none; }
.licence-dialog .licence-title { margin: 0; font-size: 16px; font-weight: 500; color: var(--fg); }
.licence-dialog .licence-text { margin: 0 0 4px; color: var(--fg-2); line-height: 1.5; }
.licence-dialog .licence-form { margin: 0; max-width: none; }
.licence-dialog .licence-links { justify-content: flex-start; }
.licence-panel { max-width: 520px; }

/* ── Notes ── */

.notes {
  flex: 1;
  display: flex;
  gap: 12px;
  min-width: 0;
  min-height: 0;
  padding: 4px 20px 20px;
}
.notes-folders {
  flex: 0 0 230px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-radius: 16px;
  background: var(--col);
}
.folders-head { display: flex; align-items: center; gap: 4px; padding: 10px 6px 4px 16px; flex: none; }
.folders-head h2 { margin: 0; flex: 1; font-size: 13px; font-weight: 500; color: var(--fg-2); letter-spacing: .02em; }
.folder-items { flex: 1; overflow-y: auto; padding: 2px 8px 10px; display: flex; flex-direction: column; gap: 1px; }
.folder-row { position: relative; display: flex; align-items: center; border-radius: 10px; padding-left: calc(var(--depth, 0) * 16px); }
.folder-row.drop { box-shadow: inset 0 0 0 2px var(--accent); background: color-mix(in srgb, var(--accent) 10%, transparent); }
.folder-btn {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 10px;
  border-radius: 10px;
  color: var(--fg-2);
  font-size: 14px;
  text-align: left;
}
.folder-btn:hover { background: var(--hover); color: var(--fg); }
.folder-btn[aria-current="true"] { background: var(--accent-soft); color: var(--on-accent-soft); font-weight: 500; }
.folder-btn .icon { color: inherit; opacity: .85; }
.folder-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.folder-count { font-size: 12px; color: inherit; opacity: .75; font-variant-numeric: tabular-nums; }
.folder-menu { position: absolute; right: 2px; width: 30px; height: 30px; opacity: 0; background: var(--col); }
.folder-row:hover .folder-menu, .folder-row:focus-within .folder-menu, .folder-menu[aria-expanded="true"] { opacity: 1; }
.folder-row:hover .folder-count, .folder-row:focus-within .folder-count { visibility: hidden; }
.folder-row:has(.folder-btn[aria-current="true"]) .folder-menu { background: var(--accent-soft); color: var(--on-accent-soft); }
.folder-row.editing { flex-direction: column; align-items: stretch; padding-top: 2px; padding-bottom: 2px; }
.folder-edit { display: flex; align-items: center; gap: 8px; padding-left: 10px; color: var(--fg-2); }
.folder-input { height: 34px; flex: 1; min-width: 0; }
.folder-error { padding: 4px 4px 2px 36px; font-size: 12px; color: var(--danger); }
/* The arrow that folds a folder's subfolders away: a column of its own,
   once some folder has subfolders, so every folder's icon lines up. */
.folder-twisty {
  flex: none;
  display: none;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 36px;
  margin-right: 2px;
  border-radius: 8px;
  color: var(--fg-3);
}
.folder-items[data-nested] .folder-twisty { display: inline-flex; }
button.folder-twisty:hover { background: var(--hover); color: var(--fg); }
.folder-twisty .icon { transition: transform .15s ease; }
.folder-twisty[aria-expanded="false"] .icon { transform: rotate(-90deg); }
.folder-items[data-nested] .folder-edit { padding-left: 32px; }
.folder-items[data-nested] .folder-error { padding-left: 58px; }
/* Folded, with the folder being looked at inside it. */
.folder-btn.holds-current { color: var(--fg); font-weight: 500; }
/* Favourites: at the top of the folders, under a small heading, with a
   line between them and the rest; their stars in Gmail's star yellow. */
.fav-head { flex: none; padding: 6px 10px 2px; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--fg-3); }
.fav-end { flex: none; height: 1px; margin: 6px 6px; background: var(--border-strong); opacity: .6; }
.fav-star { color: var(--star); }
.ne-fav[aria-pressed="true"] { color: var(--star); }
.notes-scope { flex: none; padding: 0 20px 6px; font-size: 12px; color: var(--fg-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.notes-list {
  flex: 0 0 320px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-radius: 16px;
  background: var(--col);
}
.notes-tools { display: flex; align-items: center; gap: 8px; padding: 12px 12px 8px; flex: none; }
.notes-tools .search-box { flex: 1; min-width: 0; background: var(--surface); }
.notes-tools .btn { height: 40px; padding: 0 16px 0 12px; flex: none; }
.notes-tools .pane-fold { margin-left: -4px; }
/* On a computer, the folders and the list each fold to a slim rail, for
   more room for the note. A phone (the app's own stylesheet, up to 760
   pixels) never shows the buttons or the rails. */
.pane-fold, .pane-rail { display: none; }
@media (min-width: 761px) {
  .pane-fold { display: inline-flex; }
  .notes.fold-folders .notes-folders, .notes.fold-list .notes-list { flex-basis: 52px; }
  .notes.fold-folders .notes-folders > :not(.pane-rail),
  .notes.fold-list .notes-list > :not(.pane-rail) { display: none; }
  .notes.fold-folders .notes-folders > .pane-rail,
  .notes.fold-list .notes-list > .pane-rail { display: flex; }
}
.pane-rail { flex: 1; min-height: 0; flex-direction: column; align-items: center; gap: 2px; padding: 8px 0; }
.rail-open {
  flex: 1;
  min-height: 0;
  width: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-radius: 12px;
  color: var(--fg-2);
  overflow: hidden;
}
.rail-open:hover { background: var(--hover); color: var(--fg); }
.rail-label { writing-mode: vertical-rl; min-height: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 500; }
.notes-items { flex: 1; overflow-y: auto; padding: 0 8px 8px; display: flex; flex-direction: column; gap: 2px; }
.note-item {
  display: block;
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  text-align: left;
}
.note-item:hover { background: var(--hover); }
.note-item[aria-current="true"] { background: var(--surface); box-shadow: var(--shadow-1); }
.ni-top { display: flex; align-items: baseline; gap: 8px; }
.ni-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 500;
  color: var(--fg);
}
.ni-snippet {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  margin-top: 2px;
  font-size: 13px;
  line-height: 18px;
  color: var(--fg-3);
}
.ni-meta { display: flex; flex-wrap: wrap; gap: 4px 10px; margin-top: 3px; }
.ni-meta:empty { display: none; }
.ni-folder { display: inline-flex; align-items: center; gap: 3px; font-size: 11px; color: var(--fg-3); }
.ni-mail { font-size: 11px; color: var(--accent); }
.dragging-note .note-item[aria-current="true"] { box-shadow: none; }
.ne-folder {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 32px;
  max-width: 260px;
  margin-right: 4px;
  padding: 0 4px 0 10px;
  border-radius: 16px;
  color: var(--fg-2);
  font-size: 13px;
  white-space: nowrap;
}
.ne-folder span { overflow: hidden; text-overflow: ellipsis; }
.ne-folder:hover { background: var(--hover); color: var(--fg); }
/* Search: the words marked in results, and in the open note. */
mark { background: var(--mark); color: inherit; border-radius: 2px; padding: 0 1px; }
/* Only the phone app, which shows one pane at a time, needs a way back,
   and a button to fold the folder tree away. */
.ne-back, .folders-toggle { display: none; }
.ni-excerpts { display: block; margin-top: 3px; }
.ni-excerpt {
  display: block;
  font-size: 13px;
  line-height: 18px;
  color: var(--fg-3);
  overflow-wrap: anywhere;
}
.ni-excerpt + .ni-excerpt { margin-top: 3px; }
.ni-excerpt mark, .ni-snippet mark, .ni-title mark { color: var(--fg); }
.ni-hits { font-size: 11px; color: var(--accent); font-weight: 500; }
::highlight(gkb-match) { background-color: var(--mark); }
::highlight(gkb-match-current) { background-color: var(--mark-current); color: var(--on-mark-current); }
.ne-find {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 4px 20px 0;
  padding: 2px 4px 2px 12px;
  border-radius: 12px;
  background: var(--col);
  color: var(--fg-2);
  font-size: 13px;
  flex: none;
}
.ne-find .find-words { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--fg); }
.ne-find .find-pos { white-space: nowrap; font-variant-numeric: tabular-nums; }
.ne-find .icon-btn { width: 32px; height: 32px; }
.notes-empty { padding: 24px 12px; text-align: center; font-size: 13px; color: var(--fg-3); }
.notes-empty p { margin: 0 0 8px; }
.notes-foot { flex: none; padding: 8px 16px 12px; font-size: 12px; color: var(--fg-3); }
.notes-foot:empty { display: none; }

.note-editor {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  background: var(--surface);
  box-shadow: var(--shadow-1);
  container: note-editor / inline-size;
}
/* The text and, when the toolbar's Contents has them shown, its headings
   at its right: the edge the lines start from stays where it was. */
.ne-main { flex: 1; min-height: 0; display: flex; }
.ne-main > .ne-body { min-width: 0; }
.ne-outline {
  flex: none;
  width: 220px;
  overflow-y: auto;
  margin: 10px 0 16px;
  padding: 2px 12px 8px 10px;
  border-left: 1px solid var(--border);
  font-size: 13px;
}
.ne-outline[hidden] { display: none; }
.ol-head { padding: 4px 8px 8px; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--fg-3); }
.ol-item {
  display: block;
  width: 100%;
  padding: 5px 8px;
  border-radius: 8px;
  text-align: left;
  line-height: 1.35;
  color: var(--fg-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ol-item[data-depth="1"] { padding-left: 22px; }
.ol-item[data-depth="2"] { padding-left: 36px; }
.ol-item[data-depth="0"] { font-weight: 500; }
.ol-item:hover { background: var(--hover); color: var(--fg); }
.ol-item[aria-current="location"] { background: var(--accent-soft); color: var(--on-accent-soft); }
.ol-empty { margin: 0; padding: 0 8px; line-height: 1.45; color: var(--fg-3); }
/* No room beside the text (a phone, a narrow window): no contents, nor
   the button for them. */
@container note-editor (max-width: 699px) {
  .ne-outline, .tb-contents-sep, .tb-btn[data-key="fmt-contents"] { display: none; }
}
.ne-bar { display: flex; align-items: center; gap: 4px; padding: 8px 10px 0 28px; flex: none; min-height: 48px; }
.ne-status { font-size: 12px; color: var(--fg-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.ne-status.error { color: var(--danger); }
.ne-banner {
  margin: 4px 28px 0;
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--on-accent-soft);
  font-size: 13px;
  line-height: 1.45;
  flex: none;
}
.ne-title {
  border: 0;
  background: transparent;
  color: var(--fg);
  font-family: var(--font);
}
.ne-title { flex: none; padding: 8px 28px 6px; font-size: 24px; line-height: 1.3; }
.ne-body {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 28px 28px;
  font-size: 15px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  outline: none;
  counter-reset: ol0 ol1 ol2 ol3;
}
/* Room at the foot of a note, so its last lines scroll clear of the
   Scratchpad's bar at the bottom right. */
.note-editor .ne-body { padding-bottom: 76px; }
.ne-title::placeholder { color: var(--fg-3); }
/* The scratchpad's entry in the list: its own colour. */
.ne-none {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 24px;
  color: var(--fg-3);
  text-align: center;
}
.ne-none p { margin: 0; font-size: 15px; }
/* The landing page, with no note open: the favourites and the notes
   edited last, as cards. */
.ne-home { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 24px 28px 96px; }
.home-head { margin: 10px 0 0; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--fg-3); }
.home-head:first-child { margin-top: 0; }
.home-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
.home-card {
  display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 12px 14px;
  border-radius: 14px; background: var(--col); color: var(--fg); text-align: left;
}
.home-card:hover { background: var(--hover); }
.hc-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
.hc-top .icon { flex: none; color: var(--fg-3); }
.hc-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; font-weight: 500; }
.hc-snippet {
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere;
  font-size: 13px; line-height: 18px; color: var(--fg-3);
}
.hc-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; font-size: 11px; color: var(--fg-3); }
.hc-folder { display: inline-flex; align-items: center; gap: 3px; min-width: 0; }
.home-foot { margin-top: 8px; }

/* ── The scratchpad's pad ──
   Over every tab: open, in the middle with the page showing round its
   edges, over a shade that closes it; closed, a small bar at the bottom
   right. The layer itself takes no clicks, so the page behind the bar
   still does. */
.pad-layer { position: absolute; inset: 0; z-index: 4; pointer-events: none; }
.pad-layer[hidden] { display: none; }
.pad-shade, .pad { display: none; pointer-events: auto; }
.pad-layer[data-open="true"] .pad-shade { display: block; position: absolute; inset: 0; background: var(--scrim); }
.pad-layer[data-open="true"] .pad { display: flex; }
.pad-layer[data-open="true"] .pad-tab { display: none; }
.pad {
  position: absolute;
  inset: 40px max(40px, calc((100% - 1100px) / 2));
  flex-direction: column;
  min-height: 0;
  border-radius: 20px;
  background: var(--scratch);
  color: var(--fg);
  box-shadow: inset 0 0 0 1px var(--scratch-edge), var(--shadow-3);
  container: note-editor / inline-size;
  outline: none;
}
.pad-head { display: flex; align-items: center; gap: 10px; padding: 14px 14px 8px 26px; flex: none; }
.pad-head > .icon { flex: none; color: var(--scratch-ink); }
.pad-name { margin: 0; font-size: 22px; font-weight: 400; }
.pad-status { min-width: 0; font-size: 12px; color: var(--fg-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pad-status.error { color: var(--danger); }
.pad-pin[aria-pressed="true"] { color: var(--scratch-ink); background: color-mix(in srgb, var(--scratch-edge) 60%, transparent); }
.pad-body { flex: 1; min-height: 0; display: flex; flex-direction: column; padding-bottom: 8px; }
.pad .ne-toolbar { background: color-mix(in srgb, var(--scratch-edge) 45%, transparent); }
.pad-tab {
  position: absolute;
  right: 24px;
  bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 18px 0 14px;
  border: 0;
  border-radius: 22px;
  background: var(--scratch);
  color: var(--fg);
  box-shadow: inset 0 0 0 1px var(--scratch-edge), var(--shadow-2);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  pointer-events: auto;
}
.pad-tab .icon { color: var(--scratch-ink); }
.pad-tab:hover { background: color-mix(in srgb, var(--scratch) 85%, var(--scratch-edge)); }
@media (max-width: 760px) {
  .pad { inset: 12px; border-radius: 18px; }
  .pad-head { padding: 10px 8px 6px 18px; }
  .pad-tab { right: 16px; bottom: 16px; }
}
.scratch-item { margin-bottom: 4px; background: var(--scratch); box-shadow: inset 0 0 0 1px var(--scratch-edge); }
.scratch-item:hover { background: color-mix(in srgb, var(--scratch) 85%, var(--scratch-edge)); }
.scratch-item .ni-title { display: flex; align-items: center; gap: 6px; font-weight: 500; }
.scratch-item .ni-title .icon { flex: none; color: var(--scratch-ink); }
.ne-title:focus-visible { outline: none; }
.ne-title:disabled, .ne-body[aria-disabled="true"] { opacity: .6; }
.ne-body[data-empty="1"]::before {
  content: attr(data-placeholder);
  position: absolute;
  top: 10px;
  left: 28px;
  color: var(--fg-3);
  pointer-events: none;
}

/* Blocks: one per paragraph, heading or list item. Bullets, numbers and
   boxes are drawn here, in each block's left padding. */
.blk { position: relative; min-height: 1.6em; --lvl: 0; }
.blk[data-level="1"] { --lvl: 1; }
.blk[data-level="2"] { --lvl: 2; }
.blk[data-level="3"] { --lvl: 3; }
.blk[data-type="h1"] { font-size: 24px; line-height: 1.3; font-weight: 600; margin: 14px 0 4px; }
.blk[data-type="h2"] { font-size: 20px; line-height: 1.35; font-weight: 600; margin: 12px 0 2px; }
.blk[data-type="h3"] { font-size: 17px; line-height: 1.4; font-weight: 600; margin: 10px 0 2px; }
.blk:first-child { margin-top: 0; }
.blk[data-type="ul"], .blk[data-type="ol"], .blk[data-type="check"] { padding-left: calc(28px + var(--lvl) * 24px); }
.blk[data-type="ul"]::before {
  content: '\\2022';
  position: absolute;
  left: calc(9px + var(--lvl) * 24px);
  color: var(--fg-2);
}
.blk[data-type="ul"][data-level="1"]::before { content: '\\25E6'; }
.blk[data-type="ul"][data-level="2"]::before, .blk[data-type="ul"][data-level="3"]::before { content: '\\25AA'; }
.blk[data-type="ol"]::before {
  position: absolute;
  left: calc(var(--lvl) * 24px);
  width: 22px;
  text-align: right;
  color: var(--fg-2);
  font-variant-numeric: tabular-nums;
}
/* Numbering restarts whenever the run of numbered items at a level is
   broken by anything shallower or by a non-list block. */
.blk:not([data-type="ul"]):not([data-type="ol"]):not([data-type="check"]) { counter-reset: ol0 ol1 ol2 ol3; }
.blk[data-type="ul"][data-level="0"], .blk[data-type="check"][data-level="0"] { counter-reset: ol0 ol1 ol2 ol3; }
.blk[data-type="ul"][data-level="1"], .blk[data-type="check"][data-level="1"] { counter-reset: ol1 ol2 ol3; }
.blk[data-type="ul"][data-level="2"], .blk[data-type="check"][data-level="2"] { counter-reset: ol2 ol3; }
.blk[data-type="ul"][data-level="3"], .blk[data-type="check"][data-level="3"] { counter-reset: ol3; }
.blk[data-type="ol"][data-level="0"] { counter-increment: ol0; counter-reset: ol1 ol2 ol3; }
.blk[data-type="ol"][data-level="1"] { counter-increment: ol1; counter-reset: ol2 ol3; }
.blk[data-type="ol"][data-level="2"] { counter-increment: ol2; counter-reset: ol3; }
.blk[data-type="ol"][data-level="3"] { counter-increment: ol3; }
.blk[data-type="ol"][data-level="0"]::before { content: counter(ol0) '.'; }
.blk[data-type="ol"][data-level="1"]::before { content: counter(ol1, lower-alpha) '.'; }
.blk[data-type="ol"][data-level="2"]::before { content: counter(ol2, lower-roman) '.'; }
.blk[data-type="ol"][data-level="3"]::before { content: counter(ol3) '.'; }
.blk[data-type="check"]::before {
  content: '';
  position: absolute;
  left: calc(3px + var(--lvl) * 24px);
  top: calc(.8em - 9px);
  width: 14px;
  height: 14px;
  border: 2px solid var(--fg-3);
  border-radius: 4px;
  cursor: pointer;
}
.blk[data-type="check"][data-checked="1"]::before { background: var(--accent); border-color: var(--accent); }
.blk[data-type="check"][data-checked="1"]::after {
  content: '';
  position: absolute;
  left: calc(9px + var(--lvl) * 24px);
  top: calc(.8em - 7px);
  width: 5px;
  height: 10px;
  border: solid var(--on-accent);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
  pointer-events: none;
}
.blk[data-type="check"][data-checked="1"] { color: var(--fg-3); text-decoration: line-through; }
.ne-body a { color: var(--accent); text-decoration: underline; cursor: pointer; }

/* Formatting toolbar and the link field beneath it. */
.ne-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  margin: 2px 20px 0;
  padding: 4px 6px;
  border-radius: 12px;
  background: var(--col);
  flex: none;
}
.tb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  color: var(--fg-2);
}
.tb-btn:hover:not(:disabled), .tb-style:hover:not(:disabled) { background: var(--hover); color: var(--fg); }
.tb-btn[aria-pressed="true"] { background: var(--accent-soft); color: var(--on-accent-soft); }
.tb-btn:disabled, .tb-style:disabled { opacity: .4; }
.tb-style {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 32px;
  padding: 0 4px 0 10px;
  border-radius: 8px;
  color: var(--fg);
  font-size: 13px;
  font-weight: 500;
}
.tb-style-label { min-width: 84px; text-align: left; }
.tb-sep { width: 1px; height: 20px; margin: 0 6px; background: var(--border-strong); opacity: .6; }
.ne-linkbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 6px 20px 0;
  padding: 6px 8px 6px 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  color: var(--fg-2);
  flex: none;
}
.ne-linkbar .text-input { flex: 1; min-width: 180px; height: 34px; }
.ne-linkbar .btn { height: 34px; }
.link-error { flex-basis: 100%; color: var(--danger); font-size: 12px; }
.link-error:empty { display: none; }

/* Tables: a block that scrolls sideways when wider than the note, its
   cells edited one at a time; the heading row shaded. */
.blk[data-type="table"] { overflow-x: auto; margin: 8px 0; padding: 1px 1px 4px; }
.blk[data-type="table"] table { border-collapse: collapse; }
.blk[data-type="table"] td {
  min-width: 72px;
  max-width: 28em;
  padding: 4px 10px;
  border: 1px solid var(--border-strong);
  vertical-align: top;
  overflow-wrap: normal;
  word-break: normal;
  outline: none;
  cursor: text;
}
.blk[data-type="table"] td:focus { box-shadow: inset 0 0 0 2px var(--accent); }
.blk[data-type="table"][data-head="1"] tr:first-child td { background: var(--col); font-weight: 600; }
/* Boards: columns side by side, scrolling sideways when there are more
   than fit, as the board of mail does; each title and card edited on its
   own. A card's handle shows on hover (always, where nothing hovers);
   the buttons go when the note cannot be edited. */
.blk[data-type="board"] { margin: 8px 0; white-space: normal; line-height: 1.5; }
.kb-cols { display: flex; align-items: flex-start; gap: 10px; overflow-x: auto; padding: 2px 2px 8px; }
.kb-col {
  flex: 1 1 0;
  min-width: 272px; /* a card wide enough to read: more columns slide sideways */
  max-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: 14px;
  background: var(--col);
}
.kb-title {
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  outline: none;
  cursor: text;
}
.kb-title:focus { box-shadow: inset 0 0 0 2px var(--accent); }
.kb-title:empty::before, .kb-title:has(> br:only-child)::before { content: attr(data-placeholder); color: var(--fg-3); font-weight: 400; }
.kb-list { display: flex; flex-direction: column; gap: 6px; }
.kb-card { position: relative; border-radius: 10px; background: var(--surface); box-shadow: var(--shadow-1); }
.kb-card:focus-within { box-shadow: 0 0 0 2px var(--accent); }
.kb-text {
  min-height: 1.5em;
  padding: 7px 30px 7px 10px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  outline: none;
  cursor: text;
}
/* A card folds to its front - its first line, as many rows as it wraps to
   (--kb-rows, counted by the editor where it is more than one) - while the
   cursor is not in it, and says under it how many more lines there are
   (data-more), where a click opens it. A search match shows the card
   whole, and nothing folds in a note that cannot be edited. It ends where
   the front's last row does - 7px is the text's padding above it - since
   what overflows shows through the padding below; 1.6em is a note's line,
   for a browser without the lh unit. */
.kb-card.kb-folds:not(:focus-within):not(.kb-hit) > .kb-text[contenteditable="true"] {
  max-height: calc(var(--kb-rows, 1) * 1.6em + 7px);
  max-height: calc(var(--kb-rows, 1) * 1lh + 7px);
  overflow: hidden;
}
.kb-card.kb-folds:not(:focus-within):not(.kb-hit):has(> .kb-text[contenteditable="true"])::after {
  content: attr(data-more);
  display: block;
  padding: 0 10px 6px;
  color: var(--fg-3);
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
}
.kb-card.kb-folds:hover::after { color: var(--fg); }
/* A card on the board opens in its box at a click: the pointer says so. */
.kb-card:not(:focus-within) > .kb-text[contenteditable="true"] { cursor: pointer; }
.kb-cols.kb-panning, .kb-cols.kb-panning * { cursor: grabbing; user-select: none; }
/* The card box: its front, the line the board shows, and its back. */
.card-box { width: min(640px, calc(100vw - 32px)); }
.card-box .dialog-body { gap: 6px; }
.card-box .ne-toolbar, .card-box .ne-linkbar { margin: 0; }
.card-box .ne-linkbar .text-input { min-width: 0; }
.kb-box-label { margin-top: 6px; font-size: 12px; font-weight: 500; color: var(--fg-3); }
.kb-box-field {
  padding: 8px 12px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  outline: none;
  cursor: text;
}
.kb-box-field:focus { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }
.kb-box-front { font-size: 17px; font-weight: 500; }
.kb-box-back { min-height: 180px; }
.kb-box-field a { color: var(--accent); text-decoration: underline; cursor: pointer; }
.kb-grip {
  position: absolute;
  top: 4px;
  right: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 28px;
  border-radius: 6px;
  color: var(--fg-3);
  cursor: grab;
  opacity: 0;
  touch-action: none;
}
.kb-card:hover .kb-grip, .kb-card:focus-within .kb-grip, .kb-grip[aria-expanded="true"] { opacity: 1; }
.kb-grip:hover { background: var(--hover); color: var(--fg); }
@media (hover: none) { .kb-grip { opacity: .75; width: 32px; height: 32px; top: 2px; right: 1px; } }
.kb-card.kb-dragging { box-shadow: var(--shadow-3); opacity: .92; }
.kb-dragging-in, .kb-dragging-in * { cursor: grabbing !important; user-select: none; }
.kb-add {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 30px;
  padding: 0 8px;
  border-radius: 8px;
  color: var(--fg-2);
  font-size: 13px;
}
.kb-add:hover { background: var(--hover); color: var(--fg); }
.kb-add-col {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--fg-2);
}
.kb-add-col:hover { background: var(--hover); color: var(--fg); }
.ne-body[contenteditable="false"] .kb-ui { display: none; }
.ne-tablebar, .ne-boardbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  margin: 6px 20px 0;
  padding: 4px 6px;
  border-radius: 12px;
  border: 1px solid var(--border);
  flex: none;
}
/* Pictures: as wide as they are (never wider than the note), or the
   share of the note's width they were given. Selected, an outline, the
   corner handle and the buttons. Until one is read, a box that says so. */
.blk[data-type="picture"] { margin: 8px 0; line-height: 0; white-space: normal; }
.pic-frame { position: relative; display: inline-block; max-width: 100%; vertical-align: top; border-radius: 6px; }
.pic-frame img { display: block; max-width: 100%; height: auto; border-radius: 6px; }
.blk[data-type="picture"]:not([data-width="0"]) .pic-frame img { width: 100%; }
.blk[data-type="picture"]:not([data-state="ready"]) img { display: none; }
.blk[data-type="picture"]:not([data-state="ready"]) .pic-frame {
  min-width: 200px;
  min-height: 72px;
  background: var(--col);
  border: 1px dashed var(--border-strong);
}
.blk[data-type="picture"]:not([data-state="ready"]) .pic-frame::after {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  color: var(--fg-3);
  font-size: 13px;
  line-height: 1.4;
  text-align: center;
  content: 'Loading the picture\\2026';
}
.blk[data-type="picture"][data-state="error"] .pic-frame::after { content: 'Couldn\\2019t load the picture. Click to try again.'; cursor: pointer; }
.blk[data-type="picture"][data-state="gone"] .pic-frame::after { content: 'This picture is no longer in Gmail.'; }
.blk[data-type="picture"][data-state="lost"] .pic-frame::after { content: 'This picture was not saved before the page closed.'; }
.ne-body[contenteditable="true"] .blk[data-type="picture"] .pic-frame { cursor: pointer; }
.blk[data-type="picture"].sel .pic-frame { outline: 2px solid var(--accent); outline-offset: 2px; }
/* Top left, so that on a small picture they run on over the note rather
   than off its edge. */
.pic-tools {
  position: absolute;
  top: 6px;
  left: 6px;
  z-index: 1;
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 10px;
  background: var(--menu);
  box-shadow: var(--shadow-2);
  line-height: 1.4;
}
.pic-tools button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
  height: 28px;
  padding: 0 6px;
  border-radius: 7px;
  color: var(--fg-2);
  font-size: 12px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.pic-tools button:hover { background: var(--hover); color: var(--fg); }
.pic-tools button[aria-pressed="true"] { background: var(--accent-soft); color: var(--on-accent-soft); }
.pic-tools .pic-delete { color: var(--danger); }
.pic-handle {
  position: absolute;
  right: -8px;
  bottom: -8px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid var(--surface);
  box-shadow: var(--shadow-1);
  cursor: nwse-resize;
  touch-action: none;
}
@media (hover: none) { .pic-handle { width: 24px; height: 24px; right: -12px; bottom: -12px; } }
.ne-tablebar .tb-label, .ne-boardbar .tb-label { display: inline-flex; padding: 0 6px; color: var(--accent); }
.ne-tablebar .spacer, .ne-boardbar .spacer { flex: 1; }
.tb-text {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 32px;
  padding: 0 4px 0 10px;
  border-radius: 8px;
  color: var(--fg);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
}
.tb-text:not([aria-haspopup]) { padding-right: 10px; }
.tb-text:hover { background: var(--hover); }
.tb-text[aria-pressed="true"] { background: var(--accent-soft); color: var(--on-accent-soft); }
.tb-text.tb-danger { gap: 4px; color: var(--danger); }
.tb-text.tb-danger:hover { background: color-mix(in srgb, var(--danger) 10%, transparent); }

/* ── Column settings drawer ── */

.scrim { position: fixed; inset: 0; z-index: 5; background: var(--scrim); }
.drawer {
  position: fixed;
  z-index: 6;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(460px, 100vw);
  display: flex;
  flex-direction: column;
  background: var(--surface);
  color: var(--fg);
  box-shadow: var(--shadow-3);
  font-family: var(--font);
  font-size: 14px;
  animation: drawer-in .18s ease-out;
}
@keyframes drawer-in { from { transform: translateX(24px); opacity: 0; } to { transform: none; opacity: 1; } }
.drawer-head { display: flex; align-items: center; gap: 8px; padding: 12px 12px 4px 24px; flex: none; }
.drawer-head h2 { margin: 0; flex: 1; font-size: 20px; font-weight: 400; }
.drawer-intro { margin: 0; padding: 0 24px 12px; color: var(--fg-2); font-size: 13px; line-height: 1.5; flex: none; }
.drawer-body { flex: 1; overflow-y: auto; padding: 4px 24px 16px; }
.col-row {
  display: grid;
  gap: 10px;
  margin-bottom: 12px;
  padding: 12px 12px 10px 14px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
}
.row-head { display: flex; align-items: center; gap: 2px; }
.row-head .row-num {
  width: 22px;
  height: 22px;
  margin-right: 8px;
  border-radius: 50%;
  background: var(--col);
  color: var(--fg-2);
  font-size: 12px;
  line-height: 22px;
  text-align: center;
  flex: none;
}
.row-head .row-title { flex: 1; min-width: 0; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.field { display: grid; gap: 4px; }
.field-label { font-size: 12px; color: var(--fg-2); }
.text-input {
  width: 100%;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: var(--surface);
  color: var(--fg);
  font: inherit;
  font-size: 14px;
}
.text-input:focus-visible { outline: 2px solid var(--focus); outline-offset: -1px; border-color: transparent; }
.field-help { font-size: 12px; color: var(--fg-3); }
.check { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--fg-2); cursor: pointer; }
.check input { width: 18px; height: 18px; margin: 0; accent-color: var(--accent); }
.add-col { width: 100%; height: 44px; border-radius: 16px; border: 1.5px dashed var(--border-strong); color: var(--accent); font-weight: 500; }
.add-col:hover { background: var(--hover); }
.drawer-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px 16px 24px;
  border-top: 1px solid var(--border);
  flex: none;
}
.drawer-foot .note { flex: 1; font-size: 12px; color: var(--fg-3); line-height: 1.45; }
.form-error { color: var(--danger); font-size: 13px; padding: 0 24px 8px; flex: none; }
.form-error:empty { display: none; }

/* ── Card editor ── */

.dialog {
  position: fixed;
  z-index: 6;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(480px, calc(100vw - 32px));
  max-height: calc(100vh - 32px);
  display: flex;
  flex-direction: column;
  border-radius: 24px;
  background: var(--surface);
  color: var(--fg);
  box-shadow: var(--shadow-3);
  font-family: var(--font);
  font-size: 14px;
  animation: dialog-in .16s ease-out;
}
@keyframes dialog-in { from { opacity: 0; transform: translate(-50%, -47%); } to { opacity: 1; transform: translate(-50%, -50%); } }
.dialog-head { display: flex; align-items: center; gap: 8px; padding: 14px 12px 2px 24px; flex: none; }
.dialog-head h2 { margin: 0; flex: 1; font-size: 20px; font-weight: 400; }
.dialog-body { display: grid; gap: 18px; padding: 10px 24px 18px; overflow-y: auto; }
.dialog-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px 16px 24px;
  border-top: 1px solid var(--border);
  flex: none;
}
.dialog-foot .note { flex: 1; font-size: 12px; color: var(--fg-3); line-height: 1.45; }
.text-area { height: auto; min-height: 80px; padding: 9px 12px; line-height: 1.45; resize: vertical; }
.help-row { display: flex; align-items: baseline; gap: 4px 10px; flex-wrap: wrap; font-size: 12px; color: var(--fg-3); }
.help-row .subject-ref { color: var(--fg-2); overflow-wrap: anywhere; }
.link-btn { color: var(--accent); font-size: 12px; font-weight: 500; border-radius: 4px; }
.link-btn:hover { text-decoration: underline; }
.swatches { display: flex; flex-wrap: wrap; gap: 10px; padding: 2px 0; }
.swatch { position: relative; width: 28px; height: 28px; cursor: pointer; }
.swatch input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.swatch-dot {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--stripe);
  transition: box-shadow .12s;
}
.swatch[data-colour="none"] .swatch-dot {
  background: linear-gradient(135deg, transparent 45%, var(--border-strong) 45%, var(--border-strong) 55%, transparent 55%), var(--surface);
  box-shadow: inset 0 0 0 1.5px var(--border-strong);
}
.swatch input:checked + .swatch-dot { box-shadow: 0 0 0 2px var(--surface), 0 0 0 4px var(--fg-2); }
.swatch[data-colour="none"] input:checked + .swatch-dot {
  box-shadow: inset 0 0 0 1.5px var(--border-strong), 0 0 0 2px var(--surface), 0 0 0 4px var(--fg-2);
}
.swatch input:focus-visible + .swatch-dot { outline: 2px solid var(--focus); outline-offset: 5px; }

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
`;

  // ── Calendar ─────────────────────────────────────────────────────────
  //
  // Wide: the week as seven columns, or as two rows of four and three
  // (data-layout), or the month, or the agenda, beside a sidebar. Narrow
  // (data-narrow, set from the view's own width): the
  // week as two columns of day tiles, read down then across, with the
  // small month as the eighth tile and the sidebar's parts spread above
  // and below.

  const CALENDAR = `
.cal {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  padding: 0 20px 20px;
}
.cal-head { display: flex; align-items: center; gap: 8px; height: 52px; flex: none; }
.cal-nav { display: flex; align-items: center; gap: 2px; flex: none; }
.cal-order, .cal-phone-view { display: none; }
.cal[data-narrow="true"] .cal-order, .cal[data-narrow="true"] .cal-phone-view { display: inline-flex; }
.cal[data-narrow="true"][data-view="month"] .cal-order { display: none; }
.cal-layout, .cal-night { display: none; }
.cal[data-narrow="false"][data-view="week"] .cal-layout { display: inline-flex; }
.cal[data-narrow="false"][data-view="week"][data-layout="columns"] .cal-night { display: inline-flex; }
.cal-night[aria-pressed="true"] { background: var(--accent-soft); color: var(--on-accent-soft); }
.btn-outline { height: 34px; padding: 0 16px; border: 1px solid var(--border-strong); color: var(--fg); margin-right: 4px; }
.btn-outline:hover { background: var(--hover); }
.cal-title {
  flex: 1;
  min-width: 0;
  margin: 0 0 0 6px;
  font-size: 20px;
  font-weight: 400;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cal-views { display: flex; gap: 2px; padding: 3px; border-radius: 20px; background: var(--hover); flex: none; }
.seg { height: 30px; padding: 0 14px; border-radius: 15px; color: var(--fg-2); font-weight: 500; font-size: 13.5px; }
.seg:hover { color: var(--fg); }
.seg[aria-selected="true"] { background: var(--surface); color: var(--fg); box-shadow: var(--shadow-1); }

.cal-note {
  flex: none;
  margin: 0 0 10px;
  padding: 8px 14px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--fg-2);
  font-size: 13px;
  line-height: 1.45;
}
.cal-note p { margin: 0; }
.cal-note p + p { margin-top: 4px; }
.cal-note strong { color: var(--fg); font-weight: 500; }
.cal-note a, .cal .panel a { color: var(--accent); word-break: break-all; }
.cal-note .btn { height: 28px; margin-left: 4px; }
.cal-note a.btn { text-decoration: none; word-break: normal; }

.cal-body { flex: 1; display: flex; gap: 12px; min-height: 0; }
.cal-side { width: 228px; flex: none; display: flex; flex-direction: column; gap: 10px; overflow-y: auto; }
.cal-main { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; }
.cal-mini, .cal-sources, .cal-tray {
  flex: none;
  padding: 10px;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface);
}

/* The small month */
.mini-head { margin: 0 0 6px 4px; font-size: 14px; font-weight: 500; color: var(--fg); }
.mini-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); row-gap: 2px; text-align: center; }
.mini-dow { padding: 2px 0; font-size: 11px; color: var(--fg-3); }
.mini-day { height: 26px; font-size: 12px; color: var(--fg-2); font-variant-numeric: tabular-nums; }
.mini-day:hover { background: var(--hover); border-radius: 8px; }
.mini-day.other { color: var(--fg-3); }
.mini-day.shown { background: var(--accent-soft); color: var(--on-accent-soft); }
.mini-day.today { background: var(--accent); color: var(--on-accent); border-radius: 8px; font-weight: 600; }

/* Calendars and task lists */
.cal-sources { display: flex; flex-direction: column; gap: 1px; padding: 6px; }
.src {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 8px;
  border-radius: 8px;
  color: var(--fg);
  font-size: 13.5px;
  text-align: left;
}
.src:hover { background: var(--hover); }
.src .swatch {
  flex: none;
  width: 14px;
  height: 14px;
  border: 2px solid var(--src, var(--accent));
  background: var(--src, var(--accent));
  border-radius: 50%;
}
.src-tasks .swatch { border-radius: 4px; }
.src[aria-pressed="false"] .swatch { background: transparent; }
.src[aria-pressed="false"] .src-name { color: var(--fg-3); }
.src-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Tasks without a day */
.cal-tray h3 { margin: 2px 4px 6px; font-size: 12.5px; font-weight: 500; color: var(--fg-2); }
.cal-tray h3 .count { color: var(--fg-3); font-weight: 400; }
.cal-tray .cal-items + h3 { margin-top: 12px; }

/* Days */
.cal-week { flex: 1; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; min-height: 0; }
.cal[data-narrow="false"][data-layout="rows"] .cal-week {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
}
.day {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface);
}
.day.weekend, .mcell.weekend { background: color-mix(in srgb, var(--surface) 55%, var(--col)); }
.day.today { padding: 7px; border: 2px solid var(--accent); background: color-mix(in srgb, var(--surface) 92%, var(--accent)); }
.cal-week .day .cal-items { flex: 1; min-height: 0; overflow-y: auto; }
.day-head { display: flex; align-items: center; gap: 6px; margin: 0 0 6px 2px; font-size: 14px; color: var(--fg); }
.day-head .dname { color: var(--fg-2); }
.day-head .dnum { font-weight: 500; }
/* The scratchpad in the week's eighth space: its colour from the notes,
   and a smaller editor that scrolls inside the tile. */
.sunday .day-head, .sunday .day-head .dname, .mcell.sunday:not(.today) .mday, .aday.sunday .aday-date { color: var(--c-red); }

/* The week by the hour: one grid that scrolls, the days' heads and their
   all-day rows held at the top, the hours down the side. --hour is an
   hour's height: the hours on screen (--hours of them, from --span-from)
   fill the space there is, down to 36px each, and scroll after that.
   Whatever is in the hours is placed by minutes after midnight (--from,
   --to) and, side by side, as --col of --cols. */
.cal[data-narrow="false"][data-view="week"][data-layout="columns"] .cal-main { container-type: size; }
.cal-week.hours {
  --hour: 48px;
  --head: 42px;
  --allday: calc(var(--allday-rows, 1) * 25px + 9px);
  --gutter: 60px;
  display: grid;
  grid-template-columns: var(--gutter) repeat(7, minmax(0, 1fr));
  align-content: start;
  gap: 0;
  overflow-y: auto;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--surface);
}
@supports (height: 1cqh) {
  .cal-week.hours { --hour: max(36px, calc((100cqh - var(--head) - var(--allday) - 4px) / var(--hours, 24))); }
}
.cal-week.hours[data-zones="2"] { --gutter: 108px; }
.cal-week.hours .day,
.cal-week.hours .day.today {
  --day-bg: var(--surface);
  display: block;
  padding: 0;
  border: 0;
  border-left: 1px solid var(--border);
  border-radius: 0;
  background: var(--day-bg);
}
.cal-week.hours .day.weekend { --day-bg: color-mix(in srgb, var(--surface) 55%, var(--col)); }
.cal-week.hours .day-head {
  position: sticky;
  top: 0;
  z-index: 3;
  height: var(--head);
  margin: 0;
  padding: 0 6px 0 10px;
  background: var(--day-bg);
}
.cal-week.hours .day.today .dnum {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 26px;
  border-radius: 13px;
  background: var(--accent);
  color: var(--on-accent);
}
.cal-week.hours .day.today .badge { display: none; }
.cal-week.hours .grid-allday {
  position: sticky;
  top: var(--head);
  z-index: 3;
  height: var(--allday);
  overflow-y: auto;
  padding: 4px;
  gap: 3px;
  background: var(--day-bg);
  border-bottom: 1px solid var(--border);
}
.cal-week.hours .grid-allday .item .t { -webkit-line-clamp: 1; }
/* The night, where it shows, a shade darker. */
.grid-body {
  --night: color-mix(in srgb, var(--col) 45%, transparent);
  --dawn: calc((420 - var(--span-from, 0)) * var(--hour) / 60);
  --dusk: calc((1320 - var(--span-from, 0)) * var(--hour) / 60);
  position: relative;
  height: calc(var(--hours, 24) * var(--hour));
  background-image:
    linear-gradient(var(--border) 1px, transparent 1px),
    linear-gradient(var(--night) var(--dawn), transparent var(--dawn), transparent var(--dusk), var(--night) var(--dusk));
  background-size: 100% var(--hour), 100% 100%;
}
.grid-body > .timed,
.grid-body > .grid-resize,
.drop-ghost {
  position: absolute;
  left: calc(var(--col, 0) * (100% - 8px) / var(--cols, 1) + 2px);
  width: calc((100% - 8px) / var(--cols, 1) - 2px);
}
.grid-body > .timed,
.drop-ghost {
  top: calc((var(--from) - var(--span-from, 0)) * var(--hour) / 60 + 1px);
  height: calc((var(--to) - var(--from)) * var(--hour) / 60 - 2px);
}
.cal-week.hours .timed {
  z-index: 1;
  flex-direction: column;
  flex-wrap: nowrap;
  align-items: stretch;
  gap: 0;
  overflow: hidden;
  padding: 2px 6px;
  background-color: color-mix(in srgb, var(--c, var(--accent)) 22%, var(--surface));
}
.cal-week.hours .timed .t { flex: none; font-weight: 500; }
.cal-week.hours .timed .time { font-size: 11.5px; }
.cal-week.hours .timed.short { flex-direction: row; align-items: baseline; gap: 6px; min-height: 16px; padding-top: 0; padding-bottom: 0; font-size: 11.5px; line-height: 14px; }
.cal-week.hours .timed.short .t { flex: 0 1 auto; -webkit-line-clamp: 1; }
.cal-week.hours .timed.short .time { flex: none; }
.cal-week.hours .timed.resizing { z-index: 2; box-shadow: var(--shadow-1); }
/* The bottom edge of an event that can be changed: dragged, its end.
   The last few pixels of it as shown (a short one is shown taller than
   it is), so that the rest can still be clicked and dragged. */
.grid-body > .grid-resize {
  z-index: 2;
  top: calc(max((var(--to) - var(--span-from, 0)) * var(--hour) / 60 - 1px, (var(--from) - var(--span-from, 0)) * var(--hour) / 60 + 17px) - 5px);
  height: 5px;
  cursor: ns-resize;
  touch-action: none;
}
/* Where a dragged event would go, and now. */
.drop-ghost {
  z-index: 2;
  padding: 1px 6px;
  border: 2px dashed var(--accent);
  border-radius: 6px;
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent);
  font-size: 11.5px;
  font-weight: 500;
  pointer-events: none;
}
.now-line {
  position: absolute;
  left: 0;
  right: 0;
  top: calc((var(--from) - var(--span-from, 0)) * var(--hour) / 60 - 1px);
  z-index: 2;
  height: 2px;
  background: var(--c-red);
  pointer-events: none;
}
.now-line::before {
  content: "";
  position: absolute;
  left: -5px;
  top: -4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--c-red);
}
/* The hours down the side, in one or two time zones. */
.grid-corner {
  position: sticky;
  top: 0;
  z-index: 4;
  height: calc(var(--head) + var(--allday));
  display: flex;
  align-items: flex-end;
  padding: 0 4px 4px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.grid-zones {
  display: flex;
  align-items: center;
  gap: 2px;
  width: 100%;
  height: 26px;
  padding: 0 4px 0 2px;
  border-radius: 8px;
  color: var(--fg-3);
  font-size: 10.5px;
}
.grid-zones:hover { background: var(--hover); color: var(--fg); }
.grid-zones span { flex: 1; text-align: right; white-space: nowrap; }
.grid-zones .icon { flex: none; }
.grid-hours { display: grid; grid-template-rows: repeat(var(--hours, 24), var(--hour)); }
.now-line[hidden] { display: none; }
.grid-hour { display: flex; gap: 2px; padding: 0 8px 0 4px; font-size: 11px; color: var(--fg-3); font-variant-numeric: tabular-nums; }
.grid-hour span { flex: 1; height: max-content; text-align: right; transform: translateY(-50%); }
/* The first hour's line is the top edge: its time goes just below it. */
.grid-hour:first-child span { transform: none; }
.grid-hour .other, .grid-zones .other { opacity: .7; }
.badge { padding: 1px 7px; border-radius: 9px; background: var(--accent); color: var(--on-accent); font-size: 11px; font-weight: 500; }
.day.past .item { opacity: .78; }
.mini-tile { display: none; }
.loading .cal-items::before,
.cal-agenda.loading::before {
  content: "";
  display: block;
  height: 22px;
  border-radius: 6px;
  background: var(--hover);
  animation: cal-pulse 1.2s ease-in-out infinite alternate;
}
@keyframes cal-pulse { from { opacity: .4; } to { opacity: 1; } }

/* Events and tasks */
.cal-items { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.item {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  border-radius: 6px;
  color: var(--fg);
  font-size: 12.5px;
  line-height: 1.3;
  text-decoration: none;
}
a.item:hover { background-image: linear-gradient(var(--hover), var(--hover)); }
.item .t { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ev {
  padding: 3px 6px;
  border-left: 3px solid var(--c, var(--accent));
  background-color: color-mix(in srgb, var(--c, var(--accent)) 14%, var(--surface));
}
.ev.all-day { background-color: color-mix(in srgb, var(--c, var(--accent)) 32%, var(--surface)); }
.ev .time { flex: none; color: var(--fg-2); font-variant-numeric: tabular-nums; }
/* In a day's column or tile, a title gets two lines before it is cut,
   and goes under its time when the two will not fit side by side. */
.cal-week .item { align-items: flex-start; }
.cal-week .ev { flex-wrap: wrap; row-gap: 0; }
.cal-week .ev .t { flex: 1 1 6.5em; }
.cal-week .item .t, .cal-tray .item .t {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  white-space: normal;
  overflow-wrap: anywhere;
}
.cal-week .task .box, .cal-tray .task .box { margin-top: 1px; }
.task { padding: 2px 4px; }
.task .box {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border: 1.6px solid var(--fg-2);
  border-radius: 4px;
}
.task.done .box { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.task.done .t { color: var(--fg-3); text-decoration: line-through; }
.task .due { flex: none; margin-left: auto; color: var(--danger); font-size: 11.5px; }
.task .mail { flex: none; display: inline-flex; margin-left: auto; color: var(--accent); }
.task .due + .mail { margin-left: 4px; }

/* Changing things: a + on each day, a task's box that ticks it, dragging
   to another day, and the editor. */
.day-add { width: 28px; height: 28px; color: var(--fg-2); flex: none; }
.day-head .day-add { margin: -5px -5px -5px auto; }
.mhead { display: flex; align-items: center; }
.mcell .day-add { width: 24px; height: 24px; margin-left: auto; opacity: 0; }
.mcell:hover .day-add, .mcell .day-add:focus-visible { opacity: 1; }
.task-link { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; color: inherit; text-decoration: none; }
.cal-week .task-link, .cal-tray .task-link { align-items: flex-start; }
div.item.task:hover { background-image: linear-gradient(var(--hover), var(--hover)); }
button.box { padding: 0; background: none; color: inherit; cursor: pointer; }
.item.dragging { opacity: .45; }
.drop-here { box-shadow: inset 0 0 0 2px var(--accent); }
.cal-edit-kinds { display: flex; gap: 2px; padding: 3px; border-radius: 20px; background: var(--hover); justify-self: start; }
.cal-edit-kinds .seg[aria-pressed="true"] { background: var(--surface); color: var(--fg); box-shadow: var(--shadow-1); }
.cal-edit-part { display: grid; gap: 14px; }
.cal-edit-part[hidden], .cal-edit .dialog-foot[hidden], .cal-edit .cal-time[hidden] { display: none; }
.cal-edit-row { display: flex; align-items: center; gap: 8px; }
.cal-edit-row .cal-date { flex: 1; min-width: 0; }
.cal-time { width: 6.5em; flex: none; text-align: center; font-variant-numeric: tabular-nums; }
.cal-edit-check { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.cal-edit-where { padding: 4px 0; }
.cal-edit .dialog-body > .note, .cal-edit-part > .note { margin: 0; font-size: 12px; color: var(--fg-3); }
/* How it repeats: Google's menu, and its Custom panel. */
.cal-edit [hidden] { display: none !important; }
.cal-repeat-custom { display: grid; gap: 10px; margin-top: 8px; padding: 12px; border-radius: 12px; background: var(--hover); }
.cal-every { width: 5em; flex: none; text-align: center; }
.cal-days { display: flex; gap: 6px; }
.cal-day-pick {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--fg-2);
  font-weight: 500;
  cursor: pointer;
}
.cal-day-pick[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.cal-ends { display: grid; gap: 6px; }
.cal-ends .cal-edit-check { gap: 8px; }
.cal-ends .text-input { height: 32px; }

/* Month */
.cal-month { flex: 1; display: flex; flex-direction: column; min-height: 0; }
.month-dows { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; padding-bottom: 4px; color: var(--fg-3); font-size: 12px; text-align: center; }
.month-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  grid-template-rows: repeat(var(--rows, 5), minmax(0, 1fr));
  gap: 6px;
  min-height: 0;
}
.mcell {
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 6px 6px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
}
.mcell.other { opacity: .55; }
.mcell.today { padding: 3px 5px 5px; border: 2px solid var(--accent); }
.mday { align-self: flex-start; min-width: 24px; height: 24px; padding: 0 6px; border-radius: 12px; font-size: 12.5px; font-weight: 500; }
.mday:hover { background: var(--hover); }
.mcell.today .mday { background: var(--accent); color: var(--on-accent); }
.item.compact { font-size: 12px; }
.ev.compact { padding: 1px 5px; }
.more { align-self: flex-start; padding: 1px 6px; border-radius: 6px; color: var(--fg-2); font-size: 12px; }
.more:hover { background: var(--hover); }

/* The month on a phone: one grid, lines between the weeks, each day a
   button with a few coloured lines; today's date ringed. */
.cal[data-narrow="true"] .cal-month { flex: none; }
.phone-month .month-dows { gap: 0; padding: 0 0 4px; font-size: 11.5px; }
.phone-month .month-grid {
  grid-template-rows: none;
  grid-auto-rows: minmax(92px, auto);
  gap: 0;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface);
  overflow: hidden;
}
.phone-month .mcell,
.phone-month .mcell.today {
  align-items: stretch;
  gap: 2px;
  padding: 3px 2px 4px;
  border: 0;
  border-top: 1px solid var(--border);
  border-radius: 0;
  background: none;
  color: var(--fg);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.phone-month .mcell:nth-child(-n + 7) { border-top: 0; }
.phone-month .mcell.weekend { background: color-mix(in srgb, var(--surface) 55%, var(--col)); }
.phone-month .mcell:active { background: var(--hover); }
.phone-month .mcell.other { opacity: 1; }
.phone-month .mcell.other > * { opacity: .5; }
.phone-month .mday {
  align-self: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 4px;
  border-radius: 11px;
  font-size: 12px;
}
.phone-month .line {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  padding: 0 3px;
  border-radius: 3px;
  font-size: 10px;
  line-height: 14px;
  background: color-mix(in srgb, var(--c, var(--accent)) 22%, var(--surface));
}
.phone-month .line.all-day { background: color-mix(in srgb, var(--c, var(--accent)) 42%, var(--surface)); }
.phone-month .line.task { background: none; box-shadow: inset 0 0 0 1px var(--border-strong); }
.phone-month .line.done { color: var(--fg-3); text-decoration: line-through; }
.phone-month .more { align-self: flex-start; padding: 0 3px; font-size: 10px; line-height: 14px; }
.phone-month.loading .month-grid { opacity: .5; }
.mini-tile button.mini-head { padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 500; text-align: left; cursor: pointer; }

/* Agenda */
.cal-agenda { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; max-width: 880px; }
.aday { flex: none; display: flex; gap: 16px; padding: 10px 14px; border-radius: 14px; border: 1px solid var(--border); background: var(--surface); }
.aday.today { padding: 9px 13px; border: 2px solid var(--accent); }
.aday-date { flex: none; width: 84px; display: flex; align-items: center; gap: 8px; color: var(--fg); }
.aday-date .dnum { min-width: 1.4em; font-size: 24px; line-height: 1; text-align: right; }
.aday-date .dname { display: flex; flex-direction: column; font-size: 12px; line-height: 1.25; }
.aday-date .mon { opacity: .7; }
.aday .cal-items { flex: 1; gap: 4px; justify-content: center; }
.aday .item { font-size: 13.5px; }
/* The agenda is a list: a dot of the calendar's colour, not a block. */
.aday .ev { padding: 3px 6px; border-left: 0; background: none; }
.aday .ev::before { content: ""; flex: none; width: 10px; height: 10px; margin-right: 4px; border-radius: 50%; background: var(--c, var(--accent)); }
.aday .ev .time { min-width: 7.5em; }
.aday .task { padding-left: 4px; }
.aday .task .mail, .aday .task .due { margin-left: 6px; }
.empty { margin: 0; color: var(--fg-3); font-size: 13px; }
.cal-agenda > .empty { margin: 24px auto; }

/* Narrow: a phone, or a narrow window */
.cal[data-narrow="true"] { padding: 0 12px 16px; overflow-y: auto; }
.cal[data-narrow="true"] .cal-views { display: none; }
.cal[data-narrow="true"] .cal-head { height: 48px; gap: 2px; }
.cal[data-narrow="true"] .cal-title { order: -1; margin: 0 2px 0 0; font-size: 15.5px; font-weight: 500; }
.cal-wk {
  display: inline-block;
  padding: 0 5px;
  border-radius: 6px;
  background: var(--hover);
  color: var(--fg-2);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 20px;
  vertical-align: 2px;
}
.cal[data-narrow="true"] .btn-outline { height: 32px; padding: 0 12px; }
.today-icon { display: none; }
.cal[data-narrow="true"] .cal-today { width: 36px; height: 36px; padding: 0; margin: 0; border: 0; border-radius: 50%; color: var(--fg-2); }
.cal[data-narrow="true"] .cal-today:hover { background: var(--hover); }
.cal[data-narrow="true"] .today-word { display: none; }
.cal[data-narrow="true"] .today-icon { display: inline-flex; position: relative; }
.today-num {
  position: absolute;
  left: 0;
  right: 0;
  top: 10px;
  font-size: 10px;
  font-weight: 700;
  line-height: 10px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.cal[data-narrow="true"] .cal-body { flex: none; flex-direction: column; gap: 10px; }
.cal[data-narrow="true"] .cal-side { display: contents; }
.cal[data-narrow="true"] .cal-mini { display: none; }
.cal[data-narrow="true"] .cal-sources {
  order: 0;
  flex-direction: row;
  gap: 6px;
  padding: 0 0 2px;
  border: 0;
  background: none;
  overflow-x: auto;
  scrollbar-width: none;
}
.cal[data-narrow="true"] .src {
  flex: none;
  gap: 7px;
  height: 32px;
  padding: 0 12px 0 10px;
  border-radius: 16px;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  font-size: 13px;
}
.cal[data-narrow="true"] .src .swatch { width: 10px; height: 10px; }
.cal[data-narrow="true"] .cal-main { order: 1; }
.cal[data-narrow="true"] .cal-tray { order: 2; border-style: dashed; }
.cal[data-narrow="true"] .cal-week {
  flex: none;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(4, auto);
  grid-auto-flow: column;
}
.cal[data-narrow="true"][data-order="across"] .cal-week { grid-template-rows: none; grid-auto-flow: row; }
.cal[data-narrow="true"] .day { min-height: 120px; }
.cal[data-narrow="true"] .cal-week .day .cal-items { overflow: visible; }
.cal[data-narrow="true"] .mini-tile { display: flex; }
.mini-tile .mini-head { margin-bottom: 2px; }
.mini-tile .mini-day { height: 20px; font-size: 11px; }
.mini-tile .mini-dow { font-size: 10px; padding: 0; }

.cal.cal-panel .cal-side { display: none; }
.cal-main > .panel { margin: auto; }
`;

  // ── Dock ─────────────────────────────────────────────────────────────

  const DOCK = `
:host { z-index: 2147482999 !important; }

.dock {
  position: fixed;
  left: 16px;
  bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font);
  font-size: 14px;
  -webkit-font-smoothing: antialiased;
}
.dock.right { left: auto; right: 72px; }
.dock[hidden] { display: none; }
.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  padding: 0 16px 0 12px;
  border-radius: 20px;
  background: var(--surface);
  color: var(--fg);
  box-shadow: var(--shadow-2);
  font-weight: 500;
  white-space: nowrap;
  max-width: 320px;
}
.pill:hover { box-shadow: var(--shadow-3); background-image: linear-gradient(var(--hover), var(--hover)); }
.pill .icon { color: var(--accent); }
.pill.on { background-color: var(--accent-soft); color: var(--on-accent-soft); }
.pill.on .icon { color: inherit; }
.pill .pill-label { overflow: hidden; text-overflow: ellipsis; }
.pill .caret { margin: 0 -6px 0 -2px; color: inherit; }
.pill-compact { padding: 0 14px 0 10px; }
.pill.busy { opacity: .7; }

/* In Gmail's top bar: part of the bar's row, between the search box and
   Gmail's icons. Their own background and a thin outline, rather than none,
   so that they read the same on any theme of Gmail's; icons only when the
   room is short (the open email's button keeps its words). */
:host(.gkb-bar) { display: flex; align-items: center; flex: none; margin: 0 4px 0 12px; }
.dock.top { position: static; gap: 6px; }
.dock.top .pill { box-shadow: inset 0 0 0 1px var(--border); }
.dock.top .pill:hover { box-shadow: inset 0 0 0 1px var(--border-strong); }
.dock.top.compact .pill:not([data-action="thread-menu"]) { width: 40px; padding: 0; justify-content: center; }
.dock.top.compact .pill:not([data-action="thread-menu"]) .pill-label { display: none; }
.dock.top [data-action="thread-menu"] { max-width: 240px; }
`;

  ns.styles = { board: BASE + BOARD + CALENDAR, dock: BASE + DOCK };
})();
