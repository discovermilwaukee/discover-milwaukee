# New Year's Eve 2026 / New Year's Day 2027 guide: research and verification files

Internal working files for `/new-years-eve-milwaukee` (page: `pages/new-years-eve-milwaukee.js`, public data: `lib/nye2027.js`).
Nothing in this folder is served by the site.

## Layout
- `discovery/` eight discovery agents' candidate files (`*.json`) and method notes (`*-notes.md`), plus `polar-plunge-deep-dive.md`.
- `legacy-page-items.json`, `calendar-window-events.json` the Nov. 2 version of the page and the site calendar's Dec 30 to Jan 3 records, used as discovery seeds only.
- `candidates.json`, `candidates-summary.md` the merged, de-duplicated inventory (`tools/merge_candidates.py`).
- `proposed.json`, `excluded-at-triage.json` editorial triage: what went to verification and what was cut, with reasons (`tools/triage.py`).
- `packets/batch-*.json` what each verification agent received: id, name, venue, city, intended date, starting URLs. No proposed values.
- `verification/agent1|2|3/batch-*.json` the three independent reports (official sources / ticketing / social, recency and contradictions) and their `*-report.md` method notes.
- `matrix.json`, `matrix.md`, `draft-listings.json` the consolidated matrix and agent-agreed facts (`tools/reconcile.py`); `overrides.json` holds any editor resolutions with their reasoning.
- `qa/` technical QA report and screenshots.
- `tools/` the scripts above plus `screenshots.sh`.

## Re-checking before each update pass (Dec 30 a.m., Dec 31 a.m. and p.m., Jan 1 a.m.)
1. `node scripts/check-nye-links.mjs` from the repo root: HTTP status of every outbound link in `lib/nye2027.js`, with a flag when a page now says sold out, cancelled or postponed.
2. Open each flagged page and the ticket pages of anything marked "Tickets available"; update `tags`, `price`, `statusLabel` and `UPDATED` in `lib/nye2027.js`.
3. `npm run build`, then the preview deploy, then `scripts/verify-against-baseline.sh` once it is on production.
No automated monitor is running; each pass is manual.
