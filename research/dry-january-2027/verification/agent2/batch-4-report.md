# Agent 2 (Menu, Platform and Product-Label Verification) - Batch 4 Report

Verified Wednesday, Dec. 30, 2026, 08:39-08:55 America/Chicago. 45 packet rows (restaurants with NA programs, coffee/tea houses, breweries, mocktail bars, one date-night venue). Output: `verification/agent2/batch-4.json` (45 objects, packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 24 |
| PARTIAL | 20 |
| NOT_CONFIRMED | 1 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL was used for two situations: (a) operating + address confirmed but the NA list has no prices or no ABV (BelAir, People's Park, Five O'Clock, Mader's, Reefpoint, Hoyt Park, Cubanitas, most coffee houses); (b) operating + address confirmed but the drink menu was unreadable or carries no NA item at all (Zarletti, Fermentorium, Foxtown, Fiddleheads x2, Stone Creek WFB, Cedarburg Cultural Center). In case (b) `offering_confirmed` is `false` so the editor can tell them apart.

## Method

1. Fetched every starting URL with WebFetch (about 110 fetches in total), then the business's own hours/locations page, drink menu or menu PDF, specials page and, where linked, the Toast/Resy/OpenTable/Untappd page.
2. Six menu PDFs (Bar Centro, Joey Gerard's, Mader's, Explorium, Le Rêve wine list, Cubanitas 2026 drink menu, plus Foxtown food/happy-hour and Stone Creek Winter 2026) were saved by WebFetch and text-extracted locally with pypdf in a scratch venv (`python3 -I`). Squarespace PDFs required following a 302 to static1.squarespace.com.
3. Recorded every NA item with its verbatim section label, price and any ABV statement; bitters and NA-spirit brands go in `possible_alcohol_ingredients`. Did not infer 0.0% from "non-alcoholic".
4. Maker check: Spiritless' site confirms Kentucky 74 (used in Café Hollander's and Buckatabon's "Faux-Fashioned") is a "distilled, non-alcoholic bourbon alternative". Athletic Brewing's site returned HTTP 429 then 404, so the maker's ABV for Free Wave could not be read.
5. One WebSearch used (Jake's Restaurant operating status). No ordering, booking, registration or logins.

## Notable findings for the editor

**Alcohol in "NA" items (offering_contains_alcohol = true)**
- Café Hollander Wauwatosa and Brookfield: the Bier menu prints `Athletic Free Wave 0.5%` with no less-than sign (every other NA bier shows `<0.4%`, `<0.5%` or `0.0%`; the Mequon page rendered the same line as `<0.5%`). Almost certainly a typographic slip, but at face value it meets the 0.5% threshold. Confirm against the can label or avoid quoting Free Wave's ABV.
- Tofte's Table: the venue's own menu states "The N/A beers do contain 0.5% ABV therefore are legally categorized as an alcoholic beverage. You must be 21 or older to order the N/A Beer." Zero-proof cocktails and de-alcoholized wines "may include ... up to 0.5% ABV." Present as low-alcohol, not 0.0%.

**THC/CBD on the same menu**
- Water Street Brewery (all three rows): `Alto Infused Seltzer $11.00 - THC 4mg - CBD 5mg (N/A)` sits in the drink menu's N/A-tagged items. Flagged `thc_or_cbd: true`; do not list as an NA option. The alcohol-free standouts there are Heineken 0.0 ($5) and house root beer ($3).
- Bar Centro: a `THC / CBD SELTZERS` section (Kind Oasis Delta-9 THC seltzers $7-$8, Goodland CBD $8) sits beside the five-item `VERGINALE` zero-proof section. Verginale drinks themselves are not THC; flag left false, noted.

**Bitters / NA-spirit ingredients in mocktails**
- Faux-Fashioned (Café Hollander x3, Buckatabon): Fee Brothers aromatic bitters + Kentucky 74. Bar Centro Fellini and Donaggio: bitters. Stillery Not So Old Fashioned: Angostura + cherry vanilla bark bitters. Joey Gerard's Fashionably Late explicitly uses "Fee Brothers Aromatic Alcoholic Free Bitters".
- People's Park "N.A Aperol Spritz" is built on "Spritz Del Conte Classic" with no ABV given; name borrows an alcoholic trademark. Phone-check advised.

**Probable closure**
- Jake's Restaurant (21445 Gumina Road): the only reachable site is `jakes-restaurant-archive.getbento.com` (no hours, no dated content); a July 11, 2024 Journal Sentinel/AOL report says it was temporarily closed and in foreclosure; OpenTable timed out three times (a search snippet called it permanently closed). Marked NOT_CONFIRMED, operating_status unknown, with a recommendation to exclude unless a phone call (262-781-7995) proves otherwise. I did not mark CLOSED because I did not personally see a permanent-closure statement on an acceptable source.

**Address and framing notes (none material)**
- BelAir Cantina's own header shows Brookfield at 3270 N 126th St while its Locations page shows 250 High Street (packet value).
- Jack Pandl's prints "Milwaukee, WI 53217" (packet: Whitefish Bay). Jake's prints Brookfield (packet: Pewaukee).
- Hop Yard Ale Works - The Falls prints no street address anywhere; N88W16521 Main Street appears only in a gift-card URL slug. PARTIAL for that reason.
- Explorium Greendale: site prints 5300 S 76th Street without the packet's "Unit 1450A".
- Hoyt Park: site says "now OPEN year-round" (indoor/outdoor) and lists the Grand Hall as rentable; it never describes a "winter beer garden in the Grand Hall". Hours block omits Fri/Sat.
- Cedarburg Cultural Center: January 2027 program confirmed via weekday-dated Dec 31/Jan 1 closures; "Full bar available" at the open mic; no NA drink is described, so do not imply mocktails.

**Hours gaps**
- Five O'Clock Steakhouse publishes no hours on any reachable page (OpenTable timed out). Fermentorium's block is labelled "Holiday Hours" with Friday CLOSED. Water Street Brewery hours omit Monday.

**January 2027 content seen**
- Explorium: Dry January post ("Our bars have a zero-proof menu, not a sad corner of one"), Jan 26 anniversary dinner, open Jan 1 11-10.
- Five O'Clock: portion of all January sales donated to MADACC.
- Bar Centro: Jan 7 Jazz Jam with drink specials; closed Dec 31 and Jan 1.
- Closed Jan 1, 2027: Eddie Martini's, Joey Gerard's, Mr. B's, Cedarburg Cultural Center, Bar Centro.

## Tool limitations

- Blocked / unreadable: order.toasttab.com (403), Untappd business embed (empty), incentivio ordering (empty JS), kyoo.tech ordering (not attempted after PDF proved food-only), jakes-restaurant.com (empty), OpenTable pages (timeouts x5), athleticbrewing.com (429/404), spiritless.com product page (429; homepage read).
- Image-only menus: Zarletti (2025 wine list), Fiddleheads (DrinkMenuHoliday2026), Stillery core cocktail menu, Java Dock specials, Cafe Corazón none.
- JS-only shell: Fermentorium drink menu.
- Corazón hours pages (/contact, /hours-location) 404; hours came from /locations. Water Street "Mocktails" link (menu_id=1174164) rendered no items.
- PDF extraction caveats: Le Rêve's letter-spaced layout scrambled the pairing of three spirit-free cocktail names to their ingredient lines; Cubanitas' "Mocktail Version Available" marker glyphs did not survive extraction; Mader's PDF is OCR-quality and dated 10.1.24.

## Hand-check list

1. Jake's Restaurant - confirm closed; exclude.
2. Café Hollander - Athletic Free Wave "0.5%" vs "<0.5%".
3. Tofte's Table - decide how to word the 0.5% / 21+ N/A beer note.
4. Water Street Brewery - keep the THC seltzer out of any NA list; confirm whether a mocktail list exists in-house.
5. Zarletti, Fermentorium, Foxtown, Fiddleheads - no readable NA item; either read menus in a browser or drop.
6. Hop Yard The Falls - confirm street address.
7. Le Rêve - open the PDF to pair cocktail names with ingredients.
8. Five O'Clock - obtain hours.
