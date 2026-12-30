# Dry January 2027 guide: final report

Prepared Wednesday, Dec. 30, 2026 (Central). Page: `/dry-january-milwaukee` (new URL). Built on branch `dry-january-2027`; not deployed until the pull request is merged.

## 1. Inventory summary

| Measure | Count |
|---|---|
| Raw candidate records from 9 discovery agents | 454 |
| Candidates after de-duplication | 400 |
| Cut at editorial triage (out of area, no January relevance, alcohol-centric, no primary source, duplicate) | 86, with reasons in `excluded-at-triage.json` |
| Proposed for verification | 314, each reviewed by all three agents (942 independent reviews) |
| Matrix after reconciliation and documented editor resolutions | GREEN 233 · YELLOW 76 · RED 5 |
| Editor resolutions in `overrides.json` (reasoning recorded for each) | 26 |
| Published listings on the page | **230** (GREEN rows minus 3 same-business duplicates) |
| Dated January 2027 events (expire automatically) | 67 |
| Named non-alcoholic drinks with the maker's or venue's own alcohol statement | 518 |
| Listings confirmed 0.0% on at least one drink | 13 |
| Entirely alcohol-free venues | 17 |
| Free listings | 44 |
| Open after 8 p.m. | 122 |
| Listings with a building-level map pin | 224 |
| Distinct source URLs cited by the verification agents | 1060 on 404 hosts |

By section: mocktails 27, restaurant 23, brewery 10, retail 8, coffee-tea 16, nightlife 13, date-night 36, wellness 37, free-budget 50, event 10.

## 2. Three independent verification reports

- `verification/agent1/`: the business's own pages (site, menu page or PDF, hours, product pages).
- `verification/agent2/`: menus, labels and platforms (Toast, Untappd, BeerMenus, OpenTable, Resy, Tock, Eventbrite, Mindbody, library and museum calendars).
- `verification/agent3/`: social, recency and contradictions (closures, moves, wrong-year events, THC and alcohol inside "NA" sections, December 2026 press).

Each agent received only its packet (no proposed values) and the brief and schema in this folder, and was forbidden to read discovery files or the other agents' output. All 21 runs completed with every row covered. Hosts that block automated reads (Toast, OpenTable, Tock, Mindbody, Acuity, Square, Momence, mso.org, indeedbrewing.com, several county WebTrac portals) are named in each `*-report.md`; where a blocked page held a material fact, the editor opened it in Chrome and recorded the result in `overrides.json` (MSO Guitar Celebration, Public Market zero-proof demo, Zero Proof Pass shop).

## 3. Policy decisions made during reconciliation

- A drink printed at exactly 0.5% ABV (Athletic Free Wave, Codorníu Zero, Old Milwaukee NA, Blue Moon NA, Lagunitas IPNA, Tofte's zero-proof list) is the U.S. non-alcoholic ceiling, not a mislabel: classified `trace` and published with that chip. A drink above 0.5% or built on a liqueur is removed from the listing (Great Lakes Distillery's Crantini, a 4.5% Pacifico misfiled under NA at Up-Down, Sprecher Hard Root Beer).
- THC/CBD drinks sold beside NA sections (Movida, Saint Kate, Boone & Crockett, Mothership, Water Street, Bar Centro, Black Husky, Haven) are not listed; the card says so.
- "Temporarily closed" during the holiday week (Haggerty, Feeding America) is a note, not a closure.
- Rows all three agents confirmed but marked PARTIAL only for unreadable prices or hours were published without the unverified field (rule and list in `overrides.json`).

## 4. Excluded at the end (RED)

- Jasher's Organic Tea House: no primary source cited by any agent
- Jake's Restaurant: an agent found the business closed
- Cedarburg Winter Festival 2027 ('A Cedarburg Tradition with a British Twist'): material contradiction reported
- Pulaski Indoor Pool - lap swim and open swim: an agent reported CLOSED / NOT_FOUND / NOT_HAPPENING
- Noyes Indoor Pool - lap swim and open swim: an agent reported CLOSED / NOT_FOUND / NOT_HAPPENING

## 5. Left unpublished (YELLOW), notable

Indeed Brewing Milwaukee (site blocks all reads, age-gated), Third Space and Lion's Tail Wauwatosa (no NA item on any own page), Lost Whale (posted menu predates December), Zarletti (2025 menu images), Mader's (2024 drink PDF), BelAir Cantina (own site conflicts on its Brookfield address), The Hive (no street address published), Perspire Sauna Brookfield (may not be open yet), Retzer snowshoe rentals (county alert says unavailable), Fox Point rink (no safe ice yet), Port Washington Winter Market (organizer page unreadable), Oak Creek Winter Market (city page says 2027 info coming), Villa Terrace Jan. 3 (not free; possible holiday closure), the Pulaski and Noyes pool Jan. 1 sessions (pools closed Jan. 1). Full list with reasons in `matrix.md`.

## 6. Link check

`qa/link-check-2026-12-30.txt`: 459 outbound links; 300 clean; the rest are bot-blocked hosts (Toast, OpenTable, Tock, Mindbody, zoo ticketing, Pettit, MSO) or pages whose text contains a cancellation policy. Two dead booking URLs found and replaced or dropped (Adventure Rock reservation page, HoneyBee Sage event page).
