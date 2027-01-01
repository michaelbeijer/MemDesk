// ─────────────────────────────────────────────────────────────────────
// Shared namespace
//
// Content scripts are classic scripts that all run in one isolated world.
// Two files that each declared a top-level `const` of the same name would
// collide, so every file wraps itself in an IIFE and hangs what it exports
// off this one object instead. The service worker and the options page
// load the same files and see the same shape.
//
// APP_NAME is the only place the display name lives in code. Nothing
// internal - the namespace, storage keys, CSS classes, element ids - is
// derived from it, so a rename never has to touch stored data. The README
// lists every spot that does carry the name.
// ─────────────────────────────────────────────────────────────────────

(function () {
  'use strict';

  const ns = (globalThis.gkb = globalThis.gkb || {});

  const APP_NAME = 'MemDesk';
  // Shown in the logo's menu. The same as manifest.json's (a test says so),
  // for the phone app too, which has no manifest to read it from.
  const APP_VERSION = '0.48.0';

  // ── Storage keys ─────────────────────────────────────────────────────
  //
  // Keyed by lower-cased account email, because a Gmail tab at /u/1/ is a
  // different mailbox with different labels, and one person's column
  // layout must not leak into another account's board.

  const KEYS = {
    clientId: 'clientId',                        // storage.sync
    dockPlace: 'dockPlace',                      // storage.sync: where the buttons sit in Gmail (dock.js)
    columns: email => `columns:${String(email).toLowerCase()}`, // storage.sync
    order: email => `order:${String(email).toLowerCase()}`,     // storage.local
    // Card edits get one key per card rather than one map per account:
    // sync caps each item at 8 KB, which a single map would outgrow after
    // a few dozen notes, while the 512-item cap leaves room for hundreds.
    cardPrefix: email => `card:${String(email).toLowerCase()}:`,                  // storage.sync
    card: (email, threadId) => `card:${String(email).toLowerCase()}:${threadId}`, // storage.sync
    notes: email => `notes:${String(email).toLowerCase()}`,     // storage.sync: { label, labelId }
    view: 'view',                                // storage.local: 'board' | 'notes'
    theme: 'theme',                              // storage.local: the theme picked on this device (board.js)
    compact: 'compactCards',                     // storage.local: true for compact cards on this device (board.js)
    background: 'boardBackground',               // storage.local: the board's background picture on this device, a JPEG data: URL (board.js)
    pref: (email, name) => `pref:${String(email).toLowerCase()}:${name}`, // storage.local: the notes' small preferences
    token: email => `token:${String(email).toLowerCase()}`,     // storage.session
    calendarToken: email => `ctoken:${String(email).toLowerCase()}`, // storage.session: the calendar's own sign-in
    gmailTabs: 'gmailTabs',                      // storage.session
    licence: 'licence',                          // storage.sync: the trial and the licence key (licenceLogic)
  };

  // Element ids for the two shadow hosts. Short and namespaced rather than
  // branded, so they survive a rename and are unlikely to clash with Gmail.
  const HOST_IDS = {
    board: 'gkb-board-host',
    dock: 'gkb-dock-host',
    bar: 'gkb-bar-host',     // the dock's buttons, in Gmail's top bar
  };

  // The publisher's own OAuth client, for the build that goes to the
  // Chrome Web Store: with it, a user just clicks "Connect Gmail" and needs
  // no Google Cloud project of their own. Empty here, on purpose:
  // tools/package-extension.mjs writes it into the store build only, so a
  // copy loaded from this repository (or a fork) brings its own client,
  // as SETUP.md describes, rather than using up the publisher's quota of
  // users. A client ID saved on the setup page always wins.
  const BUILT_IN_CLIENT_ID = '';

  // The Lemon Squeezy store that sells licences, and where to buy one.
  // 0 while the app is in preview: free for everyone, no trial, and
  // nothing asked of Lemon Squeezy. Set it when licences go on sale (and
  // publish the notice that ends the preview licence - see LICENSE).
  const LICENCE_STORE_ID = 0;
  const LICENCE_BUY_URL = 'https://memdesk.app/#get';

  ns.APP_NAME = APP_NAME;
  ns.LICENCE_STORE_ID = LICENCE_STORE_ID;
  ns.LICENCE_BUY_URL = LICENCE_BUY_URL;
  ns.APP_VERSION = APP_VERSION;
  ns.BUILT_IN_CLIENT_ID = BUILT_IN_CLIENT_ID;
  ns.KEYS = KEYS;
  ns.HOST_IDS = HOST_IDS;

  if (typeof module === 'object' && module.exports) {
    module.exports = { APP_NAME, APP_VERSION, KEYS, HOST_IDS, LICENCE_STORE_ID, LICENCE_BUY_URL };
  }
})();
