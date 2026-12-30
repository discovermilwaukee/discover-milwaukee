# Mocktails (City of Milwaukee) - discovery notes
Research date: 2026-12-30 (01:00-02:00 CST). Scope: bars/lounges/restaurants that serve alcohol AND list an NA offering on their own menu/site. Output: `mocktails-city.json` (30 venues, 104 listed NA drinks).

## Tooling caveats
- WebSearch budget for the session ran out after ~10 queries (shared 200-call limit). All venue verification after that was done with WebFetch and direct `curl` of venue pages/PDFs (PDF text extracted with macOS PDFKit; image menus read visually).
- Several venue sites block automated fetches (403): Hi Hat, Story Hill BKC, Tin Widow, Don's TV & Repair, Saint Kate pages (except via S3 PDF), Hyatt/Vue, Hilton Monarch Lounge, Mason Street Grill (page loads but menu is empty), Tre Rivali menu pages, Eagle Park, At Random (homepage only), Bryant's (homepage only), LuLu Cafe, New Fashioned (newfashionedmke.com).
- OnMilwaukee returns 403 to fetchers; its "10 spots for zero-proof cocktails" roundup could only be used via search snippets.

## Searches run (before budget exhausted)
1. Milwaukee mocktails zero proof cocktail menu 2026
2. Milwaukee Dry January 2027 mocktail menu bar
3. "spirit-free" OR "zero-proof" OR "non-alcoholic cocktails" Milwaukee bar restaurant OnMilwaukee
4. Milwaukee Dry January 2026 bars mocktails Journal Sentinel Milwaukee Magazine
5. Milwaukee non-alcoholic bar NA cocktails Shepherd Express Milwaukee Record Urban Milwaukee
6. Agency cocktail lounge Milwaukee 817 N Marshall official website menu
7. Lost Whale Bay View Milwaukee official website menu spiritless
8. The Edison Milwaukee Third Ward restaurant menu spirit-free Benson's
9. Centraal Grand Cafe Tappery Bay View menu "Free Spirited" lowlands
10. Sugar Maple Bay View drink menu non-alcoholic cocktails list
(Queries for Agency hours/menu and The Mothership were refused - budget exhausted.)

Discovery articles opened: Milwaukee Magazine 2026-12-28 "A Guide on the Best Mocktails" (most current), Milwaukee Magazine 2022-12-28 roundup, Visit Milwaukee "Mocktail Trail" 2026-01-07, Visit Milwaukee "Mocktails in MKE" 2024-12-27, Fabulous Wisconsin 2026-01-13, Journal Sentinel (via Yahoo) 2024-01-04, Urban Milwaukee 2026-01-11 (Meta House), Milwaukee NNS 2026-09-30 (MockTale app), metahouse.org/dryjanuary, nabarfinder.com (third-party directory), mocktaleapp.com, Benson's Restaurant Group blog 2025-12-30.

## Menus that were images / unreadable / JS-only
- Lost Whale: menu is two JPGs ("Recession Menu", Nov 2026) - read visually; Elf pop-up menu (from Nov 27) not posted online.
- Foundation: two JPGs, undated - read visually.
- Aperitivo (311 N Plankinton): four PNGs labeled "November 2026 menu update" - read visually; NO NA drinks on it (nabarfinder's "Dry Spritz / N/A Mule / Teetotal Toddy" are not on the current menu).
- Sugar Maple: no drink menu online at all (site says "wide variety of non-alcoholic beverages", names none).
- The Edison: theedisonmke.com is a parked domain; Toast/Paytronix ordering menu is JS-only. Only source is Benson's blog dated 2025-12-30.
- EsterEv: "Drink Menu" is an in-page block that did not render in HTML; Milwaukee Mag 2026-12-28 names the "Denial Is a River" mocktail (Trinidad sour riff). Needs in-person/IG verification.
- Great Lakes Distillery /drink-menu is a SpotApps embed (readable via tmt.spotapps.co, used).
- Potawatomi Bar 360: menu is a JPG; Saint Kate Upper Bar / Studio / Dark Room: 403.
- Café Corazón: no menu on cafecorazon.com (Visit Milwaukee Jan 2026 cites virgin margaritas, micheladas, orgeat lemonade, orange ginger fizz).
- Third Coast Provisions / Blu / Pfister Lobby Lounge / Saint Kate / Goodkind / Birch / Odd Duck / Sanford / Cassis / Lupi & Iris / Buckley's: PDFs, successfully text-extracted.

## Venues checked with NO listed NA program (current online menu)
Aperitivo (Nov 2026 menu), Cassis (Apero 11/11/26, Dinner 12/09/26, Wine 12/16/26 PDFs - nothing), Lupi & Iris (wine list 12/17/26 - nothing NA; cocktail list not online), Buckley's (wine book 12/11/26 - nothing), Bacchus / Harbor House / Lake Park Bistro (Bartolotta online menus - no NA items), Braise (dinner menu - none), Nomad World Pub (drink menu - none), Red Light Ramen (none), Kinn Guesthouse Bay View (drinks page - none), The Diplomat (menu page - none visible), Uncle Wolfie's (menus - none), Amilinda (no bar menu published; "changes with the seasons"), DanDan (no beverage menu online; a review mentions a black tea mule mocktail), Bremen Cafe (none), Red Lion Pub (none), il ponte (only NYE PDF online), Mason Street Grill (drinks page empty), Tre Rivali (menu pages 404/blocked), 3rd Street Market Hall (no bar menu online; 2024 Visit MKE piece cited two mocktails), Bryant's (no menu by design; JS 2024 said NA old fashioned/gimlet on request - excluded per "listed offering" rule), At Random (no menu online), Hi Hat / Tin Widow / Don's / Story Hill BKC (blocked).
NA-beer-only venues kept in JSON as low tier: Morel, Burnhearts, Branded (Iron Horse).

## Out of slice (alcohol-free venues / breweries / outside city) - hand to other slices
- Alcohol-free: HoneyBee Sage (1819 N MLK Dr), Jasher's Organic Tea House (Bay View), The Counter Day Bar (East Side), Discourse Coffee.
- Breweries with NA lines: Lakefront (Extended Play NA, Eastside Dark NA, Riverwest Stein NA), MobCraft (Dry January menu + NA fest Jan 17, 2026), Third Space (hop waters), Eagle Park (Solid State NA).
- Outside city limits: Bridgewater (Tosa; 4 mocktails per Benson's blog), Cloud Red and Three Lions (Shorewood), Scout Wine Merchants (Shorewood), Kegel's Inn (West Allis), Sprecher (Glendale), Café Hollander Tosa/Brookfield/Mequon, Café Corazón Brown Deer.

## Closures found
- The Jazz Estate (2423 N Murray Ave): site announces closure after 1977-2026 run. Remove from any list.
- Crossroads Collective food hall ("The Pharmacy" bar cited in JS 2024) - not verified open; Pharmacy no longer surfaced anywhere current.
- Bars & Rec: barsandrec.com is a placeholder ("new site not live"); barsandrecreation.com live. Axe MKE closed/relocating (Urban Milwaukee Apr 2026). Jan 2025/2026 Dry January mocktail menus at New Fashioned/NorthSouth/Nine Below not re-verified for 2027.
- The Mothership reopened Nov 2025 after a three-month flood closure (open now).
- Odd Duck closed Jan 1-4, 2027 (holiday notice).

## WATCHLIST (Dry January 2026 programs / likely 2027 announcements without details yet)
- Meta House "Dry January" fundraiser: 2026 page still live (23 participants: Agency, Amilinda, Avli, Blue's Egg, Cloud Red, Flour Girl & Flame, Flourchild, Gin Rickey, Great Lakes Distillery, LuLu, Lupi & Iris, Maxie's, Merriment Social, Odd Duck, Riverwest Pizza, Sanford, Saz's, Shaker's, Stone Creek, Story Hill BKC, Third Coast Provisions, Three Lions, WELA). Urban Milwaukee Jan 2026 listed a slightly different set (Bavette, Boone & Crockett, Bremen Cafe, Fork & Tap, Nessun Dorma, Red Lion, Station 1846, The Trade, Cafe Corazon x3, Fitz). No 2027 page as of 12/30 - check metahouse.org in the first week of January.
- Onesto Annual Mocktail Dinner: CONFIRMED Wed Jan 20, 2027, 6:30 PM (OpenTable experience) - already in JSON.
- Lupi & Iris Mocktail Dinner: held Jan 24, 2026 ($100, five courses, Meta House benefit); 2027 date not posted.
- Boone & Crockett: Milwaukee Mag says NA specials all January 2027 - not yet on venue site.
- Agency: $1/NA cocktail to Meta House in Jan 2026; 2027 not announced.
- Bars & Rec (New Fashioned, NorthSouth Club, Nine Below, Amped): expanded Dry January mocktail menus in 2025 and 2026 (CBS 58, TMJ4); 2027 not announced; sites blocked.
- MobCraft: Dry January menu + free NA festival (Jan 17, 2026) - brewery slice.
- Kegel's Inn NA Day (West Allis) and The Cooperage N/A Day festival - events slice.
- Lost Whale: Elf pop-up now; expect a new January menu (NA drinks on every themed menu per Fabulous Wisconsin).
- Sugar Maple, Café Corazón, EsterEv, Hill Valley Dairy, Bryant's, Tropic Lounge (downtown; mocktail menu per Visit MKE Jan 2026, no site found), Upper Bar at Saint Kate ("Garden No-Jito"), Riley's Social House (Third Ward; Virgin Mojito, British Fruit Cup per Fabulous Wisconsin), POP (124 W National; NO-groni etc. per Fabulous Wisconsin; no website), Canni (810 S 5th; canni-cafe.com SSL failure), Vintage and Finks (MockTale counts only; sites parked/unreachable), Bittercube Bar (5900 W North Ave; no bar page on bittercube.com - status unverified): all need in-person or Instagram verification before publishing drink names.

## Alcohol-content flags to carry into copy
- Bitters (Bittercube, Fee Brothers, Angostura, house blends) appear in NA drinks at Pufferfish, Lost Whale, Lowlands cafés (Faux-Fashioned), Odd Duck (#39 on request).
- Dealcoholized wine/beer is almost always "<0.5% ABV" (Lowlands prints it; Odd Duck prints it; Hollander footnotes it). Kombucha (Odd Duck NessAlla, Goodkind Soul Brew, Birch rmbr) is <0.5%.
- Goodkind's section is "NO / LOW ABV" - do not assert zero for every item.
- THC/CBD drinks are listed inside "non-alcoholic" sections at Saint Kate, Movida, Boone & Crockett, Mothership, Sugar Maple (press) - call out separately.
- Great Lakes Distillery's Crantini is LOW alcohol (liqueur) and was excluded.
