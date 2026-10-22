
## 2026-10-21 — Review/fix/test round 1

Fixed Node test discovery, non-destructive public-file build, relative PWA paths and offline demo assets, demo voice simulation and responsive sizing, unavailable storage, local-day rollover, macro restoration, CSV meal names/dates/separators, and full-app scan failures/concurrency/missing status element. Final npm test: 20 passed, 0 failed; npm run build passed; all 7 eligible JS/MJS files passed node --check; 11 local page references exist in dist.

Validation: simulated demo controls, blocked/malformed storage, day rollover, tracker totals, CSV, scan failure/concurrency and PWA sub-path assets covered by 20 passing Node tests. Browser/phone rendering and real camera/model/service-worker lifecycle not tested. No dependencies installed or external network used. Unreal stub folders excluded. Build now overwrites current public assets without deleting existing output.
