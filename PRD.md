# PRD — glass-food-calorie

Reconstructed from DESIGN.md, SOUL.md, BRAND.md, and the shipped V3 code (no PRD existed before this pass).

## Problem
Logging meals by typing into a phone app is slow enough that most people stop doing it within
a few days. Smart glasses let someone glance at food and get calories/macros without pulling
out a phone or opening an app — if the HUD is fast, legible at a glance, and needs almost no
typing.

## Users
- Primary: smart-glasses owners (Meta Ray-Ban Display) who already track food loosely and want
  a faster capture step than a phone app.
- Secondary: anyone trialling the idea on a phone browser before owning glasses (the demo, see
  below) — also the only path to test the HUD today, since Ray-Ban Display dev access isn't
  confirmed (see ISSUES.md).

## Core features (shipped)
1. Camera scan → on-device MobileNet classification → mapped to a ~20-item food/cal/macro table.
2. HUD overlay at a fixed 600x600 canvas: food name, calories (large), P/C/F macros, daily
   progress bar against an editable goal.
3. Daily tracker: localStorage ledger of meals, macro totals, day rollover at midnight.
4. History: list, delete single entry, clear day, export CSV.
5. Voice ("scan food") via Web SpeechRecognition as a hands-free trigger.
6. Trial gate: 5 free scans, then a paywall screen (Stripe test-mode only, no live charge).
7. Auth: local demo login today; Supabase email/Google wired as placeholders for later.
8. PWA: manifest + service worker, installable, offline app shell.
9. i18n: 10 locale files, language switcher in settings.
10. Legal: privacy policy + terms covering camera data and the "not medical advice" framing.

## MVP scope for this pass
- Finish/verify the above against testable logic in `food-hub.js` (progress, macros, scan
  gating, CSV export) — already covered by `tests/`.
- Add a **phone-browser demo** (`demo.html`) since no Ray-Ban Display hardware/dev access is
  available: same HUD look, scaled to a phone screen, with on-screen buttons standing in for
  voice/gesture/temple-tap input and a sample-food picker standing in for the camera, so the
  product can be shown and tested without hardware or even HTTPS.
- Add `package.json` + build/serve scripts so the static app can be packaged into `dist/` and
  served on a LAN for phone testing.

## Non-goals (this pass)
- Real food-vision API (Edamam/Nutritionix) — MobileNet + hardcoded table stays the demo-accuracy
  approach (ISSUES.md tracks the upgrade).
- Live Supabase/Stripe accounts, OAuth, or webhooks — placeholders only, no keys.
- Actual Ray-Ban Display hardware testing or store submission — human-only, out of scope for an
  agent pass.
- Server-side scan-count enforcement (currently client-side/localStorage, noted as bypassable).

## Success signal
Someone can clone this folder, run `npm test && npm run build && npm run serve`, open
`demo.html` on a phone over the LAN, and get the full scan → calorie/macro → log → track loop
without a glasses headset, a network call, or a paid key.
