# PUBLISH-READINESS - Food Calorie (glass-food-calorie)

Checked 2026-10-29 by file inspection, plus `npm test` and `node --check` (no install, no download, nothing published or submitted). Stage on disk: V3-ish demo (ISSUES.md: 'production ready (demo)').

**Target marketplace:** GlassApps catalogue (human account and submission, needs a public listing URL) plus adding the HUD URL in Ray-Ban Display Developer Mode (human, on the headset). Meta's own store does not exist yet (GLASS/SHIP.md). Apple App Store and Google Play are not targets for these folders.

## Test evidence (run 2026-10-29)
- `npm test`: 20 tests, 20 pass.
- `node --check` on food-hub.js, sw.js and scripts: pass.

## Present
- Own git repo (origin AV-LAB-01/glass-food-calorie, private); AGENTS.md and source-of-truth.htm are untracked
- Store art: `feature-graphic.jpg`, `hud-still.jpg`, `icon-kit-512.png`, `listing-mock.htm`, plus `store-art/generated/` (icon-1024, ui-hero)
- `privacy-policy.html`, `terms.html`, `marketing.html`, `listing.html`, `STORE-LISTING` draft, ten locale files, PWA manifest and service worker
- Camera scan with TensorFlow.js MobileNet (CDN), a table of 20 foods, daily goal bar, meal history, CSV export, voice trigger 'scan food', five-scan trial counter, phone demo

## Missing
- Live Supabase and Stripe keys (placeholders only; payments and sign-in are not live, human-only)
- Real food-nutrition source (Edamam or Nutritionix) for accuracy, per ISSUES.md
- Server-side scan counting (the count is in localStorage and resets when site data is cleared)
- Privacy text that matches the analytics in the page
- Public listing URL: the AV-LAB-01 repos are private and GitHub Pages is off (SHIP.md); the live copy is on av-linux, tailnet and LAN only
- Live support contact (STORE-LISTING says a human must set it)
- GlassApps account and submission (human only)
- Device test on Ray-Ban Display and screenshots captured from the real device

## Flags (listing or draft claims against the code)
- STORE-LISTING-FULL says an on-device AI model 'estimates what's in front of you', with calories, protein, carbs and fat. The code runs a general-purpose image classifier (MobileNet) and looks the label up in a fixed table of 20 foods (pizza, banana, sushi and so on). Anything else returns a default 'Unknown Item' of 240 kcal. Describe it as typical values for about twenty common foods.
- Listing says 'Free to try (5 scans), then $0.99/month ... Cancel anytime'. The page is in test mode with no Stripe or Supabase SDK loaded, so no one can subscribe. Remove the price line until payments are live.
- Google Analytics 4 (id G-0985K3ZXDR) loads unconditionally in `index.html` line 6-7, before any consent choice. The hub board already says to strip GA4 from store binaries (hub-glass.htm, 'Machine next'). The listing privacy summary does not mention it.
- Onboarding-before-paywall: for a new user `init()` calls `showScreen('loginScreen')` (index.html line 556) and the login screen is the default active screen, so sign-in comes before the camera. HUB-DASHBOARD/AGENTS.md (2026-10-17) forbids this. Flagged in ISSUES.md; not changed here.
- TF.js and MobileNet weights are fetched over the network on first use (the script tags point at jsDelivr), so the first scan needs a network even though inference is local.
- ISSUES.md says 'Export history CSV' is unchecked under LOW, but the button and `FH.exportCsv` exist in index.html (line 184, 636). The ISSUES entry is stale; the listing claim is supported.

## Single next human step
Approve corrected claims (typical values for 20 foods, no live price, analytics disclosed), then test scanning on the Ray-Ban Display.
