# glass-food-calorie — Design Specification

## Viewport
- Fixed 600x600px for Meta Ray-Ban Display HUD (glasses form factor)
- High contrast, glanceable, minimal text, large tap targets (min 48px)
- Dark theme: bg #000000CC (translucent black), text #fff, accent #00D4AA teal
- Font: system-ui / Segoe UI for perf + readability on small optics

## Layout & States
- Fullscreen camera feed (getUserMedia, rear camera preferred, mirrored? no)
- Overlay HUD panels (semi-trans #00000099):
  - Top: app title, daily progress bar + % + goal (editable)
  - Center: on capture — food name (large), cal (big #), macros 3 cols (P/C/F g)
  - Bottom: controls — Scan (tap/voice), History, Settings, Scans left badge
- Modal/panels: login/auth, paywall (after 5 scans), settings (goal, lang, units, logout), history list (localStorage meals)
- Voice: Web SpeechRecognition for "scan food" / "log meal"

## Interactions (Glasses optimized)
- Tap anywhere on camera (or dedicated scan btn) → freeze frame → classify
- Long press or voice command for continuous? 
- Swipe up/down for history / tracker toggle
- Double tap toggle torch if available

## Food Recognition
- TensorFlow.js + MobileNet (CDN https://cdn.jsdelivr.net/npm/@tensorflow/tfjs + mobilenet)
- Capture 224x224 frame from video, predict top class
- Map ~20 common food classes → realistic cal + macro estimates (hardcoded table, demo accurate within 20%)
- Fallback: if low conf or unknown → "Unknown item — ~300 cal estimate" + manual edit
- Future: switch to Edamam Vision API (free tier 100/day?) or Nutritionix when keys added

## Daily Tracker
- localStorage: { date: '2026-05-22', goal: 2000, consumed: 1240, meals: [...] }
- Progress bar visual (teal fill), % , remaining
- Goal setting modal (number input, persists)
- Auto date reset at midnight (client)

## Meal History
- List of {ts, name, cal, p, c, f} saved on "Log" after scan
- Scrollable, delete single, clear day
- Export? (future)

## Auth / Paywall
- Supabase email/password + Google (CDN SDK)
- Trial: 5 scans free (count in local + user meta)
- On 6th: show paywall screen, Stripe checkout (test .99/mo sub)
- Post sub: unlock unlimited, persist via Stripe customer

## i18n
- 10 locales via /locales/*.json + simple t() fn, lang select in settings
- RTL for ar (future)

## PWA + Offline
- manifest.json: name, icons (generate 192/512), display: fullscreen, 600x600 scope
- sw.js: cache app shell, locales, static; runtime cache for TF models? (large, optional)
- Install prompt on load

## Legal + GDPR
- On first camera: consent banner for camera + AI processing + analytics
- privacy-policy.html + terms.html linked, compliant language for health data (calories not medical)

## SEO / Marketing
- marketing.html: separate landing (not 600x600), full marketing copy, screenshots, pricing, FAQ, CTA "Open in Glasses" deep link
- OG tags, GA4, structured data WebApplication + Offer

## Performance
- No frameworks, <50KB total gz + CDN TF ~1MB but lazy load on first scan
- Preload critical, defer heavy
- 60fps camera on target hardware

## Accessibility
- High contrast, aria, voice all primary actions, keyboard if desktop test

## Ray-Ban Specific
- Test with Meta View app / developer bridge if available
- Fallback Chrome mobile 600px sim

Version: V3 2026-05-22 Grok build
See SOUL.md for lifecycle, BRAND.md for palette.