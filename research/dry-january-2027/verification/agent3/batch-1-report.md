# Agent 3 (Social, Recency and Contradiction Verification) - Batch 1 Report

Verified Wednesday, Dec. 30, 2026, approx. 08:38-08:48 America/Chicago. 45 rows (breweries, bottle shops/brands, coffee and tea, mocktail bars). Output: `verification/agent3/batch-1.json` (45 objects, packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 27 |
| PARTIAL | 12 |
| NOT_CONFIRMED | 6 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

How I used the labels: PARTIAL = business confirmed operating at the packet address on its own page but the NA offering is unreadable or absent there (`offering_confirmed` is false in those rows, so the editor can filter on it). NOT_CONFIRMED = nothing usable could be read from the business's own pages.

## Method

1. Fetched every starting URL with WebFetch, then walked each business's own site: menu/tap-list pages, drinks/zero-proof pages, hours/visit/contact pages, events pages, and product pages for ABV statements.
2. Recency lens: looked for December 2026 dated posts, holiday-hours schedules (Dec 24-Jan 2), January 2027 events, "updated" stamps on menus, copyright years, and any closure/move/rebrand/seasonal statements. Noted stale signals (© 2020/2024 footers, 2023 menu slugs, 2025 PDF dates).
3. Menu PDFs (Explorium Cocktails & NA; Anodyne Bay View, Walker's Point, Public Market; Stone Creek Downer Winter 2026) were saved by WebFetch and extracted locally with `python3 -I` + pypdf in a scratch venv. Prices and labels in those rows come from the extracted text; the Explorium PDF is multi-column so section-to-item assignment is inferred from text order (noted in the row).
4. ABV statements recorded verbatim per drink; nothing inferred from "NA"/"non-alcoholic". Bitters recorded under `possible_alcohol_ingredients`.
5. WebSearch used 3 times (budget limit): Jasher's (no starting URL), Scout Wine Merchants (site is a JS shell), Indeed Brewing (whole domain 403). Results treated as secondary and recorded only in notes, never in fields.
6. No ordering, booking, registering or logging in.

## Tool limitations

- 403 on all of indeedbrewing.com (root, /milwaukee, /visit/milwaukee, www) and on both Toast pages (Indeed to-go, Azal Coffee).
- 429 (rate limit, three attempts) on Shopify collection/product pages for store.topnotetonic.com and mockandco.com; homepages rendered, so those rows rely on homepage product cards.
- JS-only shells (title only): shopthirdspace.com (Third Space live tap list), scoutwinemerchants.com (home and /about; /contact 404), zeroproofpass.square.site (home and /s/shop), vennturebrewco.square.site (home and /s/order; vennturebrewco.com redirects there), kyoo.tech ordering page (Stone Creek drinks), BeerMenus embeds for Eagle Park (web_menus/251 and 249), Untappd embed for MobCraft (4044/12553), Draft & Vessel "LIVE MENU" embed, Explorium Third Ward tap list.
- 404: eagleparkbrewing.com/solid-state/, lionstailbrewing.com/wauwatosa/, blackhuskybrewing.com/taproom, waterfordwine.com/search, scoutwinemerchants.com/contact.
- Timed out: OpenTable listing for Scout Wine Merchants.
- Image-only menus: Fiddleheads cafe menu (DrinkMenuHoliday2026), Sprecher taproom beer menu.
- Instagram/Facebook not attempted directly (never render); Instagram captions embedded on Third Space, Explorium and Eagle Park homepages were readable and used for recency.

## Notable findings for the editor

Recency / currency (positive)
- MobCraft: own site post dated 2026-12-22 "Dry January + NA Fest at MobCraft 2027"; NA Fest is Saturday Jan 9, 2027 (doors 11 AM, free NA sampling 12-3 PM, "expanded Dry January taproom menu"). Named NA cocktails but no prices or ABV. Site also says the brewery is "under new ownership."
- Amorphic: taproom menu stamped "Updated 27-Dec-2026" with a "Sans Alcool" section (Untitled Art NA $5, Sprecher sodas $3, kombucha $5, juice $1, sparkling water $3). Closed Jan 1.
- Lakefront: Dec 29/30 holiday hours, NYE limited menu 11-2, closed Jan 1; events Jan 5-14 (weekdays match 2027). Three NA beers each "<0.5%" on product pages; no prices anywhere.
- Lion's Tail: Dec 23, 2026 release and holiday hours through Jan 1, 2027; but no named NA product on its own pages.
- Explorium: Dry January post (undated, no offer) plus dated Jan 21 and Jan 26, 2027 dinners; "NON ALCOHOLIC" PDF section with six $8 drinks.
- Great Lakes Distillery: seasonal releases dated 12/5/26; Milwaukee tasting room lists "A Dry Splash" (SANS) $10, Lakefront N/A beers $6 "(<0.5% ABV)", sodas $3.

Recency / currency (weak or stale)
- Dead Bird: footer © 2020, no dated content; offering and hours otherwise confirmed.
- Downer Wine & Spirits: one-page site, © 2024, hours "9:00am to 9:00pm" with no days, no NA mention. Low confidence; confirm by phone.
- Discourse: drinks page slug is `/drinks-2023`; no prices.
- Anodyne menu PDFs are 2025 files; Stone Creek Downer PDF is "WINTER 2026" (current) but food only.
- Zero Proof Pass: Milwaukee 2027 page lists 22 venues but no price or valid dates; footer still © 2025; Square shop unreadable.

Alcohol / THC flags (items presented near NA that are not NA)
- Great Lakes Distillery tasting room: "Crantini (Low Alcohol)" made with SANS Junipre is explicitly low-alcohol, not NA - exclude.
- Water Street Brewery: "Alto Infused Seltzer" $11 labeled "THC 4mg - CBD 5mg (N/A)" - a THC/CBD product labeled N/A; exclude from NA copy. Heineken 0.0 (N/A) $5 and house root beer $3 are the NA items.
- Black Husky: Kind Oasis THC seltzers and 5% ABV Lakefront Gluten Free / Truly sit under "Other Options" next to soda; the "NA Beer" section (8 imports, $5.50-$6.50) is clean but has no ABV statements.
- Haven Cafe: cannabis-infused drinks (5-10 mg THC) listed alongside "N/A Athletic Hazy" $6; homepage promises "spirit free" drinks but none are named on the sample menu.
- Potosi: both NA beers print ".05%" Alc/Vol - almost certainly a typo for 0.5% / <0.5%; recorded verbatim, needs a human read.
- Broken Bat: ABV string literally "< 0.5%% ABV" (site typo) for two NA beers; hop water "0.0% ABV".
- Discourse craft coffee drinks use blackstrap/root beer/orange bitters and "bourbon essence" (recorded as possible alcohol ingredients).
- Sprecher Hard Root Beer is "5% ABV" - never list as NA; taproom soda prices are not published.

Address / name notes (no material contradictions found)
- Central Waters Milwaukee: packet address was null; site gives 1037 W. Juneau Ave, Milwaukee 53233.
- Water Street Brewery: site lists a fourth location the packet omits - "The Brewery," 1101 N. Water St (downtown), Wed-Sun late hours.
- Discourse: visit page says 1016 N Broadway; Toast slug says 1020 (non-material, matches packet note).
- Lion's Tail Wauwatosa: Untappd says Mon-Thu close 10pm, site says 9pm (non-material).
- HoneyBee Sage: contact page is template garbage ("Toronto, Canada", Denmark map link); the Wellness page confirms 1819 N Dr. MLK Jr. Dr, hours, and an 11-item "Alcohol-Free Craft Cocktails" menu ($11-$14).
- Untitled Art: company address 834 E. Washington Ave Suite 229, Madison; FLVR! line (10 SKUs) all "<0.5%ABV" with online prices.
- Thief Wine: only the Public Market location exists on the site (no Shorewood); NA wines Zonin Cuvée Zero $10.50, Leitz Eins Zwei Zero rosé $12.50, Leitz Zero Point Five Pinot Noir $12.50.

Rows needing hand checks (NOT_CONFIRMED or no NA offering seen)
- Indeed Brewing Milwaukee (domain blocks fetches), Azal Coffee (Toast 403; azalcoffee.com is an "under construction" placeholder), Vennture Brew Co (Square shell), Scout Wine Merchants (Wix shell; search suggests 4512 N. Oakland Ave), Eagle Park Solid State (no mention anywhere on eagleparkbrewing.com; only MobCraft's NA Fest page names "Solid State: Cran-Orange Sour (NA)"), Jasher's Organic Tea House (no official site found; Urban Milwaukee coverage only, grand opening June 2026).
- Operating but NA offering absent from own pages: Eagle Park Hamilton, Third Space, Lion's Tail Wauwatosa, Draft & Vessel Shorewood, Central Waters Milwaukee, Discount Liquor, Downer Wine & Spirits, Waterford Wine (search 404), Stone Creek Downer (drinks not readable), Fiddleheads Wauwatosa (image menu), Zero Proof Pass (price/dates), Discourse (2023 page, no prices).
- Black Husky: no hours published anywhere on its site.

## Summary

45/45 rows written: 27 CONFIRMED, 12 PARTIAL, 6 NOT_CONFIRMED, 0 CONTRADICTED/CLOSED/NOT_FOUND/NOT_HAPPENING. No closures or moves detected. Strongest Dry January 2027 signal is MobCraft's NA Fest (Jan 9, 2027) and Dry January menu; Explorium has an undated Dry January post. Key exclusions: GLD "Crantini (Low Alcohol)", Water Street "Alto" THC seltzer labeled N/A, Sprecher Hard Root Beer 5%. Potosi's ".05%" ABV and Broken Bat's "< 0.5%%" are verbatim site typos. Several hosts (Indeed, Toast, Square sites, Wix, BeerMenus/Untappd embeds, Shopify rate limits) blocked automated reading and need a browser check.
