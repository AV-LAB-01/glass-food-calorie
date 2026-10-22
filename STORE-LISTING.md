# STORE-LISTING.md — glass-food-calorie (DRAFT, not published)

This is the fuller draft listing. The short version agents/tools read is `store-listing.md` —
left as-is; this file expands it for a human to review before any real submission.

## App name
Food Calorie — Glass Nutrition HUD

## Subtitle
Point. Scan. Know your calories.

## Short description (80 chars max)
Point your glasses at food for instant calorie & macro estimates. (69 chars)

## Full description
Food Calorie turns a glance at your plate into an instant estimate — calories, protein, carbs
and fat — shown right in your smart-glasses display. No phone, no typing, no stopping what
you're doing.

Tap, say "scan food," or use the on-glasses controls, and an on-device AI model estimates what's
in front of you. Log it to your daily tracker with one tap and watch your progress bar fill
toward your goal. Review today's meals anytime, export your history, and keep going.

Built for quick, repeated use throughout the day: high-contrast display, large glanceable
numbers, minimal text, voice as a hands-free option. Available in 10 languages.

Estimates are for general wellness and personal tracking — not medical advice, and not a
substitute for guidance from a qualified professional.

Free to try (5 scans), then $0.99/month for unlimited scans. Cancel anytime.

## Keywords
smart glasses calorie tracker, food scanner, AI nutrition, macro tracker, Ray-Ban Display app,
calorie counter, diet tracker, wearable nutrition, hands-free food log, glanceable HUD

## Category
Health & Fitness

## Screenshot captions (5)
1. "Point at your food — see calories instantly."
2. "Protein, carbs and fat, at a glance."
3. "Daily progress, right in your field of view."
4. "Review and export today's meals."
5. "Works hands-free with a voice command."

## Privacy / data-use summary
- Camera frames are processed on-device (TensorFlow.js) to estimate food type; frames are not
  uploaded or stored server-side.
- Meal history and daily goal are stored locally on-device (`localStorage`) unless a future
  account-sync feature is enabled.
- No data is sold or shared with third parties.
- Full detail: `privacy-policy.html` and `terms.html` in this folder.

## Support notes
- Estimates can be off for unfamiliar foods, poor lighting, or mixed plates — users can skip or
  manually continue past a low-confidence result.
- Known limitation: free-scan counting is local to the device; reinstalling or clearing site
  data resets it (tracked in `ISSUES.md`, not a production billing control yet).
- No live account/payment system is wired up yet — auth and "subscribe" are demo-mode only
  until Supabase/Stripe keys are added (human-only task, see `CREDENTIALS.md` placeholders).
