# Agent 3 (Social, Recency and Contradiction Verification) - Batch 3 Report

Verified Wednesday, December 30, 2026, approx. 08:30-08:52 America/Chicago. 45 packet rows; one result object per row in `batch-3.json` (validated with `python3 -I -c "import json..."`; ids match packet order).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 33 |
| PARTIAL | 10 |
| NOT_CONFIRMED | 2 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL: hotspellsauna (operating status/schedule not visible), WELL Spa (no prices/hours), Meta House (no campaign year), Lost Whale (posted menu predates December), Sanford (no hours, address only in history text), Mothership (no prices), Morel (NA beer only, no mocktails/prices), Burnhearts (2016 site, NA beer only), Bacchus (one NA prosecco only), Zarletti (NA list from an April 2025 menu image).
NOT_CONFIRMED: Boone & Crockett "Dry January NA drink specials" (no such special anywhere on the business's site) and Agency Cocktail Lounge (no official site reachable; packet had no URL).

## Method

1. Fetched every starting URL with WebFetch (all 45 rows), then the business's own menu/hours/contact/events pages where the starting page lacked them (Lost Whale contact + specials, Foundation contact/FAQ/mobile menu, PufferFish menus, Boone & Crockett events + menu, Onesto home/menus, Palomino hours, Goodkind menus, Sanford sample-menu, Buckley's location page, Mothership contact/about, Hot Spell services/about, Lupi & Iris home, Villa Terrace home).
2. Recency lens: looked for closure/move/rebrand notices, December 2026 dated content, 2027-dated event listings, holiday closures touching Jan 1-5, 2027, and menu dates (filenames, PDF titles, PDF metadata). Checked event weekdays against the 2027 calendar (all five dated events match: Jan 3 Sun, Jan 11 Mon, Jan 20 Wed x2, Jan 23 Sat).
3. Menu PDFs (Blu, Lobby Lounge, Saint Kate, Odd Duck, Goodkind, Sanford x2, Birch, Third Coast Provisions): WebFetch saved the binaries; text extracted locally with `python3 -I` + pypdf in a scratch venv. Goodkind's PDF uses an obfuscated/substituted font; I decoded the substitution cipher from readable anchors (menu date, section headers) and recorded names as best-effort, noted in that row.
4. Image-only menus (Lost Whale, Foundation, Zarletti) were downloaded with curl and read visually; noted "image menu read visually" in sources.
5. WebSearch used once (Agency Cocktail Lounge, which had no starting URL and whose guessed domains did not resolve). No other searches.
6. Nothing ordered, booked, registered or logged in. Booking pages (Acuity, OpenTable, Tock, resos, Eventbrite) read as public pages only.

## Tool limitations

- OpenTable (Onesto Mocktail Dinner experience page): timed out 60 s twice on two URL forms. Price/availability for that dinner not read.
- Tock (Lupi & Iris spirit-free dinner): HTTP 403. Availability not read. Tock also blocks the Agency page, so not attempted.
- Acuity Scheduling (Hot Spell Sauna, MKE Wine Academy): JS-only shells; no dates, prices or availability readable.
- Milwaukee Public Market storefront (JS): not read; sold-out status comes from the market's HTML class list page.
- Instagram/Facebook: not attempted (do not render to WebFetch).
- Agency Cocktail Lounge: www.agencymke.com, agencymke.com, www.dubbeldutchhotel.com do not resolve; www.dubbeldutch.com renders only the words "dubbel dutch". Only resos booking page (address) plus secondary press reachable.
- Lost Whale, Foundation and Zarletti publish menus as images; Zarletti's cocktail image is file-dated 4-22-2025.
- Goodkind PDF text is font-obfuscated; decoded locally (see row notes).

## Things for the editor to look at by hand

1. **Sold out / nearly sold out January 2027 events**: Milwaukee Public Market's Pour Inc. zero-proof demo (Jan 20) is marked Sold Out on the market's class list; Schlitz Audubon's Quadrantids meteor-shower program (Jan 3) showed "1 ticket left". Publish as sold out/waitlist or drop.
2. **Boone & Crockett "Dry January NA drink specials"**: nothing on the site (home, events, mocktail page, menu) supports a January 2027 special. The year-round $8 mocktail menu is confirmed in the separate boone-crockett row. Recommend merging/dropping the specials row unless a social post is found.
3. **Meta House Dry January**: the page lists 23 partners but no year, dates, or mechanics ("featured cocktail", donation). Only indirect 2027 signal is the banner linking to Lupi & Iris's Jan 23, 2027 dinner. Confirm with Meta House (414.962.1200) before publishing partner names.
4. **Address corrections**: Villa Terrace publishes **2220** N. Terrace Ave. (packet/organizer say 2200). aya had no packet address; business publishes **700 E. Kilbourn Ave., Suite 100**, Milwaukee 53202. Sanford's current address is only in the site's history text (1547 N. Jackson St.) with no hours posted.
5. **NA items at or above 0.5% ABV (flagged `offering_contains_alcohol: true` per brief threshold, all at the legal NA ceiling, not mislabeled alcohol)**: Café Benelux and Café Hollander Downer list "Athletic Free Wave 0.5%" under Non-Alcoholic; Movida lists Codorníu Zero and Old Milwaukee NA at 0.5%. Odd Duck prints "Vega Medien NA Cava Less than 0% ABV" (typo). Burnhearts prints Clausthaler Amber 0.45% and Kaliber 0.005%.
6. **THC in NA sections**: Movida's alcohol-free section includes a 5 mg THC seltzer; Saint Kate's menu has a separate "NON-ALCHOLIC - THC AND CBD INFUSED" section; Boone & Crockett's Non-Alcoholic list includes Wynk/Canni THC drinks; Mothership's packaged list includes a Mango THC Seltzer. Exclude these from any NA listing.
7. **Bitters / ambiguous ingredients in "NA" cocktails**: Bridgewater prints "*Bitters contain a trace amount of alcohol" on its N/A Old Fashioned; Centraal/Benelux/Hollander Faux-Fashioned use Fee Brothers bitters; Pasta Tree and Buckley's use bitters; Lost Whale's Widow's Wake lists "Giffard Quince" without an NA qualifier; Goodkind's section is labeled "NO/LOW ABV" (some items may be low- rather than zero-ABV).
8. **Recency concerns**: Lost Whale's posted menu says "a pause for the economy before the month of December" and the Elf pop-up took over Nov 27 (January menu unknown). Zarletti's NA list is from an April 2025 image. Burnhearts' site copyright is 2016 and points readers to Untappd. PufferFish's site copyright is 2023 (hours come from its SinglePlatform menu). Saint Kate's drink menu is July 2026; Blu's is "Fall 2026". Freshest menus: Odd Duck (12/29/26), Goodkind (12/29/26), Birch (12/29/26), Pfister Lobby Lounge (Dec 2026), Third Coast (Dec 16, 2026).
9. **Holiday closures in the publishing window**: Odd Duck closed Jan 1-4 (reopens Jan 5); Lakefront Brewery closed Fri Jan 1; Schlitz Audubon closed Jan 1; Pasta Tree closed New Year's Day; Bacchus closed New Year's Day; Harley-Davidson Museum campus goes cashless Jan 4, 2027.
10. **Section mismatches**: Morel and Burnhearts are in the packet's "mocktails" section but publish only NA beers/hop water (no mocktails). Bacchus has a single NA prosecco ($18, 200 ml). Date-night rows (Domes, H-D Museum, Hot Spell, WELL Spa, Schlitz Audubon, Lakefront) are activities, not drink listings; Lakefront's NA option is root beer/Coke per its FAQ.
11. **Hours inconsistencies on business pages** (noted as non-material contradictions): Central Standard Crafthouse homepage "Fri-Sat 11:00am to 1:00pm" vs menu page 1 am; Third Coast 4:00 vs 5:00 opening; Zarletti homepage vs menu page; Movida visible hours vs structured data; Domes Train Show start Jan 16 vs 17; Public Market class price $45 vs $59.

## Summary

33 of 45 rows confirmed on the business's own current pages, 10 partial, 2 not confirmed; no closures, rebrands or moves found in this batch, and no event was found to be a 2026 repost (all five dated events carry 2027 on the organizer's page). Notable: two January events already sold out or nearly so; Boone & Crockett Dry January special unsupported; Meta House campaign year unverifiable; address fixes for Villa Terrace (2220) and aya (700 E. Kilbourn, Suite 100); several "NA" lists carry 0.5% beers, THC drinks or bitters that the editor should screen.
