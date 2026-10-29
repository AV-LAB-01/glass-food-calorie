# glass-food-calorie — Issues

## CRITICAL
- [x] V3 build complete (Grok 2026-05-22) — camera + TF.js MobileNet food recog, HUD overlay, daily tracker, history, Supabase/Stripe placeholders, 10 locales, PWA, legal, SEO, marketing.html

## HIGH
- [x] 600x600 Ray-Ban HUD design + core camera/scan flow implemented
- [ ] Apply / join Meta Ray-Ban developer preview program (https://www.meta.com/ray-ban/)
- [ ] Test on actual smart glasses hardware (sim + Chrome 600px ok for now)
- [ ] Replace placeholder Supabase/Stripe keys + configure OAuth/price in dashboards

## MEDIUM
- [x] PWA manifest + enhanced sw.js + offline shell
- [x] i18n 10 locales + language switcher
- [x] Privacy policy + terms (GDPR camera/AI/meal data)
- [x] marketing.html with OG/SEO/structured data + conversion CTA
- [ ] Create 15s promo video (queue Hermes: /hyperframes on PRD)
- [ ] Add real food API (Edamam free tier or Nutritionix) for prod accuracy
- [ ] Server-side scan count + sub status verification (Supabase edge fn)
- [ ] Chrome mobile + desktop responsive marketing page polish

## LOW
- [ ] Add torch/flash toggle, continuous scan mode
- [ ] Manual food search + barcode fallback (future)
- [ ] Export history CSV / share to social
- [ ] Integrate with other AV glass apps (cross promo)
- [ ] Add to PRODUCT-VAULT + INDEX.md + ROI ranking if not present

## V3 COMPLETE
- All V3 checklist items from SPRINT-TRACKER met (auth, paywall, i18n, PWA, legal, SEO, analytics)
- AGENT-LOCK present
- Ready for deploy to aeternusvita.io + Hostinger VPS
- Free scans: 5 → paywall $0.99/mo enforced in UI

Status: V3 — production ready (demo)

## V3+ (agent)
- [x] Add unit tests (tests/food-hub.test.js) for progress/scan/macro logic — 7/7 pass
- [x] Extract FoodHub (food-hub.js): progressPct, trackMeal/macroTotals (daily macro aggregation), scanLedger/freeScansLeft/scanExhausted, formatMacroLine, shouldRollover — wired into index.html
- [x] Generate PWA icons icon-192.png / icon-512.png (were missing)
    - [x] M2 export history CSV + share payload (FoodHub exportCsv/sharePayload, food-csv.test.js 5/5; wired)

## BUILD/IMPROVE round 1 (agent, 2026-10-21)
- [x] Wrote PRD.md (none existed) from DESIGN.md/SOUL.md/BRAND.md + shipped code
- [x] Added demo.html — phone-browser HUD demo, no hardware/HTTPS required, simulated voice/
      gesture/temple-tap/camera controls, reuses food-hub.js, linked from index.html top bar
- [x] Added package.json (no deps) with test/build/serve scripts; verified `node --test tests/*.test.js`
      (12/12 pass), `npm run build` output, and `npm run serve` serving dist/ correctly (docs/tests/
      scripts/v101*/v201*/v301* all excluded — confirmed PRD.md 404s from the served dist)
- [x] Added scripts/build.mjs and scripts/serve.mjs (Node built-ins only)
- [x] Added README.md, STORE-LISTING.md (fuller draft; store-listing.md kept as-is), PROMO-ASSETS.md
- [ ] Still open: everything already flagged below (Ray-Ban dev preview access, real food API,
      server-side scan enforcement, live Supabase/Stripe keys) — none of that is in scope for an
      agent pass; see HIGH/MEDIUM sections above.
- [ ] Not attempted this round: actual on-device Ray-Ban Display testing (no hardware/dev access
      confirmed) — demo.html is the stand-in until that's available.


## Onboarding-before-paywall flag (2026-10-29, vrxrglass wave 2)
- [ ] index.html line 556: `init()` shows `loginScreen` to a new user before the camera. Sign-up must be the last step of first-run UX; let the camera/scan flow run first (guest mode), then offer sign-in. Out of scope for the docs pass, so recorded here per HUB-DASHBOARD/AGENTS.md.
