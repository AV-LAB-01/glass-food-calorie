# glass-food-calorie — AGENTS.md

## 1. What it is
From `README.md`: point a camera at food and get an instant calorie/macro estimate in a smart-glasses HUD, built for the Meta Ray-Ban Display's 600×600 fixed viewport. Estimates only — general wellness information, not medical advice. Full `PRD.md` also exists (written 2026-10-21 from `DESIGN.md`/`SOUL.md`/`BRAND.md`).

## 2. Stack and layout
Vanilla HTML/CSS/JS PWA; TensorFlow.js MobileNet loaded from CDN; Node built-ins only for tooling.
- Entry point: `index.html` — full V3 HUD app (camera + MobileNet classification, daily tracker, history, i18n 10 locales, PWA, Supabase/Stripe auth+paywall placeholders).
- `demo.html` — phone-browser HUD demo (no hardware/HTTPS needed; simulated voice/gesture/temple-tap/camera controls; optional real camera with graceful fallback).
- `food-hub.js` — pure logic (progress, macro totals, scan ledger/free scans, CSV export, day rollover).
- `scripts/build.mjs` (build → `dist/`, excludes docs/tests/CREDENTIALS/Unreal stubs) and `scripts/serve.mjs` (serves `dist/`).
- `assets/`, `locales/`, `store-art/`, `tests/` (`food-csv.test.js`, `food-hub.test.js`, `review.test.js`).
- `v101glass-food-calorie/`, `v201…`, `v301…` — Unreal stub folders (unverified contents).
- `CREDENTIALS.md` exists at root — must never be staged, committed or copied into any output.
- Status sources: `GLASS-LOOP-STATUS.json` (round 1), `ISSUES.md`, `BUILD_LOG.md`, `README.md`, `DESIGN.md`, `SOUL.md`.

## 3. Run, build, test
- `npm test` — `node --test tests/*.test.js`. Verified 2026-10-26: 20 pass, 0 fail.
- `npm run build` — `node scripts/build.mjs`. Verified 2026-10-26: "Built static app into …\dist".
- `npm run serve` — `node scripts/serve.mjs`; serves `dist/` on 0.0.0.0, port from `PORT` env (default 8080). Present in package.json (not re-run in this pass).
No dependencies; no `npm install` needed.

## 4. Current state
- Git repo: yes. Remote: `origin git@github.com:AV-LAB-01/glass-food-calorie.git`. Working tree clean at time of writing.
- V3 (v3.1.0) complete per `ISSUES.md`; `GLASS-LOOP-STATUS.json` round 1 all green.
- Known limitations (from README): recognition is MobileNet mapped to a ~20-item hardcoded calorie table (demo accuracy only); auth/billing are placeholders with no live keys or network calls; free-scan counting is client-side and bypassable; no real Ray-Ban Display hardware or dev-preview access confirmed; full-app scan still needs external model assets.
- Build preserves existing `dist/` files (no-deletion rule), so stale output may linger.

## 5. Next 3 steps
1. Human joins the Meta Ray-Ban developer preview and tests on real hardware (demo.html is the stand-in until then).
2. Swap the hardcoded table for a real food API (Edamam free tier or Nutritionix) — needs an account/key (human).
3. Server-side scan-count + subscription verification (Supabase edge function) so the paywall is not client-side only.

## 6. Human-only
- Meta Ray-Ban developer preview application and on-device testing.
- Real Supabase/Stripe keys, OAuth and price configuration in dashboards; any spend.
- Store submission (GlassApps or elsewhere); publishing/deploying (aeternusvita.io / Hostinger VPS per ISSUES.md).
- 15s promo video is queued for Hermes (agent task), not human.

## 7. Rules
- Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md`.
- Hub rules: `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md` (600×600 HUD, secrets never committed — including `CREDENTIALS.md` here, human gates).
- Log changes in `BUILD_LOG.md`/`JOURNAL.md`; the wrapper appends `D:\JOURNAL.md`.
