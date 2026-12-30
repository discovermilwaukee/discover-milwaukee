# NYE 2026 (Dec 31, 2026) Restaurant Dinners - Discovery Notes

Research date: Tuesday, December 29, 2026. Companion file: `nye-dinners.json` (40 candidates).

## Tooling constraints hit during research

- **WebSearch budget exhausted** after ~7 queries (shared session cap of 200). Remaining discovery was done by directly fetching restaurant sites, Bartolotta menu pages, and the two current roundups. Seed restaurants that needed a search to find their current domain (Jackson Grill, Packing House, MOXIE, Alioto's, Pizzeria Di Lusso, The Steerage) could not be fully chased.
- **Tock (exploretock.com) returns HTTP 403** to automated fetches on every page tried (Saint Kate omakase, Lupi & Iris, il ponte, Bacchus, Pfister Blu, Diplomat, Ca'Lucchenzo, Goodkind, Nadi Plates). Availability/sold-out status and deposit terms for Tock-ticketed dinners are therefore unverified.
- **OpenTable experience pages time out** (60s) on every attempt (Saint Kate Studio, Birch, EsterEv, Morel, Mason Street Grill, aya). Prices for OpenTable-booked dinners come from the restaurant site or the Journal Sentinel.
- **Toast experience page** (Relish) returned 403.
- PDF menus (Lupi & Iris dinner, il ponte, Le Reve, Cassis) were downloaded and text-extracted locally with PDFKit; the Lupi & Iris lunch PDF is image-only.

## Searches run (WebSearch)

1. `Milwaukee New Year's Eve 2026 restaurant dinner prix fixe December 31 2026` (extended)
2. `OnMilwaukee New Year's Eve 2026 dinners Milwaukee restaurants`
3. `Milwaukee Journal Sentinel New Year's Eve 2026 restaurants where to eat`
4. `OpenTable New Year's Eve Milwaukee 2026 experiences`
5. `Milwaukee Magazine New Year's Eve 2026 dining guide`
6. `Shepherd Express New Year's Eve 2026 Milwaukee dinner`
7. `exploretock Milwaukee "New Year's Eve" 2026 dinner`
8. Six further targeted OR-queries (steakhouses, hotel restaurants, Bay View/Walker's Point chefs, suburbs, supper clubs, La Merenda) were refused - budget exhausted.

## Primary discovery sources (2026-confirmed)

| Source | URL | Date | Use |
|---|---|---|---|
| Journal Sentinel "Special New Year's Eve dinners at Milwaukee-area restaurants in 2026" (Yahoo syndication) | https://www.yahoo.com/lifestyle/food-drink/articles/special-eve-dinners-milwaukee-area-110404394.html | updated Dec 10, 2026 | 19 restaurants; reservation links dated 2026-12-31 |
| North Shore Family Adventures "Milwaukee New Year's Dining Guide 2027" | https://www.northshorefamilyadventures.com/holiday-guides/new-year-restaurants | updated Dec 29, 2026 (hours checked Dec 25-26) | 70-row hours table incl. NYD; third-party, used for corroboration and for restaurants with no official posting |
| Bartolotta "New Year's Eve Events 2026" | https://www.bartolottas.com/events/new-years-eve-bartolotta-restaurants | live, Thursday Dec 31 | 9 restaurants, each with a `/specials/new-years-eve-menu` page |
| Saint Kate events calendar | https://www.saintkatearts.com/events | live, dated 2026-12-31 | Studio dinner, Dark Room omakase, The Bar party, NYE Breakfast, Jan 1 "NYE Encore" |
| Discover Milwaukee's own NYE page | https://www.discover-milwaukee.com/new-years-eve-milwaukee | "verified Nov 2, 2026" | Most 2026 prices listed as TBA there - now superseded by this research |

## Sources that turned out to be 2025 (do NOT use for 2026 facts)

- Milwaukee Magazine https://www.milwaukeemag.com/milwaukee-new-years-eve-2026/ - despite the URL, article is dated Dec 22, 2025 and covers Dec 31, 2025 (Mason Street $84, Lupi $155/$50, Bacchus $130 wine-paired, Lake Park $125, Le Reve $90/$100, Movida $55, Saint Kate omakase 20 courses, Agency murder mystery $155, Lakefront Swedish NYE, Charles E. Fromage, Honeypie kids-eat-free, The INN Hartland, Outsider party).
- Urban Milwaukee https://urbanmilwaukee.com/?p=758653 - Dec 28, 2023 guide (42 choices). Historical only.
- OnMilwaukee NYE events guide - 2023; no 2026 dinner roundup found.
- WUWM "5 Milwaukee fine dining spots" - Dec 2024.

## Verification results by restaurant

### Confirmed at official source (high confidence)
- Bacchus, Lake Park Bistro, Harbor House, Ristorante Bartolotta, Joey Gerard's, Mr. B's Brookfield, Mr. B's Mequon, The Commodore - full NYE menus with prices on bartolottas.com; all closed New Year's Day. Hour conflicts: Lake Park 5-9 (restaurant page) vs 5-10 (menu page + JS); Mr. B's Brookfield 4-9 (events page) vs 4-10 (menu page). Price conflict: Ristorante Bartolotta $125 (events page) vs $130 (menu page + JS).
- Lupi & Iris - site states Thursday, December 31, 2026; lunch $55+ and dinner $155+ "plus tax & service charge"; closed Jan 1-3, 2027.
- il ponte - $95+ plus tax and service charge, three courses; PDF named NEW-YEARS-EVE-2026.
- Le Reve - PDF "Bonne Annee 2027": 3 courses $95 / 4 courses $110 / pairings $35 (up from $90/$100/$40).
- Saint Kate Studio ($105 per JS; hotel page gives hours 5-10) and Dark Room omakase ($175, 7 PM, 14 seats, Tock).
- CASSIS - dedicated /nye page: 5 courses from $110, 4-10 PM; late-night bar menu 11 PM-1 AM.
- Tofte's Table (Waukesha) - $175 incl. pairings and gratuity, 21+, nonrefundable Resy tickets, Dec 31, 2026.
- Five O'Clock Steakhouse - NYE hours 3-8 PM, closed Jan 1; no holiday menu (regular menu only).

### Partially confirmed (medium)
- Mason Street Grill - specials page confirms NYE prix fixe 4-10 PM + bar to 1 AM but no price (NSFA says $125; 2025 was $84).
- Sanford - reservations page confirms open NYE, phone-only, bookings opened Nov 29; $140/5 courses/5:30 start from JS.
- aya, Birch, EsterEv, Saffron - JS details; official sites carry nothing about NYE.
- Il Cervo - restaurant event page (slug new-years-eve-2026) shows amuse + 4 courses, no price; JS says "five-course $120"; NSFA says $20 deposit per guest, 4-11 PM.
- Amilinda - homepage embeds an Instagram post about a Portugal-inspired New Year's menu "booking up quickly"; the identical description appeared in the Dec 2025 Milwaukee Magazine piece, so confirm the post year by phone before publishing.
- MOVIDA - NYE unlimited tapas 6-10 PM and dollar-tapas happy hour 3-6 PM confirmed; price not posted (regular $49; 2025 NYE $55); 20% service charge.
- The Diplomat - "Reserve NYE 4 Course" Tock experience slug new-years-eve-2026; price unknown.
- Shakers Cigar Bar - "A Gatsby New Year's Eve" Dec 31, 2026 7 PM-2 AM; prix fixe + champagne tables via coordinator; $150/4 courses and 8:30 sold-out claim are NSFA only.
- The Pasta Tree - NYE 4-9 PM, closed Jan 1, Toast reservations; $15 deposit claim is NSFA only.
- Relish Supper Club (Germantown) - hours and live music confirmed; menu/price unknown.
- Bridgewater, Edison, Onesto, Smoke Shack (Benson's group) - JS lists specials with item prices; none posted on their sites.

### Third-party only (low) - included in JSON with low confidence
- Braise ($85/4 courses), MOXIE Whitefish Bay ($75/4 courses + tax & tip), Avli (buffet $80 / $25 kids), Nadi Plates (6-10 PM, Tock), High Stakes by Bartolotta ("Menu and Hours to Come"), Morel (banner only).

## Dead ends, closures, and exclusions (name - URL - reason)

- **La Merenda / Engine Company No. 3** - https://www.lamerenda125.com/, https://www.enginecompany3.com/ (404), https://enginecompany3.com/ (404) - 2025 dinner-plus-party ($80/$90/$70) not re-posted for 2026 anywhere reachable. Excluded as unconfirmed.
- **Ardent** - https://www.ardentmke.com/ now 301-redirects to an unrelated site (embassy.kazakhembus.com). Status unknown; excluded.
- **Jackson Grill** - https://www.jacksongrill.com/ is a GoDaddy parked/for-sale page. Likely closed; excluded.
- **The Packing House** - thepackinghousemke.com does not resolve; packinghousemke.com returns 403. Not verifiable.
- **Story Hill BKC** - https://www.storyhillbkc.com/ returns 403. Not verifiable.
- **Lazy Susan** - https://www.lazysusanmke.com/ HTTP 526. Not verifiable.
- **Kindred on KK** - https://www.kindredonkk.com/ HTTP 522. Not verifiable.
- **Bavette La Boucherie** - www and bare domain both 404. Not verifiable.
- **Rare Steakhouse** - raresteakhouse.com serves the Paris location site; Milwaukee NYE not found.
- **Carnevor** - https://www.carnevor.com/ has an image named `CarnevorNYDayHours2027.png` (unreadable) and no NYE menu text. Hours likely posted as image only.
- **Eddie Martini's** - https://eddiemartinis.com/ - closed Friday Jan 1, 2027; no NYE menu posted (regular menu presumed).
- **Odd Duck** - https://www.oddduckrestaurant.com/events - no NYE event listed; closed Jan 1-4, 2027.
- **Goodkind** - https://www.goodkindbayview.com/ - regular hours say closed Wed-Thu (Dec 31 is a Thursday); no NYE/NYD posting; NSFA says "call about availability, brunch sold out." Excluded.
- **Ca'Lucchenzo** - https://www.calucchenzo.com/ - closed Jan 1-2; no NYE menu posted; Tock blocked.
- **DanDan** - https://www.dandanmke.com/ - no NYE/NYD 2027 posting (only a review mentioning the NYD dim sum brunch). Belongs to the NYD-brunch slice if confirmed.
- **Zarletti, Third Coast Provisions, Buckley's, Blue Bat Kitchen, Tre Rivali/The Outsider, Kinn/Sorella** - official sites show no NYE menu or event as of Dec 29.
- **Honeypie Cafe** - https://www.honeypiecafe.com/ - no reservations, no NYE posting (2025 kids-eat-free promo not repeated online). Excluded.
- **Cafe Benelux / Cafe Hollander / Centraal (Lowlands)** - NSFA: regular menu only on NYE. Not a holiday menu; excluded.
- **Iron Horse Hotel** - https://www.theironhorsehotel.com/happenings/new-years-eve-leather-and-lace-party/ - party only (free GA / $80 VIP), no dinner. Belongs to parties slice.
- **Saint Kate - The Bar** - 3 PM-2 AM party with balloon drop and toast; no dinner. Parties slice.
- **Blu at The Pfister** - Tock event 619829 (403); party package with Moet; NSFA says sold out. Parties slice.
- **Bryant's Cocktail Lounge** - cocktail packages $35/$58 + 20% gratuity; not a dinner. Parties slice.
- **The INN (Hartland), Hunt Club/Crafted Italia (Lake Geneva), Blue Harbor (Sheboygan)** - outside geographic scope; appear in NSFA only.
- **Alioto's (Wauwatosa), Pizzeria Di Lusso (Shorewood), The Steerage and Twisted Willow (Port Washington)** - domains tried did not resolve or returned a bare "Home"; NSFA lists Alioto's specials $30-$48 (4-8 PM), Di Lusso 4-9 PM, Steerage prix fixe 5-9 PM, Twisted Willow curated menu 3-6 PM. Not verifiable without search; excluded from JSON.
- **Cooper's Hawk, P.F. Chang's, The Melting Pot** - chains; excluded.

## Follow-ups recommended before publishing

1. Phone-confirm prices for Mason Street Grill, MOVIDA NYE tapas, The Diplomat, Shakers, Braise, MOXIE, Avli.
2. Confirm Amilinda's Instagram post is the 2026 menu.
3. Re-check High Stakes by Bartolotta page for posted menu/hours.
4. Resolve hour conflicts at Lake Park Bistro (5-9 vs 5-10) and Mr. B's Brookfield (4-9 vs 4-10), and Lupi & Iris dinner header (5:30-11:59) vs body (5-9:45).
5. When search budget refills: Jake's (Pewaukee), Packing House, Story Hill BKC, Alioto's, Steerage, Pizzeria Di Lusso, Hyatt/Hilton Miller Time Pub, Agency at Dubbel Dutch (2025 had a $155 murder-mystery dinner).
