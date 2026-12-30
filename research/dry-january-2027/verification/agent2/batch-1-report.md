# Agent 2 (Menu, Platform and Product-Label Verification) - Batch 1 Report

Verified Wednesday, Dec. 30, 2026, roughly 08:40-09:00 America/Chicago. 45 rows (breweries, bottle shops/brands, coffee and tea, mocktail bars). Output: `verification/agent2/batch-1.json` (validated with `python3 -I -c "import json..."`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 25 |
| PARTIAL | 14 |
| NOT_CONFIRMED | 6 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

NOT_CONFIRMED: indeed-brewing-company-milwaukee-taproom, eagle-park-solid-state-na-beer-line, scout-wine-merchants, azal-coffee, vennture-brew-co, jasher-s-organic-tea-house.

PARTIAL (operating + address confirmed, offering not or only partly seen): eagle-park-brewing-company-hamilton, third-space-brewing, sprecher-brewing-co-taproom-gift-shop, lion-s-tail-brewing-co-wauwatosa, draft-vessel-shorewood, central-waters-brewing-milwaukee-taproom, top-note-tonic, discount-liquor, downer-wine-spirits, zero-proof-pass-milwaukee-2027, anodyne-coffee-milwaukee-public-market, colectivo-coffee-lakefront, stone-creek-coffee-downer-cafe-kitchen, discourse-coffee-workshop-downtown.

## Method

1. Fetched every starting URL with WebFetch, then the business's own menu, product, hours, visit and event pages (about 130 fetches). Lens: the menu and the label. For each NA item I recorded the verbatim section label, price and ABV statement; I did not infer 0.0% from "NA" or "non-alcoholic".
2. Menu PDFs (Explorium Cocktails & NA, Anodyne Bay View and Bruce St, Stone Creek Downer) were saved by WebFetch and text-extracted locally with pypdf in a scratch venv (`python3 -I`). Image menus (Sprecher "Taproom Menu" JPG, Fiddleheads drink-menu PNG) were read visually.
3. Where a Shopify collection page rate-limited (429), I used the store's own `/search?q=non-alcoholic` endpoint (Ray's, Waterford, Mock & Co) - same first-party catalog, so treated as the business's own page.
4. WebSearch used twice, both for Jasher's Organic Tea House (packet had no URL); no official site exists, so it stays NOT_CONFIRMED.
5. No ordering, booking, registration or login anywhere.

## Tool limitations (what blocked me)

- **Toast (order.toasttab.com / toasttab.com)**: HTTP 403 on every URL (Lakefront to-go, Indeed, Eagle Park, MobCraft, Azal, Haven ordering). No Toast prices were read.
- **indeedbrewing.com** (with and without www): HTTP 403 on all paths. Indeed row is entirely unverified.
- **BeerMenus web_menus (250/251/252)** and **Untappd business embed (MobCraft 4044/12553)**: JS-only, returned empty text. Untappd venue page for Lion's Tail did render.
- **Shopify stores** (rayswine.com, waterfordwine.com, mockandco.com): collection/product pages returned 429 repeatedly; worked around via site search.
- **JS-only shells** with title but no body: shopthirdspace.com, scoutwinemerchants.com, vennturebrewco.square.site, zeroproofpass.square.site, Draft & Vessel "LIVE MENU" block.
- **blog.mobcraftbeer.com**: TLS certificate mismatch; the needed post was reachable at www.mobcraftbeer.com/2026/12/22/... instead.
- A Bash `curl` fallback for the 403 hosts was denied by the permission classifier; I did not retry it.
- Hours not published anywhere on blackhuskybrewing.com (home, contact, menu; /about and /about-hours 404).

## Alcohol, THC and label findings the editor should look at

- **Great Lakes Distillery**: the tasting room's "Low & No Alcohol" section contains "Crantini (Low Alcohol)" made with Good Land Cranberry Liqueur - it is alcoholic and must not be listed as NA. "A Dry Splash" ($10) is the zero-proof one. Lakefront N/A beers there are labeled "<0.5% ABV".
- **SANS Junipre**: maker's two pages disagree - GLD product page says "Less than 0.5% ABV", drink-sans.com says "0% Alcohol". Print "less than 0.5% ABV". Price $35 on drink-sans.com.
- **Potosi NA Golden Brew / NA Hazy IPA**: product pages show the ABV field as ".05%" "Alc/Vol" - almost certainly a typo for 0.5%; do not print 0.05% without confirming.
- **Broken Bat**: NA beers render as "< 0.5% %"; Sunday Hop hop water is "0.0 %". No prices on site.
- **Sprecher**: "Sprecher Hard Root Beer ... now with 5% ABV" is sold in the same taproom as the soft root beer; the only "Taproom Menu" image is a snack menu, so no soda prices.
- **Water Street Brewery**: "Alto Infused Seltzer" ($11, "THC 4mg - CBD 5mg (N/A)") sits in the beverage list next to Heineken 0.0 and the house root beer; "Spiked Root Beer" and "Root Beer Old Fashioned" are alcoholic.
- **Haven Cafe**: THC drinks (Indeed Turn Up 5mg THC; Indeed High Fiver 5mg THC/5mg CBD; BLNCD Watermelon Margarita 10mg THC) share the menu; the London Fog offers an optional 5 mg THC shot. The only labeled NA beer is "N/A Athletic Hazy" $6. Menu is marked "These are samples".
- **Indeed Brewing**: the only Indeed "NA" products seen this session are THC/CBD seltzers on Haven's menu; Indeed's own site is unreadable. I flagged `thc_or_cbd: true` on that basis - verify before listing Indeed as an NA stop.
- **Black Husky**: "NA Beer" section (8 imports, $5.50-$6.50, no ABV statements) plus Kind Oasis THC seltzers ($8) under "Other Options".
- **Discourse**: craft drinks use blackstrap/root beer/orange bitters and "bourbon essence"; "Lana del Fog" lists "n|a amaretto". No prices; menu URL slug is /drinks-2023.
- **Thief Wine**: Leitz "Zero Point Five" Pinot Noir (name implies up to 0.5%) and Zonin Cuvée Zero are the priced N/A wines ($10.50-$12.50).
- **HoneyBee Sage**: fully alcohol-free menu (numbered "Alcohol Free Craft Cocktails" $11-$14, teas $6.50/$16); RTD list includes Aplos (some Aplos variants contain hemp) and Leilo Kava - check the variant before describing.
- **Rochambo** lists "Root Beer" under its "Beer" heading.

## Dates, promos and address notes

- **MobCraft**: own site confirms NA Fest "Saturday, January 9, 2027", doors 11 AM, free NA sampling 12-3 PM, and "an expanded NA menu throughout the month of January". NA floats and SANS cocktails named, unpriced. Participating brands include Eagle Park, GLD, Lakefront, Sprecher, Potosi, Top Note, Mock & Co, Zero Proof Pass.
- **Zero Proof Pass 2027**: participant list is live (22 venues; six are in this batch: Dead Bird, Haven, HoneyBee Sage, Lion's Tail, MobCraft, Pilot Project); FAQ says passes run Jan 1-Dec 31; price unreadable (Square shop).
- **Explorium**: January 2027 dinners Jan 21 (Third Ward) and Jan 26 (Greendale) are ticketed food events, not NA specials; NYD Friday Jan 1 hours 11-10.
- **Closed Friday Jan 1**: Lakefront, Amorphic, Discount Liquor. Lion's Tail is open Jan 1, 2027 12-11 PM; Draft & Vessel NYD 2 PM-12 AM.
- **Address corrections/clarifications**: Central Waters Milwaukee taproom is 1037 W. Juneau Ave, 53233 (packet had none). Discourse downtown is 1016 N Broadway per its own visit page (packet noted Toast says 1020). Third Space zip is not printed on its site. Jasher's appears as both 2680 and 2690 S Kinnickinnic in press.
- **Eagle Park Solid State**: no page on eagleparkbrewing.com mentions it (/solid-state/ 404); the only sighting is MobCraft's NA Fest list ("Solid State Cran-Orange Sour (NA)").
- **Hours worth noting**: Canary Coffee open to 9 PM daily; HoneyBee Sage closes 7 PM; Thief and Waterford close 8 PM; Anodyne Walker's Point closes 4 PM.

## Hand checks recommended

Indeed Milwaukee taproom menu (browser), Eagle Park BeerMenus tap lists for Solid State, Third Space live tap list, Draft & Vessel live menu, Black Husky hours, Zero Proof Pass price, Scout Wine Merchants and Vennture Brew Co. sites in a browser, Azal Coffee Toast page, Jasher's Instagram/Google listing.
