## What this adds
- New guide page `/dry-january-milwaukee` (page + `lib/dryjan2027.js`), listed in the guides index and sitemap.
- 230 listings across 10 sections (mocktail bars, restaurants, breweries, bottle shops and local NA brands, coffee and tea, nightlife, date nights, wellness, free and budget, events and specials), plus Top Picks, a 31 Things checklist and five walkable itineraries.
- Filters by type, need (Confirmed 0.0%, NA beer, NA wine, entirely alcohol-free, family, open after 8 p.m., free, price bands, January specials, indoor/outdoor) and neighborhood; map pins; near-me sort.

## How it was verified
314 candidates were each checked by three independent agents (official pages / menus and booking platforms / recency and contradictions) and reconciled in `research/dry-january-2027/` (matrix, 26 documented editor resolutions, including three browser hand-checks). Only GREEN rows are published. Every drink carries the maker's or venue's own alcohol statement; anything above 0.5% ABV or built on a liqueur is dropped, THC drinks are noted and excluded. See `research/dry-january-2027/REPORT.md`.

## Checks
- `npm run build` passes; page chunk 130 kB (228 kB first load).
- Link check (`node scripts/check-nye-links.mjs lib/dryjan2027.js`): 459 links, 300 clean, the rest bot-blocked hosts or cancellation-policy keyword hits; two dead booking URLs fixed.
- Local `next start` QA: hero, sections, filters render; no console errors.

## Not in this PR
Untracked `.github/`, `AGENTS.md` and `proposals/` were left out on purpose.

## After merge
Verify production with `scripts/verify-against-baseline.sh`, then tag `known-good-<date>-dryjan`. Re-check links before each January update pass.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
