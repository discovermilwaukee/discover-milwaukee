# Agent 3 (Social, Recency and Contradiction Verification) - Batch 4 Report

Verified Wednesday, Dec. 30, 2026, 08:40-09:06 America/Chicago. 45 packet rows (restaurants with NA programs, coffee and tea houses, breweries/taprooms, a few mocktail listings). Output: `verification/agent3/batch-4.json` (45 objects, packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 29 |
| PARTIAL | 13 |
| NOT_CONFIRMED | 2 |
| CONTRADICTED | 0 |
| CLOSED | 1 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL: BelAir Cantina (own-site address conflict + no prices), People's Park, Five O'Clock, Mader's, Reefpoint, Cafe De Arts, Blue Collar, Qahwah House (names but no prices), Water Street Brewery Delafield and Oak Creek (shared menu not location-specific), Hop Yard The Falls (street address not printed anywhere on the site), The Landing at Hoyt Park (January hours not explicit), Stone Creek Whitefish Bay (drink list unreadable).
NOT_CONFIRMED: The Fermentorium Cedarburg and Foxtown Brewing (both operating with posted hours, but no NA item visible on any readable page).
CLOSED: Jake's Restaurant.

## Method

1. Fetched every starting URL with WebFetch, then the business's own hours/locations, menu, bar, happy-hour, events and reservation pages.
2. Menu PDFs saved by WebFetch were extracted locally with pypdf in a scratch venv (`python3 -I`); image-only PDFs (Explorium, Le Rêve, Cubanitas, Water Street Brewery) and image menus (Zarletti, Fiddleheads) were rendered with pypdfium2 or downloaded and read visually. The report notes "PDF" or "read visually" per source.
3. Recency/contradiction lens: looked for closure/move/ownership notices, dated content (copyright years, holiday hours whose weekdays match 2026-27, January 2027 events), Dry January posts, and compared the packet's name/address against each site. Weekday checks: Dec 31 = Thursday and Jan 1 = Friday only in 2026-27, so sites printing "Thu Dec 31 / Fri Jan 1" (Stillery, Cedarburg Cultural Center, Blue Collar's Dec 11 Fri / Dec 12 Sat / Dec 23 Wed) were treated as current.
4. WebSearch used 3 times (batch cap): Jake's status (2 searches) and a December 2026 Milwaukee closings sweep. The WUWM 2026 closings roundup (April 28, 2026) names none of the 45 businesses. Milwaukee Record's suburban closings piece returned 403.
5. Rule applied for results: CONFIRMED only when operating status, printed address and the NA offering (names) were all on the business's own pages; names without any published prices were marked PARTIAL; secondary press never upgraded a row.

## Tool limitations

- HTTP 403: all Toast pages (order.toasttab.com for Café Corazón Riverwest/Brown Deer and Foxtown), Milwaukee Record article.
- Timeouts: OpenTable (Explorium Greendale page, Jake's listing x3 incl. .co.uk mirror).
- JS-only shells with no readable text: Fermentorium drink menu, Explorium Greendale tap list, Water Street Brewery "Mocktails" category page (PDF used instead), Blue Collar Incentivio ordering app, Stone Creek Kyoo ordering app, Foxtown Untappd embed.
- Instagram/Facebook not fetched (no readable text); social verification was limited to on-site "posts" (Explorium, Blue Collar) and dated event listings.
- Image menus read visually: Zarletti (N/A Drinks), Fiddleheads (holiday drink menu), Explorium Cocktails & Mocktails PDF, Le Rêve fall/winter 2026 PDF, Cubanitas 2026 PDF, Water Street Brewery drink PDF.

## Notable findings for the editor

- **Jake's Restaurant (jake-s-restaurant) - CLOSED.** The only site is a BentoBox "archive" subdomain. Milwaukee Journal Sentinel/AOL (July 11, 2024) reports it "temporarily closed" amid a $1.2M foreclosure; TMJ4 says it "is now closed" with a sheriff's sale set for Aug. 14; the OpenTable listing is reported permanently closed (snippet; page timed out). No reopening found through Dec 2026. Drop it.
- **BelAir Cantina Brookfield address conflict on its own site:** locations page says 250 High Street (matches packet); the home/menu page header says 3270 North 126th Street. Flagged material; phone-check before printing a Brookfield address. The NA section is soft drinks only (no mocktails, no prices).
- **Alcohol in "NA" items:** Tofte's Table's own menu states "The N/A beers do contain 0.5% ABV therefore are legally categorized as an alcoholic beverage" and "You must be 21 or older to order the N/A Beer"; zero-proof cocktails and de-alcoholized wines "may include ... up to 0.5% ABV". `offering_contains_alcohol` set true for that row only (because of the beers). Café Hollander footnotes its zero-proof wines as "<0.5%" and prints ABV per NA bier (0.0% to <0.5%). Buckatabon footnotes N/A beer as <0.5%. Hop Yard prints "less than .5%" for Athletic Lite Lager.
- **Bitters / spirit alternatives in mocktails:** Café Hollander and Buckatabon "Faux-Fashioned" (Kentucky 74 + Fee Brothers aromatic bitters, no ABV stated); Joey Gerard's "Fashionably Late" (Fee Brothers "Alcoholic Free" bitters); Bar Centro Fellini/Donaggio (bitters); Stillery "Not So Old Fashioned" (Angostura). Recorded as `possible_alcohol_ingredients`, not as alcohol.
- **THC/CBD on the same menus (not the NA offering):** Bar Centro sells Kind Oasis THC and Goodland CBD seltzers; Water Street Brewery lists an "Alto Infused Seltzer THC 4mg - CBD 5mg (N/A)" for $11. Worth a caution line.
- **Dry January content seen:** only Explorium's undated home-page post ("Our bars have a zero-proof menu, not a sad corner of one"). No other business advertises a January 2027 NA promotion; Five O'Clock's January item is a MADACC charity donation; La Dama's is a gift-card bonus window (Jan 1-Feb 13, 2027).
- **Stale menus:** Mader's drink menu PDF is dated 10.1.24 and has no prices (PARTIAL, low confidence); Hop Yard's page still shows July/August closure notices and a summer music schedule; Hoyt Park's site copyright is 2023 and never states January hours.
- **Address/name notes (non-material):** Jack Pandl's prints "Milwaukee, WI 53217" (packet: Whitefish Bay); Jake's archived site prints Brookfield (packet: Pewaukee); Bar Centro footer also lists "centro cafe riverwest, 808 E. Center St" next door; Fiddleheads footer lists the roastery (120 N Main St) rather than the Thiensville cafe (192 S Main St); Café Corazón's Toast slug says "N Bradley Road" while the site says "West Bradley Road"; Artisan 179 lists plain "Heineken" under NON - ALCOHOLIC.
- **Thin NA offerings** that may not merit a Dry January listing: Mr. B's (one $10 happy-hour mocktail, bar only, Mon-Fri 4-5:30), Jack Pandl's (O'Doul's/Clausthaler only), Artisan 179 and Reefpoint (NA beer only), BelAir Cantina (soft drinks only), Five O'Clock (three Athletic beers, no prices).
- **Hours gaps:** Café Corazón publishes no hours at all (both rows); Five O'Clock publishes none (evening music listings imply late hours); Hop Yard's hours are on the home page only; Water Street Brewery lists Tue-Sun only (Monday unstated).
- **Explorium Greendale:** 10th Anniversary Dinner Jan 26, 2027 at Southridge and a Third Ward Winter Wonderland dinner Jan 21, 2027 are on the home page if the guide wants dated January hooks (not verified as NA events).

## Summary

29 CONFIRMED, 13 PARTIAL, 2 NOT_CONFIRMED, 1 CLOSED, 0 CONTRADICTED/NOT_FOUND/NOT_HAPPENING. One closure (Jake's), one material own-site address conflict (BelAir Cantina Brookfield), one explicit alcohol-in-NA disclosure (Tofte's Table N/A beers at 0.5%), no wrong-year events (all rows are places), no Dry January promotions beyond Explorium's undated post.
