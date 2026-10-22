# GLASS-LOOP-NOTES.md — BUILD/IMPROVE round 1 (2026-10-21)

## What this round found
The project was already at V3 with a working HUD app (`index.html`), a tested logic module
(`food-hub.js`, 12 passing tests across two files), PWA/i18n/legal docs, and store art. No PRD
existed and there was no way to try the product without either Ray-Ban Display hardware or
digging through `index.html` by hand — and no packaging (no `package.json`, no build/serve
scripts, no phone demo).

## What changed this round
- `PRD.md` — written from `DESIGN.md`/`SOUL.md`/`BRAND.md`/code (none existed before).
- `demo.html` — new phone-browser demo. Scales the HUD responsively instead of the fixed
  600x600 (vw-based layout), uses `food-hub.js` for all tracking logic, and gives on-screen
  stand-ins for temple-tap, voice, and gesture input plus a sample-food picker so it needs no
  camera/TF.js/hardware to demonstrate the full scan → result → log → track loop. A "try real
  camera" button is optional and fails back to sample mode gracefully (expected over plain
  LAN http). Linked from `index.html`'s top promo bar.
- `package.json` — no dependencies; `test`/`build`/`serve` scripts.
- `scripts/build.mjs` — copies the static app into `dist/`, excluding `CREDENTIALS.md`, every
  other internal `*.md`, `tests/`, `scripts/`, and the `v101*`/`v201*`/`v301*` Unreal stubs
  (left untouched on disk, just not shipped).
- `scripts/serve.mjs` — static file server, binds `0.0.0.0`, `PORT` env (default 8080).
- `README.md`, `STORE-LISTING.md` (fuller draft; `store-listing.md` untouched), `PROMO-ASSETS.md`.
- `ISSUES.md` — logged this round's work and what's still open.

## Verified before finishing
- `node --test tests/*.test.js` → 12/12 pass (directory-arg form `node --test tests/` is what
  `package.json` uses per the task spec; confirming it resolves to the same two files is worth
  a quick re-check on whatever shell actually runs `npm test` day to day).
- `npm run build` → clean `dist/` (checked: `PRD.md` and other `*.md` are absent, `v101*` etc.
  absent, `demo.html`/`index.html`/`food-hub.js`/icons/locales/assets/store-art present).
- `npm run serve` → bound `0.0.0.0:8080`, served `index.html`, `demo.html`, `food-hub.js`,
  `icon-192.png`, `manifest.json` with 200s and `PRD.md` with 404 (correctly excluded).

## Left for round 2 (if there is one)
- Nothing code-level is broken; next-highest-value items are the ones already in `ISSUES.md`
  (real food-vision API, server-side scan gating, Ray-Ban dev-preview access) — all out of
  scope for an agent pass per the house rules (no paid services, no accounts, human-only
  store/hardware steps).
- Could add a couple of static sample "food photo" thumbnails instead of emoji icons in
  `demo.html` if real images are wanted for promo screenshots — skipped this round to stay
  inside the time budget and the no-new-asset-generation constraint.
