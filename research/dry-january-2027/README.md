# Dry January 2027 guide: research and verification files

Internal working files for `/dry-january-milwaukee` (page: `pages/dry-january-milwaukee.js`, public data: `lib/dryjan2027.js`).
Nothing in this folder is served by the site. Built Dec. 30, 2026 on branch `dry-january-2027`.

## Layout
- `discovery/` nine discovery agents' candidate files (`*.json`) and method notes (`*-notes.md`), plus regional suburb notes.
- `candidates.json`, `candidates-summary.md` the merged, de-duplicated inventory: 454 raw records, 400 after dedupe (`tools/merge_candidates.py`).
- `proposed.json`, `excluded-at-triage.json`, `excluded-rules.json` editorial triage: 314 rows sent to verification and what was cut, with reasons (`tools/triage.py`). `section-overrides.json` re-files a few rows.
- `packets/batch-{1..7}.json` what each verification agent received: id, name, venue, address, city, section, kind, intended date, starting URLs, fields to verify. No proposed values.
- `VERIFY-BRIEF.md`, `VERIFY-SCHEMA.md` the instructions and result schema every verification agent worked from.
- `verification/agent1|2|3/batch-*.json` the three independent reports (official pages / menus, booking and ticketing platforms / social, recency and contradictions) and their `*-report.md` method notes. 21 runs, 942 row reviews, every packet row covered three times.
- `matrix.json`, `matrix.md`, `draft-listings.json` the consolidated matrix and agent-agreed facts (`tools/reconcile.py`). `overrides.json` holds every editor resolution with its reasoning, including the browser hand-checks.
- `build-input.json` consensus facts per GREEN row (`tools/build_input.py`); `editorial/slice-*.json` and `editorial/out-*.json` the writer pass (`WRITER-BRIEF.md`, 11 writers, copy drawn only from each row's facts); `listings-final.json` what `tools/assemble.py` wrote into `lib/dryjan2027.js`; `tools/extras.py` writes Top Picks, the 31 Things checklist and the itineraries.
- `geocode-input*.json`, `geocode-output.json` map pins: Nominatim (house-number match required) then the U.S. Census geocoder, then a name lookup for four venues (`scripts/geocode-listings.mjs`, `scripts/geocode-census.mjs`, `scripts/geocode-by-name.mjs`). `walk-input.json`, `walk-output.json` itinerary routing (`scripts/walk-times.mjs`; minutes shown are road distance at 80 m/min).
- `qa/` link-check output and geocode logs.

## Verification rules (short form)
GREEN = all three agents CONFIRMED or PARTIAL, at least two CONFIRMED, address agreed by two, the non-alcoholic offering or activity confirmed on the business's own page by two, no material contradiction, two primary sources; events also need a January 2027 date confirmed by two agents. Anything short is YELLOW and unpublished; CLOSED / NOT_FOUND / CONTRADICTED / not-January / THC product = RED.
Alcohol statements are classified per drink from the venue's or maker's verbatim text: `zero` (0.0%), `trace` (under 0.5%, including the U.S. non-alcoholic ceiling of exactly 0.5%), `na` (marketed non-alcoholic, no figure), `unknown`. A drink above 0.5% or built on a liqueur is dropped from the listing, not published as NA.

## Outcome
314 proposed → GREEN 233 · YELLOW 76 · RED 5 after 24 documented editor resolutions (`overrides.json`). 230 published after removing three same-business duplicates (`tools/assemble.py` DROP list). 67 dated events expire automatically; 224 listings carry a building-level map pin.

## Re-checking during January
1. `node scripts/check-nye-links.mjs lib/dryjan2027.js` from the repo root: HTTP status of every outbound link, with a flag when a page says sold out, cancelled or closed.
2. Open each flagged page; update `price`, `statusLabel`, `special.end`, `tags` and `UPDATED*` in `lib/dryjan2027.js`. Expired events drop off by themselves.
3. `npm run build`, PR, merge; verify on production with `scripts/verify-against-baseline.sh`.
