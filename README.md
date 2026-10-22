# glass-food-calorie

Point a camera at food and get an instant calorie/macro estimate in a smart-glasses HUD. Built
for the Meta Ray-Ban Display's 600x600 fixed viewport. See `PRD.md` for scope and `DESIGN.md`
for the HUD/flow spec.

**Estimates only — general wellness info, not medical advice.**

## Run it

```
npm test          # runs tests/*.test.js with node --test
npm run build     # copies the runnable app into dist/
npm run serve     # serves dist/ on 0.0.0.0, port from PORT env (default 8080)
```

No dependencies, no `npm install` needed — everything is vanilla JS / Node built-ins.

### Try the phone demo (no glasses hardware needed)

1. `npm run build && npm run serve`
2. Find this PC's LAN IP (e.g. `ipconfig` → IPv4 Address).
3. On a phone on the same Wi-Fi, open `http://<PC-LAN-IP>:8080/demo.html`.

`demo.html` renders the same HUD look scaled to fit a phone screen, with on-screen buttons
standing in for voice / gesture / temple-tap / camera input (no Ray-Ban Display hardware, no
HTTPS, and no dev-preview access required). A real camera can optionally be tried from the
demo's "Try real camera" button; it fails gracefully back to sample mode if denied or if the
page isn't served over HTTPS/localhost (expected on a plain `http://` LAN address).

`index.html` is the full V3 HUD app (camera + TensorFlow.js MobileNet classification, daily
tracker, history, i18n, PWA, auth/paywall placeholders) and links to the demo from its top bar.

## Where the build goes

`npm run build` writes to `dist/` at the project root. It copies the static app, `demo.html`,
`assets/`, `store-art/`, icons, locales, and the service worker — and leaves out `CREDENTIALS.md`,
all other internal `*.md` docs, `tests/`, `scripts/`, and the untouched Unreal stub folders
(`v101*`, `v201*`, `v301*`). `dist/` itself is excluded from the next build (it's recreated
fresh each time).

## Known limitations

- Food recognition is TensorFlow.js MobileNet (CDN-loaded) mapped to a ~20-item hardcoded
  calorie/macro table — demo-accuracy only, not a real food-vision API.
- Auth and billing (Supabase/Stripe) are placeholders with no live keys; sign-in and "subscribe"
  are local demo-only flows, no network calls, no charges.
- Free-scan counting is client-side (`localStorage`) and easily bypassed — fine for a demo, not
  for production enforcement.
- No real Meta Ray-Ban Display hardware or developer-preview access has been confirmed; the
  600x600 layout is designed to spec but untested on-device (see `ISSUES.md`).
- `demo.html` tracks its own separate `localStorage` day/history so testing it never clobbers
  `index.html`'s saved state.
