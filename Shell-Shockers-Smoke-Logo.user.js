// ==UserScript==
// @name         Shell Shockers Smoke Logo
// @namespace    https://github.com/Virojet
// @version      1.0.9
// @description  Put your own picture on the smoke of grenade and rocket blasts. The puffs keep the game's shape, size and fade, and only you see it.
// @author       Virojet
// @icon         data:image/png;base64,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
// @license      MIT
// @homepageURL  https://github.com/Virojet/Shell-Shockers-Smoke-Logo
// @supportURL   https://github.com/Virojet/Shell-Shockers-Smoke-Logo/issues
// @downloadURL  https://raw.githubusercontent.com/Virojet/Shell-Shockers-Smoke-Logo/main/Shell-Shockers-Smoke-Logo.user.js
// @updateURL    https://raw.githubusercontent.com/Virojet/Shell-Shockers-Smoke-Logo/main/Shell-Shockers-Smoke-Logo.user.js
// @match        *://*.shellshock.io/*
// @match        *://*.algebra.best/*
// @match        *://*.algebra.monster/*
// @match        *://*.algebra.vip/*
// @match        *://*.biologyclass.club/*
// @match        *://*.combateggs.com/*
// @match        *://*.deadlyegg.com/*
// @match        *://*.deathegg.life/*
// @match        *://*.deathegg.world/*
// @match        *://*.egg.dance/*
// @match        *://*.eggbattle.com/*
// @match        *://*.eggboy.club/*
// @match        *://*.eggboy.me/*
// @match        *://*.eggboy.xyz/*
// @match        *://*.eggcombat.com/*
// @match        *://*.eggfacts.fun/*
// @match        *://*.egggames.best/*
// @match        *://*.egghead.institute/*
// @match        *://*.eggisthenewblack.com/*
// @match        *://*.eggsarecool.com/*
// @match        *://*.eggshock.com/*
// @match        *://*.eggshock.me/*
// @match        *://*.eggshock.net/*
// @match        *://*.eggshooter.best/*
// @match        *://*.eggshooter.com/*
// @match        *://*.eggwarfare.com/*
// @match        *://*.eggwars.io/*
// @match        *://*.geometry.best/*
// @match        *://*.geometry.monster/*
// @match        *://*.geometry.pw/*
// @match        *://*.geometry.report/*
// @match        *://*.hardboiled.life/*
// @match        *://*.hardshell.life/*
// @match        *://*.humanorganising.org/*
// @match        *://*.math.international/*
// @match        *://*.mathactivity.club/*
// @match        *://*.mathactivity.xyz/*
// @match        *://*.mathdrills.info/*
// @match        *://*.mathdrills.life/*
// @match        *://*.mathfun.rocks/*
// @match        *://*.mathgames.world/*
// @match        *://*.mathlete.fun/*
// @match        *://*.mathlete.pro/*
// @match        *://*.overeasy.club/*
// @match        *://*.risenegg.com/*
// @match        *://*.scrambled.best/*
// @match        *://*.scrambled.tech/*
// @match        *://*.scrambled.today/*
// @match        *://*.scrambled.us/*
// @match        *://*.scrambled.world/*
// @match        *://*.shellgame.me/*
// @match        *://*.shellplay.live/*
// @match        *://*.shellshock.guru/*
// @match        *://*.shellshockers.best/*
// @match        *://*.shellshockers.ca/*
// @match        *://*.shellshockers.club/*
// @match        *://*.shellshockers.life/*
// @match        *://*.shellshockers.site/*
// @match        *://*.shellshockers.today/*
// @match        *://*.shellshockers.us/*
// @match        *://*.shellshockers.website/*
// @match        *://*.shellshockers.wiki/*
// @match        *://*.shellshockers.world/*
// @match        *://*.shellshockers.xyz/*
// @match        *://*.shellsocks.com/*
// @match        *://*.softboiled.club/*
// @match        *://*.urbanegger.com/*
// @match        *://*.violentegg.club/*
// @match        *://*.violentegg.fun/*
// @match        *://*.yolk.best/*
// @match        *://*.yolk.life/*
// @match        *://*.yolk.monster/*
// @match        *://*.yolk.quest/*
// @match        *://*.yolk.rocks/*
// @match        *://*.yolk.tech/*
// @match        *://*.yolk.today/*
// @match        *://*.zygote.cafe/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

/* Smoke Logo: your own picture on the smoke of grenade and rocket blasts.

   What you see: Settings > the speaker tab > Smoke Logo. Choose an image, tick the box, press Confirm (the block has its own Confirm, so a short window
   that cuts off the bottom of Settings does not matter). From then on the
   smoke of every grenade and rocket blast on your screen carries your picture. The puffs are exactly the game's: same
   shape, same size, same opacity, same fade, so the smoke hides and reveals exactly what it always did. Only the
   picture painted on the puffs changes, and only on your screen. Other players, the match and the server never know.

   How it works (level L3, a narrow property trap, no code patch): the game draws all its smoke from one shared atlas
   of 128 px cells, and a blast's smoke sprites use cell 144, a grey puff. This script copies that puff into a cell
   nothing uses (240), paints your picture onto the copy with the "source-atop" blend, which never changes the puff's
   alpha (so the silhouette and the opacity stay identical, pixel for pixel), and points the blast's default smoke
   sprites at the copy. To see each blast sprite as the game sets it up, it puts an accessor on the sprite class's
   "animColors" property (found through window.P.scene.spriteManagers). It only looks at smoke, never at fire, and only
   at sprites the game's blast code made (at least 0.5 big, startSize -1, in a 300-sprite pool, not additive, still on
   the default puff cell). Item grenades with their own smoke shape, rocket trails and bullet puffs are left alone.
   While the logo is off, or you have no picture, nothing is hooked.

   Facts it relies on, read from the game's code in October 2026 (not in the guide's VERIFIED list): window.P.scene,
   the smoke and fire sprite managers (300 sprites, cells 128 px, one 2048 px canvas atlas), the sprite properties
   cellIndex, size, startSize, animColors and _manager, the puff on cell 144. If an update changes any of it, nothing
   breaks: the logo just stops showing (status() says why), and the game's smoke stays as it was. It refuses to paint
   a cell that is already in use.

   Your picture: shrunk to 128 px in your browser, kept in this site's localStorage under "ssSmokeLogo", never sent
   anywhere. The only network request is one anonymous install-count hit, once per browser (see the end of the file;
   "ssSmokeLogo-install-counted" remembers it). Settings are per site (shellshock.io and a mirror keep
   separate pictures).

   Next to Better HUD: it hooks no Better HUD code. If a Better HUD build ever has its own Smoke Logo row, this script
   stands down and lets that one run.

   Next to Shellstrike: Shellstrike puts its fixed logo on the same blast smoke, through the same atlas cell (240), so
   only one of them can own it. While Shellstrike is running (window.ssShellstrike.status().running), Shellstrike owns
   it: this script hooks and paints nothing, its Settings cell says why, and status() reports pausedFor "Shellstrike".
   That holds whichever script loads first. A Mod Menu switch is acted on at once (before Shellstrike's artwork has
   loaded, so its check of the cell finds it empty); anything else within a second. Use one smoke-logo mod at a time.

   window.ssSmokeLogo: version, settings(), set({ enabled, image }), status(). */
(() => {
  "use strict";
  if (window.ssSmokeLogo) return;   // already running: Tampermonkey and the Mod Menu both started it

  const VERSION = "1.0.9";
  const STORE = "ssSmokeLogo";
  // The game's particle atlas, as read from its code: one 2048 px canvas of 16 x 16 cells, 128 px each.
  const ATLAS = 2048, CELL = 128;
  const PUFF = 144;   // the grey puff every blast's default smoke sprite uses (cellMin 16 + 128)
  const LOGO = 240;   // the last row of the atlas, which nothing draws in (checked before the first paint)
  const SHOW = 0.78;  // how much of the cell the picture fills, so it stays inside the puff's soft edge
  const MIN_SIZE = 0.45;   // blast smoke is 0.5 to 1.5 big; rocket trails and puffs are 0.4
  const POOL = 300;   // sprites in the game's smoke and fire pools
  const ADDITIVE = 1; // Babylon's ALPHA_ADD: the fire pool
  const DEFAULTS = Object.freeze({ enabled: false, image: "" });
  // Bound now, at document-start: the game may wrap console later.
  const warn = console.warn.bind(console, "[Smoke Logo]");
  const warned = new Set();
  const once = (tag, ...a) => { if (!warned.has(tag)) { warned.add(tag); warn(...a); } };

  /* ---- Saved settings ---- */
  // Everything from storage, from the controls, or from set() goes through clean(), so a damaged or old save can't
  // break the mod. A picture is a PNG data URL under 200 KB; "on" only counts with a picture.
  const IMAGE = /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/;
  function clean(s) {
    const ok = !!s && typeof s === "object";
    const image = ok && typeof s.image === "string" && s.image.length <= 200000 && IMAGE.test(s.image) ? s.image : DEFAULTS.image;
    return { enabled: ok && s.enabled === true && !!image, image };
  }
  let saved;
  try { saved = clean(JSON.parse(localStorage.getItem(STORE))); } catch { saved = clean(null); }
  function save(s) {
    const before = saved.image;
    saved = clean(s);
    try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch { once("storage", "Browser storage is blocked or full: the logo is kept for this visit only."); }
    if (saved.image !== before) loadImage(); else tick();
  }

  /* ---- The picture ---- */
  let logoImg = null, logoVer = 0;
  const wanted = () => saved.enabled && !!logoImg;
  function loadImage() {
    const data = saved.image;
    logoImg = null; logoVer++;
    if (!data) { tick(); return; }
    const im = new Image();
    im.onload = () => { if (saved.image === data) { logoImg = im; logoVer++; tick(); repaint(); } };
    im.onerror = () => once("image", "The saved picture could not be read.");
    im.src = data;
  }

  /* ---- The logo cell ---- */
  const painted = new WeakMap();   // atlas texture -> the picture version drawn into its logo cell
  const refused = new WeakSet();   // atlas textures this script will not touch (changed game)
  const cellAt = c => [(c % 16) * CELL, (15 - Math.floor(c / 16)) * CELL];   // the canvas is stored upside down: cell c sits in row 15 - floor(c / 16) from the top
  let blocked = "";
  // why: shown in the Settings cell and in status(); hint: the likely cause, for the console.
  const refuse = (tex, why, hint) => { refused.add(tex); blocked = why; once("atlas", "Not painting the smoke logo: " + why + " (" + (hint || "the game may have changed") + ")."); refresh(); return false; };

  // m: a smoke sprite manager. The game's puff with the picture on it goes into the logo cell; source-atop keeps the
  // puff's alpha exactly, so the silhouette and opacity are the game's.
  function paintCell(m) {
    const tex = m && m.texture;
    if (!tex || refused.has(tex)) return false;
    if (painted.get(tex) === logoVer) return true;
    try {
      const ctx = tex.getContext && tex.getContext();
      if (!ctx || !logoImg) return false;
      if (!ctx.canvas || ctx.canvas.width !== ATLAS || ctx.canvas.height !== ATLAS || m.cellWidth !== CELL || m.cellHeight !== CELL) return refuse(tex, "the particle atlas is not the size it expects");
      const [px, py] = cellAt(PUFF), [lx, ly] = cellAt(LOGO);
      if (!painted.has(tex)) {   // first time on this atlas: the cell has to be empty
        const d = ctx.getImageData(lx, ly, CELL, CELL).data;
        for (let i = 3; i < d.length; i += 4) if (d[i]) return refuse(tex, "its smoke cell is in use", "another smoke-logo mod may be drawing there; use one at a time");
      }
      const t = document.createElement("canvas");
      t.width = t.height = CELL;
      const c = t.getContext("2d");
      c.putImageData(ctx.getImageData(px, py, CELL, CELL), 0, 0);
      c.globalCompositeOperation = "source-atop";
      const k = CELL * SHOW, o = (CELL - k) / 2;
      c.translate(0, CELL); c.scale(1, -1);   // upside down, like the atlas canvas
      c.drawImage(logoImg, o, o, k, k);
      ctx.clearRect(lx, ly, CELL, CELL);
      ctx.drawImage(t, lx, ly);
      tex.update();
      painted.set(tex, logoVer);
      return true;
    } catch (err) { refused.add(tex); blocked = "painting failed"; once("paint", err); return false; }
  }
  const pools = () => {
    const sc = window.P && window.P.scene, ms = sc && sc.spriteManagers;
    return ms ? ms.filter(m => m && m.sprites && m.sprites.length === POOL) : [];
  };
  const smokePools = () => pools().filter(m => m.blendMode !== ADDITIVE);
  function repaint() { if (hooked) for (const m of smokePools()) paintCell(m); }   // a new picture shows on live smoke at once
  function unlogo() { for (const m of pools()) for (const s of m.sprites) if (s.cellIndex === LOGO) s.cellIndex = PUFF; }
  function clearCells() {
    for (const m of smokePools()) {
      const tex = m.texture;
      if (!painted.has(tex)) continue;
      try { const [lx, ly] = cellAt(LOGO); tex.getContext().clearRect(lx, ly, CELL, CELL); tex.update(); } catch { /* the atlas is gone */ }
      painted.delete(tex);
    }
  }

  /* ---- The sprite hook ---- */
  const STORE_SYM = Symbol.for("ssSmokeLogo.value");   // where the accessor keeps a sprite's gradient
  let chain = null;     // the accessor this script put on the sprite class: { proto, get, set, state, prev }
  let hooked = false;   // the accessor is installed and switched on

  // Called after the game gave a sprite its gradient. It sets size and startSize before animColors, so they are final here.
  function redirect(sprite, v) {
    if (!Array.isArray(v) || !v.length || !(sprite.size > MIN_SIZE) || !(sprite.startSize < 0) || sprite.cellIndex !== PUFF) return;
    const m = sprite._manager;
    if (!m || !m.sprites || m.sprites.length !== POOL || m.blendMode === ADDITIVE) return;
    if (paintCell(m)) sprite.cellIndex = LOGO;
  }
  const accessorOf = proto => Object.getOwnPropertyDescriptor(proto, "animColors");
  // Is our setter still reached when the game assigns a gradient? Another mod may have wrapped it (still reached), or
  // replaced the accessor (not reached). A throwaway object with the sprite class as its prototype finds out.
  function inChain(c) {
    c.state.seen = false;
    try { Object.create(c.proto).animColors = null; } catch { return false; }
    return c.state.seen;
  }
  // The sprite class of the current scene, or null while there is no scene (or no sprites) yet.
  function spriteProto() {
    const sc = window.P && window.P.scene, ms = sc && sc.spriteManagers;
    const mg = ms && ms.find(m => m && m.sprites && m.sprites.length);
    const proto = mg && Object.getPrototypeOf(mg.sprites[0]);
    return proto && proto !== Object.prototype ? proto : null;
  }
  function hook() {
    const proto = spriteProto();
    if (!proto) return false;
    const ms = window.P.scene.spriteManagers;
    if (chain && chain.proto !== proto) { dropChain(chain); chain = null; hooked = false; }
    // Taken out earlier but wrapped by another mod since, so it is still in the chain: switch it back on, don't stack another.
    if (chain && chain.proto === proto && inChain(chain)) { chain.state.live = true; hooked = true; return true; }
    // Another mod may already have an accessor here (Better HUD's Explosion Color): call it, so both keep working.
    const cur = accessorOf(proto);
    const prev = cur && (cur.get || cur.set) ? cur : null;
    const state = { live: true, seen: false };
    const get = function () { return prev && prev.get ? prev.get.call(this) : this[STORE_SYM]; };
    const set = function (v) {
      state.seen = true;
      if (prev && prev.set) prev.set.call(this, v); else this[STORE_SYM] = v;
      if (state.live && running) { try { redirect(this, v); } catch (err) { once("redirect", err); } }
    };
    try { Object.defineProperty(proto, "animColors", { configurable: true, enumerable: true, get, set }); } catch (err) { once("hook", err); return false; }
    chain = { proto, get, set, state, prev };
    hooked = true;
    // Sprites that already hold the value as their own property would hide the accessor: move it behind it. Values kept
    // by an earlier accessor of ours that another mod then replaced are handed to the new one the same way.
    for (const m of ms) for (const s of (m.sprites || [])) {
      if (Object.prototype.hasOwnProperty.call(s, "animColors")) { const v = s.animColors; delete s.animColors; s.animColors = v; }
      if (Object.prototype.hasOwnProperty.call(s, STORE_SYM)) { const v = s[STORE_SYM]; delete s[STORE_SYM]; s.animColors = v; }
    }
    return true;
  }
  // Switches our accessor off and, when it is still the top one, puts back what was there before. Returns true when it is gone.
  function dropChain(c) {
    c.state.live = false;   // if another mod wrapped ours since, ours stays in the chain and does nothing
    const cur = accessorOf(c.proto);
    if (!cur || cur.set !== c.set) return false;
    if (c.prev) { try { Object.defineProperty(c.proto, "animColors", c.prev); } catch { return false; } return true; }
    try { delete c.proto.animColors; } catch { return false; }
    const sc = window.P && window.P.scene;
    for (const m of (sc && sc.spriteManagers) || []) for (const s of (m.sprites || [])) {
      if (Object.prototype.hasOwnProperty.call(s, STORE_SYM)) { const v = s[STORE_SYM]; delete s[STORE_SYM]; s.animColors = v; }
    }
    return true;
  }
  function unhook() {
    if (!hooked) return;
    hooked = false;
    unlogo();
    clearCells();
    if (dropChain(chain)) chain = null;
  }

  /* ---- Settings > the speaker tab > Smoke Logo ---- */
  const CELL_ID = "ss-smoke-logo-cell";
  // The cell is kept short: it spans the grid's width, the heading and the tick box share a line, and the picture and the
  // buttons share another. Other mods add cells to this tab too, and a Settings popup taller than the window pushes the
  // game's Confirm button out of reach (the popup is centred, so it is cut off at the top and at the bottom). So, as with
  // Gun Sounds, the popup is held to 88% of the window's height and scrolls. The cell also has a Confirm of its own, so
  // keeping a change never depends on scrolling to the bottom of the popup.
  const CSS = `
#settingsPopup:has(#${CELL_ID}) { max-height: 88vh; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
#${CELL_ID} { min-width: 0; grid-column: 1 / -1; }
#settings_misc.settings-columns > .f_col:has(> #ss-kill-sounds, > #ss-smoke-logo-cell) { grid-row: span 2; }   /* Language's column: down both rows, so the middle column keeps no gap */
#settings_misc.settings-columns:has(> .f_col > #ss-kill-sounds, > .f_col > #ss-smoke-logo-cell) { grid-template-rows: auto 1fr; }   /* its extra height goes under Prevent Accidental Game Close */
#settings_misc.settings-columns #${CELL_ID} { grid-column: auto; }
#settings_misc.settings-tab-hidden #${CELL_ID} { display: none; }   /* 1.2 keeps hidden tabs in the layout: this cell mustn't make the other tabs taller */
#${CELL_ID} .sssl-head { display: flex; flex-wrap: wrap; align-items: center; column-gap: 1em; }
#${CELL_ID} .sssl-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5em; margin-top: 0.3em; }
#${CELL_ID} .ss_button, #${CELL_ID} label { flex: none; }
#${CELL_ID} .sssl-preview { flex: none; box-sizing: border-box; width: 3em; height: 3em; border-radius: 0.4em; overflow: hidden; display: flex; align-items: center; justify-content: center;
  border: 0.12em solid var(--ss-blue3, #04a2d1); background: #8d99a3 conic-gradient(#aab4bc 25%, #8d99a3 0 50%, #aab4bc 0 75%, #8d99a3 0) 0 0 / 1.1em 1.1em; }
#${CELL_ID} .sssl-preview img { display: block; width: 100%; height: 100%; object-fit: contain; }
#${CELL_ID} .sssl-preview img[hidden], #${CELL_ID} .sssl-empty[hidden], #${CELL_ID} .sssl-confirm[hidden], #${CELL_ID} .sssl-note:empty { display: none; }
#${CELL_ID} .sssl-empty { text-align: center; padding: 0.1em; font-size: 0.8em; line-height: 1.1; color: var(--ss-blue5, #0a4a63); }
#${CELL_ID} .sssl-note { flex: 1 1 12em; min-width: 0; margin: 0; font-size: 0.9em; }
#${CELL_ID} .sssl-note.sssl-bad { color: var(--ss-red, #d15354); }
#${CELL_ID}.sssl-paused .sssl-note { flex-basis: 100%; font-weight: bold; }`;
  let ui = null, pending = null;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  let soundSeq = 0;
  function sound(name) {
    try {
      const bawk = window.BAWK;
      if (!bawk || typeof bawk.play !== "function") return;
      if (bawk.sounds && !Object.prototype.hasOwnProperty.call(bawk.sounds, name)) return;
      const ctx = bawk.audioCtx;
      if (ctx && (ctx.state === "suspended" || ctx.state === "interrupted")) {
        const at = performance.now(), seq = ++soundSeq;
        if (typeof bawk.resume === "function") {
          try { bawk.resume(); } catch { /* ignore */ }
        }
        Promise.resolve(typeof ctx.resume === "function" ? ctx.resume() : null).then(() => {
          if (seq === soundSeq && ctx.state === "running" && performance.now() - at <= 400) {
            try { bawk.play(name); } catch { /* sounds aren't ready */ }
          }
        }).catch(() => {});
        return;
      }
      soundSeq++;
      bawk.play(name);
    } catch { /* sounds aren't ready */ }
  }
  // Is there anything in the controls that is not saved yet?
  const changed = () => !!pending && (pending.image !== saved.image || pending.enabled !== saved.enabled);
  // The one short line next to the buttons: what went wrong (red), what was done, or what to press next. It is empty the rest
  // of the time and then takes no room.
  function say(text, ok) {
    if (!ui) return;
    clearTimeout(say.t);
    ui.msg = text ? { text, ok: !!ok } : null;
    if (text) say.t = setTimeout(() => { if (ui) { ui.msg = null; refresh(); } }, ok ? 3000 : 5000);
    refresh();
  }
  function injectUI() {
    // 1.2: the speaker tab is itself the grid (three columns); before 1.2 it held one.
    const grid = document.querySelector("#settings_misc.settings-columns") || document.querySelector("#settings_misc > .display-grid");
    if (!grid) return;
    if (ui) removeUI();
    const cell = el("div", "f_col");
    cell.id = CELL_ID;
    const on = el("input");
    on.type = "checkbox";
    const onLabel = el("label", "ss_checkbox label", "Show on grenade smoke ");
    onLabel.title = "Puts your picture on the smoke of grenade and rocket blasts, on your screen only. The puffs keep the game's shape, size, opacity and fade.";
    onLabel.append(on, el("span", "checkmark"));
    const head = el("div", "sssl-head");
    head.append(el("h3", "margin-bottom-none h-short", "Smoke Logo"), onLabel);
    const img = el("img");
    img.alt = "Your smoke logo";
    const empty = el("span", "sssl-empty text_blue4", "None");
    const preview = el("div", "sssl-preview");
    preview.append(img, empty);
    const pick = el("button", "ss_button btn_blue bevel_blue btn_sm", "Choose image");
    pick.type = "button";
    pick.title = "Pick a picture from this computer. It is shrunk to 128 px and kept in this browser only.";
    const remove = el("button", "ss_button btn_red bevel_red btn_sm", "Remove");
    remove.type = "button";
    remove.title = "Forget the picture.";
    const confirm = el("button", "ss_button btn_green bevel_green btn_sm sssl-confirm", "Confirm");
    confirm.type = "button";
    confirm.hidden = true;
    confirm.title = "Keep these Smoke Logo changes now. The game's own Confirm at the bottom of Settings does the same.";
    const file = el("input");
    Object.assign(file, { type: "file", accept: "image/*", hidden: true });
    const note = el("p", "text_blue4 sssl-note");
    note.setAttribute("role", "status");
    const row = el("div", "sssl-row");
    row.append(preview, pick, remove, confirm, note);
    cell.append(head, row, file);
    // In 1.2 it goes in Language's column, under Kill Sounds if that's there (keepBelowKillSounds keeps it below);
    // before 1.2 it took the whole row at the end.
    const language = grid.matches(".settings-columns") && grid.querySelector(":scope > .f_col > #pickLanguage");
    (language ? language.parentNode : grid).append(cell);

    if (!document.getElementById(CELL_ID + "-style")) {
      const style = el("style", null, CSS);
      style.id = CELL_ID + "-style";
      (document.head || document.documentElement).append(style);
    }

    on.addEventListener("change", () => { sound("ui_onchange"); pending.enabled = on.checked && !!pending.image; refresh(); });
    pick.addEventListener("click", () => { sound("ui_click"); file.click(); });
    remove.addEventListener("click", () => { sound("ui_click"); pending.image = ""; pending.enabled = false; say(""); refresh(); });
    confirm.addEventListener("click", () => { sound("ui_click"); keep(); });
    file.addEventListener("change", () => { take(file.files && file.files[0]); file.value = ""; });

    // The popup opening or closing puts the saved settings back in the controls, so a change only stays if Confirm
    // saved it (Cancel, the X and Esc all leave things as they were).
    const me = { cell, on, img, empty, pick, remove, confirm, note, msg: null, io: null, shown: null };
    me.io = new IntersectionObserver(entries => {
      const shown = entries[entries.length - 1].isIntersecting;
      if (ui !== me || shown === me.shown) return;
      me.shown = shown;
      revert({ ...saved });
    });
    me.io.observe(cell.closest("#settings") || grid);
    ui = me;
    revert({ ...saved });
  }
  function removeUI() {
    if (!ui) return;
    ui.io.disconnect();
    ui.cell.remove();
    document.getElementById(CELL_ID + "-style")?.remove();
    clearTimeout(say.t);
    ui = null;
  }
  function revert(to) {
    pending = clean(to);
    say("");
    refresh();
  }
  function refresh() {
    if (!ui) return;
    const p = pending || saved, dirty = changed(), m = ui.msg;
    ui.on.checked = p.enabled;
    ui.on.disabled = !p.image;
    ui.remove.disabled = !p.image;
    ui.img.hidden = !p.image;
    ui.empty.hidden = !!p.image;
    if (!p.image) ui.img.removeAttribute("src"); else if (ui.img.getAttribute("src") !== p.image) ui.img.src = p.image;
    ui.confirm.hidden = !dirty;
    const why = pausedNote();
    ui.note.textContent = m ? m.text : dirty ? (p.image ? "Press Confirm to keep this." : "Press Confirm to remove it.") : why;
    ui.note.classList.toggle("sssl-bad", m ? !m.ok : !dirty && !!why && !yielding);
    ui.cell.classList.toggle("sssl-paused", yielding);
  }
  // The cell's own Confirm: keeps what is in the controls right now, the same as the game's Confirm does through onClick().
  function keep() {
    if (!ui || !changed()) return;
    save(pending);
    revert({ ...saved });
    say("Saved.", true);
  }

  // A picked file becomes a 128 px square PNG: the whole picture, with transparent margins, kept in pending until Confirm.
  function take(f) {
    if (!f) return;
    if (!/^image\//.test(f.type) || f.size > 8e6) return say("Pick an image file under 8 MB.");
    const use = src => {
      const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
      if (!w || !h) throw new Error("empty image");
      const c = document.createElement("canvas");
      c.width = c.height = CELL;
      const k = Math.min(CELL / w, CELL / h);
      c.getContext("2d").drawImage(src, (CELL - w * k) / 2, (CELL - h * k) / 2, w * k, h * k);
      const data = c.toDataURL("image/png");
      if (!pending || !clean({ image: data }).image) throw new Error("image too big");
      pending.image = data;
      pending.enabled = true;
      say("");
      refresh();
    };
    const bad = e => say(e && e.message === "image too big" ? "That image is too detailed. Try a simpler one." : "Could not use that image.");
    const viaReader = () => {
      const r = new FileReader();
      r.onload = () => { const im = new Image(); im.onload = () => { try { use(im); } catch (e) { bad(e); } }; im.onerror = () => bad(); im.src = r.result; };
      r.onerror = () => bad();
      r.readAsDataURL(f);
    };
    if (typeof createImageBitmap === "function") createImageBitmap(f).then(b => { try { use(b); } catch (e) { bad(e); } finally { b.close && b.close(); } }, viaReader);
    else viaReader();
  }

  // The game's Confirm, Reset to Defaults and Cancel buttons, under the tabs.
  function onClick(e) {
    if (!ui || !pending) return;
    const b = e.target instanceof Element && e.target.closest("#settings .grid-column-3-eq > button");
    if (!b || b.classList.contains("ss_bigtab")) return;
    if (b.classList.contains("btn_green")) save(pending);
    else if (b.classList.contains("btn_yolk")) revert({ image: saved.image, enabled: false });
    else if (b.classList.contains("btn_red")) revert({ ...saved });
  }

  // For the Mod Menu's shortcut: opens Settings on the speaker tab, where the Smoke Logo cell is.
  function openSettings() {
    const app = window.vueApp;
    if (!running || standDown || !app || typeof app.showSettingsPopup !== "function") return false;
    try {
      app.showSettingsPopup();
      const tab = document.getElementById("misc_button");
      if (tab) tab.click();
      else if (typeof app.onSettingsPopupSwitchTabMisc === "function") app.onSettingsPopupSwitchTabMisc();
    } catch (err) { warn(err); return false; }
    tick();
    return true;
  }

  /* ---- On and off ---- */
  let running = false, timer = 0, standDown = false, yielding = false;
  // A Better HUD build with its own Smoke Logo row (it would use the same atlas cell): let that one run.
  const betterHudHasLogo = () => typeof window.__ssbSmokeLogoRow === "function";
  // Shellstrike puts its own logo on the same smoke through the same cell. While it runs it owns the cell, whichever
  // script loaded first, and this one waits (its settings still work and are kept for later).
  const shellstrikeOn = () => { try { const s = window.ssShellstrike; return !!(s && typeof s.status === "function" && s.status().running); } catch { return false; } };
  const YIELD_NOTE = "Paused: Shellstrike is on and puts its own logo on the same smoke. Use one smoke-logo mod at a time: turn Shellstrike off in the Mod Menu or Tampermonkey to show your picture.";
  const pausedNote = () => yielding ? YIELD_NOTE : blocked && saved.enabled ? "Your picture can't show: " + blocked + "." : "";
  // Every second: hook the sprite class while a logo is wanted (again, if it was replaced or removed), take the hook out
  // while it is not, and put the settings cell back if Vue removed it.
  function tick() {
    if (!running) return;
    if (!standDown && betterHudHasLogo()) {
      standDown = true;
      unhook(); removeUI();
      try { window.ssModMenu?.unregister?.("smoke-logo"); } catch { /* no Mod Menu */ }
      once("standdown", "Better HUD has its own Smoke Logo: standing down.");
    }
    if (standDown) return;
    const other = shellstrikeOn();
    if (other !== yielding) {
      yielding = other;
      if (other) { unhook(); blocked = ""; }   // its cell is Shellstrike's now; a later refusal is about a new atlas
      refresh();
    }
    if (yielding) { if (!ui || !ui.cell.isConnected) injectUI(); else keepBelowKillSounds(); return; }
    if (wanted()) { if (!hooked || !inChain(chain) || (spriteProto() || chain.proto) !== chain.proto) { hooked = false; hook(); } } else if (hooked) unhook();
    if (!ui || !ui.cell.isConnected) injectUI();
    else keepBelowKillSounds();
  }
  // Kill Sounds takes one column, beside Language; this cell takes the whole row. A Kill Sounds from before 1.2.3 adds
  // itself at the end, so if it came in after this cell it would sit below it and leave a gap beside Language. Then this
  // cell moves to the end, under it.
  function keepBelowKillSounds() {
    const kill = document.getElementById("ss-kill-sounds");
    if (kill && kill.parentNode === ui.cell.parentNode && ui.cell.compareDocumentPosition(kill) & Node.DOCUMENT_POSITION_FOLLOWING) {
      ui.cell.parentNode.append(ui.cell);
    }
  }
  function start() {
    if (running) return;
    running = true;
    document.addEventListener("click", onClick, true);
    window.addEventListener("ssmodmenu:change", tick);   // Shellstrike switched in the Mod Menu: act before it loads its artwork
    if (saved.image && !logoImg) loadImage();
    tick();
    timer = setInterval(tick, 1000);
  }
  function stop() {
    if (!running) return;
    running = false;
    clearInterval(timer);
    document.removeEventListener("click", onClick, true);
    window.removeEventListener("ssmodmenu:change", tick);
    unhook();
    yielding = false;
    removeUI();
    logoImg = null;
  }

  window.ssSmokeLogo = {
    version: VERSION,
    settings: () => ({ ...saved }),
    set(s) {
      const next = { ...saved, ...s };
      if (s && s.image && !clean({ image: s.image }).image) next.image = saved.image;   // a bad picture is ignored, the old one stays
      save(next);
      if (ui) revert({ ...saved });
      return { ...saved };
    },
    // owner: this script gets the smoke cell when it wants it; pausedFor / reason: who has it instead, and why.
    status: () => ({ running, standDown, enabled: saved.enabled, hasImage: !!saved.image, logoReady: !!logoImg, hooked: hooked && inChain(chain), blocked, settingsShown: !!ui && ui.cell.isConnected,
      owner: running && !standDown && !yielding, pausedFor: standDown ? "Better HUD" : yielding ? "Shellstrike" : "",
      reason: standDown ? "Better HUD has its own Smoke Logo row." : yielding ? YIELD_NOTE : blocked ? "Your picture can't show: " + blocked + "." : "" }),
  };

  start();
  // The Mod Menu (if it's installed) lists it with an on/off switch and a shortcut to these settings.
  (window.ssModMenuQueue = window.ssModMenuQueue || []).push({
    id: "smoke-logo", name: "Smoke Logo", version: VERSION, group: "mod",
    description: "Your own picture on the smoke of grenade and rocket blasts, on your screen only.",
    enable: start, disable: stop, openSettings,
  });

  // Install count for the README badge: one anonymous hit to a public counter (Abacus), once per browser.
  // Nothing about you, your picture or your settings is sent.
  (function installCount() {
    const KEY = "ssSmokeLogo-install-counted";
    try { if (localStorage.getItem(KEY)) return; } catch { return; }
    setTimeout(() => {
      fetch("https://abacus.jasoncameron.dev/hit/virojet-smoke-logo/installs", { credentials: "omit", referrerPolicy: "no-referrer" })
        .then(r => { if (r.ok) try { localStorage.setItem(KEY, "1"); } catch {} })
        .catch(() => {});
    }, 8000);
  })();
})();
