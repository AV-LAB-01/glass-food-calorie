# glass-food-calorie
> Point at food, get instant calorie estimate via camera + AI vision. Meta Ray-Ban 600x600 HUD.

## One-Liner
Point camera at food → instant name, calories, macros (P/C/F). Daily tracker + 5-free then $0.99/mo.

## Hub
WEARABLES (D:\APPS\WEARABLES)

## Stage
V3

## Tech
- Vanilla HTML/CSS/JS (no framework)
- TensorFlow.js + MobileNet (CDN) for client-side food classification
- getUserMedia camera + SpeechRecognition voice capture
- Supabase auth (placeholder keys, email/Google)
- Stripe subscriptions ($0.99/mo, 5 free scans trial)
- localStorage for daily goal, meal history, scan count
- PWA + Service Worker offline
- i18n 10 locales (en, es, fr, de, ja, ko, zh, pt, it, ar)
- 600x600 fixed HUD, high-contrast Ray-Ban optimized

## Deploy Targets
- Meta Ray-Ban smart glasses (web HUD via Meta View / browser)
- aeternusvita.io/wearables/glass-food-calorie (marketing + demo)
- Chrome mobile fallback (600px sim)

## Price
$0.99/mo (unlimited scans after 5 free)

## ROI Score
8/10

## Status
V3 COMPLETE — Ready for deploy + Hermes promo video

## Files
- index.html — Full V3 HUD app (camera, TF classify, overlay, tracker, history, auth, paywall, i18n, PWA, GDPR)
- marketing.html — Conversion landing (SEO/OG, features, pricing, FAQ)
- privacy-policy.html — GDPR + camera data policy
- terms.html — ToS
- manifest.json — PWA manifest
- sw.js — Offline cache + install
- locales/*.json — 10 language packs
- CREDENTIALS.md — Placeholders
- DESIGN.md — HUD + flow specs
- AGENT-LOCK.md — Build provenance (Grok)
- BRAND.md, SOUL.md, ISSUES.md

## Notes
- Food recog: MobileNet top-1 mapped to ~25 common foods + cal/macro table (demo; real food vision needs Edamam/Nutritionix or custom model)
- No server for V3 MVP — all client + CDN; Supabase for future sync/auth
- 5 free scans enforced client-side + local (easy bypass, prod: server count)
- Stripe checkout uses test keys; replace + add webhook for sub status
- Camera permission + AI processing consent per GDPR
- Test on actual Ray-Ban hardware when dev preview available (2026)
- Next: V4 add real food API, cloud history, social shares, Apple Watch companion?
