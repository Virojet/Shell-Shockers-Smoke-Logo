<div align="center">

# Shell Shockers — Smoke Logo

**Put your own picture on the smoke of grenade and rocket blasts in [Shell Shockers](https://shellshock.io). Pick an image, press Confirm, and the next blast leaves a cloud with your logo on it. Only you see it.**

<br>

[![Install Smoke Logo](https://img.shields.io/badge/Install_Smoke_Logo-one_click-2ea44f?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Smoke-Logo/main/Shell-Shockers-Smoke-Logo.user.js)

[![Version](https://img.shields.io/badge/version-1.0.11-0E7697?style=flat-square)](./Shell-Shockers-Smoke-Logo.user.js)
[![License: MIT](https://img.shields.io/badge/license-MIT-lightgrey?style=flat-square)](./LICENSE)
[![Installs](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fabacus.jasoncameron.dev%2Fget%2Fvirojet-smoke-logo%2Finstalls&query=%24.value&label=installs&color=2ea44f&style=flat-square)](#privacy)

</div>

---

## Install

1. **Get Tampermonkey** for your browser: [Chrome](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) · [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) · [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/) · [Opera GX & others](https://www.tampermonkey.net/) (or use [Violentmonkey](https://violentmonkey.github.io/))
2. **[Click here to install Smoke Logo](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Smoke-Logo/main/Shell-Shockers-Smoke-Logo.user.js)**, then press **Install** on the page that opens
3. **Reload [shellshock.io](https://shellshock.io)**

> [!TIP]
> **No Smoke Logo in Settings?** Chrome, Edge, Brave and Opera need one extra switch: open your browser's **Extensions** page → **Tampermonkey** → **Details** → turn on **Allow User Scripts**. Then reload the game. [Step by step for each browser](https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod#allow-user-scripts)

## Use it

Open **Settings** ▸ the **third tab** (the screen and speaker icons). **Smoke Logo** is in the grid there.

1. Press **Choose image** and pick a picture from your computer: a PNG, JPG, GIF, WebP or SVG under 8 MB. The small box shows what you picked.
2. Tick **Show on grenade smoke**.
3. Press **Confirm**: the green button that appears next to the picture as soon as you change something. The game's own **Confirm** at the bottom of Settings does the same. If Settings is taller than your window, scroll it.

Throw a grenade. The smoke of the blast carries your picture.

Like the game's settings around it, a change is kept when you press **Confirm**. **Cancel** or the **X** leaves things as they were. **Reset to Defaults** switches the logo off and keeps your picture, so you can switch it on again. **Remove** forgets the picture (press **Confirm** to keep that).

If you have the [Mod Menu](https://github.com/Virojet/Shell-Shockers-Mod-Menu), Smoke Logo is in its list with an on and off switch and a shortcut to these settings.

## What you see

- **The smoke is still the game's smoke.** The puffs keep their shape, size, opacity and fade, so a cloud hides and reveals exactly what it always did. Only the picture on the puffs changes, and it's checked pixel for pixel that the smoke's transparency is the game's own.
- **Your picture sits on each puff**, a little inside the puff's soft round edge, and moves, spins and fades with it. The smoke still shades it, so bright, high-contrast pictures read best, and a transparent PNG shows only its drawing.
- **Only you see it.** Other players keep seeing the game's smoke. Nothing is sent to them or to the game's servers.
- **Which smoke:** the smoke of grenade and rocket blasts (the game draws both with the same code). The fire of a blast, bullet puffs, rocket trails and the special smoke of item grenades that come with their own shape are left as they are.

## Limits

- Settings and the picture are kept **per site**: shellshock.io and each mirror site keep their own.
- The picture is shrunk to 128 pixels square when you pick it, so very fine detail is lost.
- It's a look for your own screen. It doesn't show anything the game doesn't, and it doesn't change how smoke blocks your view.
- Leave Smoke Logo enabled when loading the game. It connects to the WebGL renderer when the game starts. If you install it or first turn it on after the match has loaded, reload the page once. Switching the picture off restores the original smoke immediately. Reload with the userscript disabled to remove the startup hooks completely.
- On Shell Shockers 1.2 the renderer usually runs in a worker. Smoke Logo uses a separate local texture and changes only the color of default blast smoke. An unsupported particle shader falls back to the original effect. Check `ssSmokeLogo.status()` during a match with a saved, enabled picture. Look for `hooked: true` and an empty `blocked` message.
- **One smoke-logo mod at a time.** [Shellstrike](https://github.com/Virojet/Shell-Shockers-Shellstrike-Mod) puts its own logo on the same smoke, so only one of them can show. While Shellstrike is on, Smoke Logo pauses and its Settings block says so; turn Shellstrike off in the Mod Menu or Tampermonkey and your picture comes back. Your picture and settings are kept meanwhile.
- If a future Better HUD has its own Smoke Logo, this script stands down and lets that one run.

## Turning it off

Untick **Show on grenade smoke** and press **Confirm**, or switch the script off in Tampermonkey and reload the game. Either way the game's own smoke comes straight back.

## Privacy

- **Install count only.** The first time it runs, one anonymous hit goes to a public counter ([Abacus](https://abacus.jasoncameron.dev)) so the installs badge above stays current. No picture, settings, names or IDs. It's sent once per browser; the `ssSmokeLogo-install-counted` key in site storage remembers it. That's the only network request the script makes.
- **Your picture** is read and resized in your browser. The pixels are shared with the local renderer over a channel unique to this page. The picture is saved in this site's local storage under `ssSmokeLogo`, together with the on/off switch. Clearing the site's data, or **Remove**, deletes it.

## Changelog

### 1.0.11 — 2026-12-13
- **New icon:** a white smoke swirl on sky blue, without text. Nothing else changed.

### 1.0.10 — 2026-12-13
- Your saved picture shows on default blast smoke again in Shell Shockers 1.2. The renderer now blends your picture into the smoke color and preserves the original opacity and fade. Reload the game once after updating.

### 1.0.9 — 2026-12-13
- **New icon:** the Smoke Logo logo (a smoke swirl between SMOKE and LOGO MOD). Nothing else changed.

### 1.0.8 — 2026-12-13
- **Icon:** a Smoke Logo icon (a white smoke puff on the game's blue), shown on Greasy Fork and in your script manager. Nothing else changed.

### 1.0.7 — 2026-12-13
- **Tighter layout on Shell Shockers 1.2:** Smoke Logo now sits in the Servers and Language column, right under Kill Sounds if you have it, instead of taking a full row at the bottom. The column runs down beside the checkboxes, so there's no empty gap in the middle of the tab.

### 1.0.6 — 2026-12-13
- **Shell Shockers 1.2:** the settings are back in Settings ▸ the speaker tab. 1.2 rebuilt that tab as three columns, and the script was still looking for the old layout, so nothing showed up. Smoke Logo takes the full width under the game's settings (below Kill Sounds and Gun Sounds if you have them), and no longer makes the other Settings tabs taller.

#### v1.0.5

- **Works out who shows the smoke logo with Shellstrike installed.** Both put a logo on the same smoke. Before, one of them silently failed, depending on which loaded first. Now Shellstrike always wins while it's on: Smoke Logo pauses, says so in its Settings block, and comes back when Shellstrike is switched off. Use one smoke-logo mod at a time.
- If the smoke can't take your picture, the Settings block says why, instead of only a note in the browser console.

#### v1.0.4

- Button sounds in the Settings block come back after the browser pauses the game's audio.

#### v1.0.3

- **Settings scroll on small screens.** With Smoke Logo in it, the Settings window is held to the height of your browser window and scrolls, as it does with Gun Sounds. It used to run off the top and bottom on lower resolutions, cutting off the tabs and the game's **Confirm**.
- **Under Kill Sounds:** if Kill Sounds loaded after Smoke Logo, Smoke Logo moves below it, so Kill Sounds stays beside Language instead of dropping to the bottom of the tab.

#### v1.0.2

- **Install count.** An installs badge at the top of this page. The script sends one anonymous hit to a public counter the first time it runs in a browser, and nothing else (see [Privacy](#privacy)).

#### v1.0.1

- **Confirm now always reachable.** Smoke Logo has its own **Confirm** button next to the picture, so a change can be kept even when the bottom of the Settings window is cut off (this happened on small or zoomed windows when other mods add settings to the same tab, which made the game's **Confirm** impossible to click).
- The Smoke Logo block is smaller: it spans the tab's width, the heading and the tick box share a line, and the picture and buttons share another.
- A short line next to the buttons says what to press next (and what went wrong, in red, if a picture can't be used).

#### v1.0.0

- First release: your own picture on the smoke of grenade and rocket blasts, on your screen only.

## License

[MIT](./LICENSE)
