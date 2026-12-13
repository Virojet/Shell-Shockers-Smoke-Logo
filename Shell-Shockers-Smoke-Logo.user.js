// ==UserScript==
// @name         Shell Shockers Smoke Logo
// @namespace    https://github.com/Virojet
// @version      1.0.11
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

   Since Shell Shockers 1.1, matches use WebGL2 in a worker or on the page. This mod wraps the
   browser's Worker and WebGL methods (L2) and adds a color blend to the particle shaders at link
   time. It never changes the game's JavaScript, WebAssembly, smoke texture or particle data.

   Your picture: shrunk to 128 px in your browser, kept in this site's localStorage under "ssSmokeLogo", never sent
   anywhere. The only network request is one anonymous install-count hit, once per browser (see the end of the file;
   "ssSmokeLogo-install-counted" remembers it). Settings are per site (shellshock.io and a mirror keep
   separate pictures).

   Next to Better HUD: it hooks no Better HUD code. If a Better HUD build ever has its own Smoke Logo row, this script
   stands down and lets that one run.

   Next to Shellstrike: while its mod is running we pause to avoid drawing two logos at once.

   window.ssSmokeLogo: version, settings(), set({ enabled, image }), status(). */
(() => {
  "use strict";
  if (window.ssSmokeLogo) return;   // already running: Tampermonkey and the Mod Menu both started it

  const VERSION = "1.0.11";
  const STORE = "ssSmokeLogo";
  const CELL = 128;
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
  let logoVer = 0;
  const wanted = () => saved.enabled && !!imagePixels;
  function loadImage() {
    const version = ++logoVer;
    imagePixels = null;
    tick();
    if (!running || !saved.image) return;
    const im = new Image();
    const bad = () => {
      if (version !== logoVer) return;
      once("image", "The saved picture could not be read.");
      say("Could not read this picture. Choose another image.");
    };
    im.onerror = bad;
    im.onload = () => {
      if (!running || version !== logoVer) return;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = CELL;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(im, 0, 0, CELL, CELL);
        imagePixels = new Uint8Array(ctx.getImageData(0, 0, CELL, CELL).data.buffer);
        tick();
      } catch { bad(); }
    };
    im.src = saved.image;
  }

  /* ---- Shell Shockers 1.2 particle renderer ---- */
  // This function also runs in the game's module worker. Keep it self-contained. Only the game canvas
  // gets a link hook. No changes to the atlas, the particle buffer, the game scripts or WebAssembly.
  function renderer(report, worker) {
    const proto = globalThis.WebGL2RenderingContext?.prototype;
    if (!proto) return null;
    const tag = Symbol.for("ssSmokeLogo.wrapper");
    const programs = new WeakMap();
    let live = true, pixels = null, active = null, linked = false;
    function failed(reason) {
      if (!live) return;
      report(reason);
      release();
    }

    // Keep another mod's wrapper intact, even if it wrapped us after installation.
    function wrap(obj, name, make) {
      const original = obj[name], own = Object.getOwnPropertyDescriptor(obj, name);
      const state = { live: true, original };
      const fn = make(original, state);
      fn[tag] = state;
      obj[name] = fn;
      return () => {
        state.live = false;
        if (obj[name] !== fn) return;
        if (own) Object.defineProperty(obj, name, own);
        else delete obj[name];
      };
    }

    // In 1.2 default blast smoke is cell 16, width 0.5–1.5, normal alpha blend. Fire is additive,
    // trails are 0.4, wall puffs are smaller than 0.5 and special smoke uses different cells.
    // Insert next to the original assignments so Better HUD's outer main() can stay in place.
    function decorate(vs, fs) {
      const vertex = /\bvColor\s*=\s*color\s*;/g;
      const fragment = /\bvec4\s+(\w+)\s*=\s*texture\(\s*atlas\s*,\s*vUV\s*\)\s*\*\s*vColor\s*;/g;
      const vDecl = /\bout\s+vec4\s+vColor\s*;/g, fDecl = /\bin\s+vec4\s+vColor\s*;/g;
      if (!/\bin\s+vec4\s+posWidth\s*;/.test(vs) || !/\bin\s+vec4\s+heightAngleCell\s*;/.test(vs) ||
          !/\bin\s+vec2\s+corner\s*;/.test(vs) || !/\buniform\s+vec2\s+grid\s*;/.test(vs) ||
          !/\buniform\s+sampler2D\s+atlas\s*;/.test(fs) || /\bsssl\w+/.test(vs + fs) ||
          vs.match(vertex)?.length !== 1 || fs.match(fragment)?.length !== 1 ||
          vs.match(vDecl)?.length !== 1 || fs.match(fDecl)?.length !== 1) return null;
      const v = vs.replace(vDecl, m => m + "\nout vec3 ssslUV;").replace(vertex, m => m + `
    bool ssslPuff = grid == vec2(16., 8.) && heightAngleCell.z == 16. && posWidth.w >= .5 && posWidth.w <= 1.5;
    ssslUV = vec3(vec2(corner.x, -corner.y) / .78 + .5, ssslPuff ? 1. : 0.);`);
      const f = fs.replace(fDecl, m => m + "\nin vec3 ssslUV;\nuniform sampler2D ssslPicture;\nuniform bool ssslOn;")
        .replace(fragment, (m, c) => m + `
    if (ssslOn && ssslUV.z > .5 && all(lessThanEqual(abs(ssslUV.xy - .5), vec2(.5)))) {
        vec4 ssslInk = textureLod(ssslPicture, ssslUV.xy, 0.);
        ${c}.rgb = mix(${c}.rgb, ssslInk.rgb * vColor.rgb, ssslInk.a);
    }`);
      return [v, f];
    }

    // Link temporary copies of the two shaders as a pair. Restore the original attachments even on
    // success, so the engine can detach/delete its own shaders as usual. Fall back to a normal link.
    function tryLogo(gl, program, link) {
      const pair = gl.getAttachedShaders(program);
      if (pair?.length !== 2) return false;
      if (gl.getShaderParameter(pair[0], gl.SHADER_TYPE) !== gl.VERTEX_SHADER) pair.reverse();
      const vs = gl.getShaderSource(pair[0]);
      if (!vs?.includes("heightAngleCell")) return false;
      const src = decorate(vs, gl.getShaderSource(pair[1]) || "");
      if (!src || pair.some(s => gl.getShaderParameter(s, gl.DELETE_STATUS))) {
        report("the particle shader changed");
        return false;
      }
      const copies = [];
      let detached = 0, attached = 0;
      try {
        for (const [i, type] of [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].entries()) {
          const shader = gl.createShader(type);
          if (!shader) return false;
          copies.push(shader);
          gl.shaderSource(shader, src[i]);
          gl.compileShader(shader);
          if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return false;
        }
        for (let i = 0; i < 2; i++) {
          gl.detachShader(program, pair[i]);
          detached++;
          gl.attachShader(program, copies[i]);
          attached++;
        }
        link.call(gl, program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
        const on = gl.getUniformLocation(program, "ssslOn"), picture = gl.getUniformLocation(program, "ssslPicture");
        if (!on || !picture) return false;
        programs.set(program, { on, picture });
        return true;
      } finally {
        for (let i = 0; i < attached; i++) gl.detachShader(program, copies[i]);
        for (let i = 0; i < detached; i++) gl.attachShader(program, pair[i]);
        for (const sh of copies) gl.deleteShader(sh);
      }
    }

    // Pixel unpack state belongs to the engine. Change it only for the single 128 px upload per image.
    function upload(gl) {
      const keys = [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS,
        gl.UNPACK_FLIP_Y_WEBGL, gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL];
      const before = keys.map(k => gl.getParameter(k)), buf = gl.getParameter(gl.PIXEL_UNPACK_BUFFER_BINDING);
      try {
        if (buf) gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null);
        keys.forEach((k, i) => { if (before[i]) gl.pixelStorei(k, 0); });
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      } finally {
        keys.forEach((k, i) => { if (before[i]) gl.pixelStorei(k, before[i]); });
        if (buf) gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, buf);
      }
    }
    function release() {
      if (!active) return;
      const old = active;
      active = null;
      for (const undo of old.undo) try { undo(); } catch { /* already replaced */ }
      if (old.tex) try { old.gl.deleteTexture(old.tex); } catch { /* context already lost */ }
    }
    function watch(gl) {
      if (!live || !pixels || !gl || gl.isContextLost() || active?.gl === gl) return;
      release();
      const unit = gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS) - 1;
      const rec = active = { gl, tex: null, undo: [] };
      let current = programs.get(gl.getParameter(gl.CURRENT_PROGRAM));
      rec.undo.push(wrap(gl, "useProgram", (original, state) => function (p) {
        const result = original.apply(this, arguments);
        if (state.live) current = programs.get(p);
        return result;
      }));
      // Bind our texture only during the game's normal particle pass. The atlas is shared with fire,
      // trails and other effects. Neither its contents nor its sampler are ever changed.
      for (const name of ["drawArraysInstanced", "drawElementsInstanced"]) {
        rec.undo.push(wrap(gl, name, (draw, state) => function () {
          if (!state.live || !current || this !== gl) return draw.apply(this, arguments);
          let wasUnit, previous, bound = false, error = false;
          try {
            try {
              if (gl.isEnabled(gl.BLEND) && gl.getParameter(gl.BLEND_SRC_RGB) === gl.SRC_ALPHA &&
                  gl.getParameter(gl.BLEND_DST_RGB) === gl.ONE_MINUS_SRC_ALPHA) {
                wasUnit = gl.getParameter(gl.ACTIVE_TEXTURE);
                gl.activeTexture(gl.TEXTURE0 + unit);
                previous = gl.getParameter(gl.TEXTURE_BINDING_2D);
                bound = true;
                if (!rec.tex) {
                  rec.tex = gl.createTexture();
                  if (!rec.tex) throw new Error("texture");
                  gl.bindTexture(gl.TEXTURE_2D, rec.tex);
                  upload(gl);
                } else gl.bindTexture(gl.TEXTURE_2D, rec.tex);
                gl.activeTexture(wasUnit);
                gl.uniform1i(current.picture, unit);
                gl.uniform1i(current.on, 1);
              }
            } catch { error = true; }
            return draw.apply(this, arguments);
          } finally {
            if (bound) try {
              gl.uniform1i(current.on, 0);
              gl.uniform1i(current.picture, 0);
              gl.activeTexture(gl.TEXTURE0 + unit);
              gl.bindTexture(gl.TEXTURE_2D, previous);
              gl.activeTexture(wasUnit);
            } catch { error = true; }
            if (error) failed("the logo texture could not be drawn");
          }
        }));
      }
    }

    let context = null, undoLink = null;
    function install() {
      if (undoLink) return;
      undoLink = wrap(proto, "linkProgram", (link, state) => function (p) {
        if (state.live && live && (worker || this.canvas?.id === "rustCanvas")) {
          try {
            if (tryLogo(this, p, link)) {
              context = this;
              linked = true;
              try { watch(this); report(""); }
              catch { failed("could not attach to the smoke renderer"); }
              return;
            }
          } catch { report("the particle renderer changed"); }
        }
        return link.apply(this, arguments);
      });
    }
    install();
    return (enabled, image) => {
      live = enabled;
      if (!live && undoLink) { undoLink(); undoLink = null; }
      if (live) install();
      pixels = live && image?.byteLength === 128 * 128 * 4 ? image : null;
      release();
      watch(context);
      if (linked && live) report("");
    };
  }


  // The match normally runs off the page. A module import runs the same WebGL hook there before
  // the original worker starts. Only the 128 px RGBA image goes over this unique, per-page channel.
  function workerEntry(name, create) {
    try {
      const ch = new BroadcastChannel(name);
      const report = reason => ch.postMessage({ reason });
      const set = create(report, true);
      ch.onmessage = ({ data }) => {
        try { set?.(data.live, data.image); } catch { report("could not update the worker"); }
      };
      ch.postMessage({ ready: true });
    } catch { /* the game still starts with its own smoke */ }
  }

  let pageRenderer = null, workerHook = null, bridge = null, imagePixels = null, sent;
  let hooked = false, blocked = "", engine = "", waiting = 0;
  function report(reason) {
    if (hooked === !reason && blocked === reason) return;
    hooked = !reason;
    blocked = reason;
    if (reason) once("renderer", reason);
    refresh();
  }
  function usePage(reason) {
    engine = "page";
    report(reason);
  }
  function sync(force = false) {
    const live = running && !standDown;
    const image = live && !yielding && wanted() ? imagePixels : null;
    if (!force && image === sent) return;
    sent = image;
    try {
      pageRenderer?.(live, image);
      bridge?.channel?.postMessage({ live, image });
    } catch { report("could not update the smoke renderer"); }
  }
  function connect(b) {
    const channel = b.channel = new BroadcastChannel(b.name);
    channel.onmessage = ({ data }) => {
      if (bridge !== b || !running || standDown) return;
      if (data.ready) {
        b.cleanup();
        channel.postMessage({ live: true, image: sent });
      } else if (typeof data.reason === "string") {
        engine = "worker";
        report(data.reason);
      }
    };
  }
  function disconnect() {
    if (!bridge?.channel) return;
    try { bridge.channel.postMessage({ live: false, image: null }); } catch { /* channel closed */ }
    bridge.channel.close();
    bridge.channel = null;
  }
  function bootWorker(url, construct) {
    const urls = [];
    let timer;
    const moduleURL = text => {
      const u = URL.createObjectURL(new Blob([text], { type: "text/javascript" }));
      urls.push(u);
      return u;
    };
    const cleanup = () => {
      clearTimeout(timer);
      while (urls.length) URL.revokeObjectURL(urls.pop());
    };
    const b = { name: "ssSmokeLogo-" + crypto.getRandomValues(new Uint32Array(4)).join("-"), cleanup };
    try {
      connect(b);
      const init = moduleURL("(" + workerEntry.toString() + ")(" + JSON.stringify(b.name) + "," + renderer.toString() + ");");
      const boot = moduleURL("import " + JSON.stringify(init) + ";import " + JSON.stringify(url) + ";");
      const worker = construct(boot);
      // Already started. Never retry this constructor because an old channel closed.
      disconnect();
      bridge = b;
      engine = "worker";
      hooked = false;
      blocked = "";
      waiting = 0;
      timer = setTimeout(cleanup, 60000);
      return worker;
    } catch (err) {
      b.channel?.close();
      cleanup();
      throw err;
    }
  }

  function startRenderer() {
    if (standDown) return;
    try {
      if (!pageRenderer) pageRenderer = renderer(usePage, false);
      if (bridge && !bridge.channel) connect(bridge);
      if (!workerHook && typeof window.Worker === "function" && typeof BroadcastChannel === "function") {
        const Base = window.Worker;
        const state = { live: true, original: Base };
        function SmokeWorker(url, options) {
          if (!new.target) return Base.apply(this, arguments);
          const build = args => Reflect.construct(Base, args, new.target);
          if (state.live && options?.type === "module") try {
            const u = new URL(url, document.baseURI);
            const native = u.origin === location.origin && u.pathname === "/rust/worker.js";
            const hud = u.protocol === "blob:" && u.href === window.__ssbEngineWorkerBlobUrl;
            if (native || hud) return bootWorker(u.href, boot => {
              // Better HUD also recognizes its worker by URL. Scope that hint to this constructor call.
              const hint = Base.__ssbWrapped && hud;
              if (hint) window.__ssbEngineWorkerBlobUrl = boot;
              try { return build([boot, options]); }
              finally { if (hint) window.__ssbEngineWorkerBlobUrl = u.href; }
            });
          } catch (err) { once("worker", "Using the game's original worker.", err); }
          return build(arguments);
        }
        SmokeWorker.prototype = Base.prototype;
        Object.setPrototypeOf(SmokeWorker, Base);
        SmokeWorker[Symbol.for("ssSmokeLogo.worker")] = state;
        window.Worker = SmokeWorker;
        workerHook = { fn: SmokeWorker, state };
      }
      if (workerHook) workerHook.state.live = true;
      sync(true);
    } catch (err) { once("start", err); report("could not start the smoke renderer"); }
  }
  function stopRenderer() {
    if (workerHook) {
      workerHook.state.live = false;
      if (window.Worker === workerHook.fn) {
        window.Worker = workerHook.state.original;
        workerHook = null;
      }
    }
    disconnect();
    pageRenderer?.(false, null);
    sent = undefined;
    waiting = 0;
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
    if (!running || standDown || document.pointerLockElement || !app || typeof app.showSettingsPopup !== "function") return false;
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
  // Yield to a Better HUD build that has its own Smoke Logo row.
  const betterHudHasLogo = () => typeof window.__ssbSmokeLogoRow === "function";
  const shellstrikeOn = () => { try { const s = window.ssShellstrike; return !!(s && typeof s.status === "function" && s.status().running); } catch { return false; } };
  const YIELD_NOTE = "Paused: Shellstrike is on and puts its own logo on the same smoke. Use one smoke-logo mod at a time: turn Shellstrike off in the Mod Menu or Tampermonkey to show your picture.";
  const pausedNote = () => yielding ? YIELD_NOTE : blocked && saved.enabled ? "Your picture can't show: " + blocked + "." : "";
  function tick() {
    if (!running) return;
    if (!standDown && betterHudHasLogo()) {
      standDown = true;
      stopRenderer(); removeUI();
      try { window.ssModMenu?.unregister?.("smoke-logo"); } catch { /* no Mod Menu */ }
      once("standdown", "Better HUD has its own Smoke Logo: standing down.");
    }
    if (standDown) return;
    const other = shellstrikeOn();
    if (other !== yielding) { yielding = other; refresh(); }
    sync();
    if (wanted() && !yielding && !hooked && !blocked && document.getElementById("rustCanvas")) {
      if (!waiting) waiting = Date.now();
      else if (Date.now() - waiting > 15000) report("the renderer is unavailable. Reload with Smoke Logo on");
    } else waiting = 0;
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
    window.addEventListener("ssmodmenu:change", tick);
    if (betterHudHasLogo()) { tick(); return; }
    startRenderer();
    if (saved.image) loadImage();
    tick();
    timer = setInterval(tick, 1000);
  }
  function stop() {
    if (!running) return;
    running = false;
    clearInterval(timer);
    document.removeEventListener("click", onClick, true);
    window.removeEventListener("ssmodmenu:change", tick);
    stopRenderer();
    yielding = false;
    removeUI();
    logoVer++;
    imagePixels = null;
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
    status: () => ({ running, standDown, enabled: saved.enabled, hasImage: !!saved.image, logoReady: !!imagePixels, engine, hooked: running && !standDown && !yielding && wanted() && hooked, blocked, settingsShown: !!ui && ui.cell.isConnected,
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
