# Dry January 2027 discovery notes: breweries, NA brands, retail, dry bars

Researched 2026-12-30 (Wed). Companion to `breweries-brands-retail.json` (52 entries: 22 brewery/taproom, 17 brand, 10 retail, 3 alcohol-free-bar).

## Method and limits
- WebSearch: 13 queries run before the session-wide search budget (200 calls shared across agents) was exhausted; remaining work used WebFetch of official pages only.
- WebFetch blockers: indeedbrewing.com (403), totalwine.com (403), Shopify-hosted sprecherbrewery.com / rayswine.com / pointbeer.com product pages (429 rate-limit), torzalabrewing.com (522), several brewery domains that no longer resolve (see closures).
- Only facts stated on official pages are recorded as high confidence; third-party listings (BeerMenus, Untappd, directory sites, press) are flagged in each entry's `sources[].note` and `confidence`.
- No orders placed, no personal data entered.

## Searches run
1. Milwaukee brewery non-alcoholic beer Dry January 2026
2. Milwaukee alcohol-free bar dry bar sober bar non-alcoholic bottle shop
3. Wisconsin non-alcoholic beer brands hop water made in Wisconsin Milwaukee
4. Milwaukee breweries with non-alcoholic options hop water house soda taproom
5. Milwaukee non-alcoholic cocktails mocktail bar 2026 sober curious guide
6. Good City Brewing Explorium Hospitality Group acquisition
7. City Lights Brewing Milwaukee closed
8. 1840 Brewing Company Milwaukee closing
9. Enlightened Brewing Company Milwaukee closed
10. Eagle Park Brewing "Solid State" non-alcoholic beer
11. Lakefront Riverwest Stein NA / Eastside Dark NA / Extended Play ABV
12. Indeed Brewing Hoopla hop water Low Beam Milwaukee
13. Third Space Brewing hop water Mosaic Lime Citra Lemon
(Budget exhausted on: St. Francis Brewery status, Melms/Rebellion status, Wayfinder MKE, Hacienda Milwaukee taproom, Torzala NA, Milwaukee Brewing Co. closure.)

## Headline findings
- House-brewed NA beer in Milwaukee proper: Lakefront (3 year-round, "<0.5%"), Eagle Park Solid State (4 styles, "less than 0.5% alcohol by volume", launched 2026-01-12), Broken Bat (2 NA beers on draft "< 0.5%% ABV" [sic] + Sunday Hop hop water "0.0%").
- Hop water: Third Space (Citra Lemon, 0.0% per BeerMenus; NOT on official beer page), Indeed Milwaukee (Hoopla + Low Beam caffeinated; official site blocked fetch), Broken Bat Sunday Hop, Badger State Hoppy Water NA (Green Bay).
- Biggest Dry January 2027 brewery event: MobCraft NA FEST, Sat Jan 9 2027, 505 S 5th St; free NA sampling 12-3pm; vendors Eagle Park, Great Lakes Distillery, Lakefront, Sprecher, Potosi, Top Note Tonic, Mock & Co, Zero Proof Pass; speakeasy NA cocktails; NA beer floats; expanded NA menu all January.
- Zero Proof Pass Milwaukee 2027 is live with a participant list (brewery participants: MobCraft, Dead Bird, Pilot Project, Lion's Tail). Price/dates not on page; shop at zeroproofpass.square.site.
- No fully alcohol-free BOTTLE SHOP exists in Milwaukee. The only verified alcohol-free bar is HoneyBee Sage Wellness & Apothecary Cafe (Bronzeville), which also retails NA gin/whiskey/mezcal. The Counter Day Bar (Crossroads Collective) appears closed (food hall site: "We're permanently closed"). Inmoxicated (Racine) domain now redirects to an unrelated site; status unknown.
- Low-alcohol caution: Raised Grain "LowDown" is 2.5% ABV, not NA. Sprecher sells a 5% hard root beer in its taproom alongside sodas.
- Good City Brewing taprooms were sold to The Explorium Brewpub (Jan 2025); goodcitybrewing.com redirects to exploriumhospitality.com. Explorium brewpubs make house root beer and have a zero-proof cocktail menu.

## Breweries/taprooms checked with NO NA option published (or not verifiable)
| Brewery | Address | What official page shows |
|---|---|---|
| Gathering Place (Riverwest + Tosa) | 811 E Vienna Ave; 7208 W North Ave | Beer lineup has no NA/hop water/soda; lowest 4.5% |
| Lion's Tail Wauwatosa | 8520 W North Ave | "soda, and other non-alcoholic beverages"; Untappd menu has "NA | GF To-Go" heading but zero NA items (12/30/2026). 2027 Zero Proof Pass participant |
| Component Brewing | 2018 S 1st St #169 | Square menu did not render; nothing NA on main page |
| New Barons Brewing | 2018 S 1st St #170 | Beer page all alcoholic; lowest 4.0% |
| Perspective Brewing (West Allis) | 7508 W Greenfield Ave | Menu is an image (dated 12/10/26); unreadable |
| Vennture Brew Co. | (site redirects to square.site, rendered blank) | Not verifiable; coffee program known |
| Raised Grain (Waukesha) | 1725 Dolphin Dr | Only LowDown 2.5% ABV line; no NA |
| Water Street Brewery (Grafton/Delafield/Oak Creek) | see JSON | House WSB root beer only; no NA beer on menu |
| Foxtown Brewing (Mequon) | Foxtown Crossing | Menu is a PDF (April 2026) that could not be text-extracted; Mon-Thu 11-9, Fri-Sat 11-10, closed Sun |
| Inventors Brewpub (Port Washington) | 305 E Washington St | Drink menu behind 21+ age gate |
| The Fermentorium (Cedarburg) | 7481 WI-60 | Drink menu page did not render; Wauwatosa barrel house closed (Milwaukee Mag) |
| Big Head Brewing (Wauwatosa) | 6204 W State St | "sodas, waters" only; bigheadbrewing.com parked, bigheadbrewingco.com live |
| Explorium Distilled (Deer District) | 333 W Juneau Ave | Not checked for NA (former Good City Deer District) |
| Sprecher | 701 W Glendale Ave | Sodas yes; NO NA beer or hop water on beer page |
| Central Waters Milwaukee taproom | address not on site | "Mudpuppy Porter (NA)" only appears on MobCraft NA Fest float list, not on centralwaters.com |
| Torzala Brewing | - | Site returned 522 twice; Untappd vanity URL 404 |
| Biloba Brewing (Brookfield) | - | Site fetch failed twice; Untappd 404 |
| Ope! Brewing (West Allis) | 6751 W National Ave | opebrewing.com does not resolve; press shows 2026 events (operating) but NA not verifiable |
| Melms Brewing (Hartland) | - | melmsbrewing.com does not resolve; status unverified |
| Rebellion Brewing (Cedarburg) | - | rebellionbrewing.com does not resolve; status unverified |
| Hacienda Beer Co. | - | Official site lists only Baileys Harbor taproom; no Milwaukee taproom listed |
| Rock Bottom Milwaukee | - | rockbottom.com location pages 404/403 |
| Wayfinder MKE (ex-Good City East Side) | 2108 N Farwell Ave (press) | wayfindermke.com 404; status unverified |
| "Zymurgy" | - | No such Milwaukee brewery identified; skipped |

## Closed breweries (do not list)
- City Lights Brewing (Menomonee Valley): closed Jan 4, 2025. Domain now redirects to unrelated site. (Pre-closure reports said a rebrand would add NA brewing equipment; never happened.)
- 1840 Brewing (Bay View): closed June 29, 2025; West Bend taproom closed June 14, 2025. Solemn Oath (IL) plans taproom at 342 E Ward St.
- Enlightened Brewing (Bay View): closed Jan 5, 2025.
- Company Brewing (Riverwest): closed 2024 (per closure roundups).
- Stock House Brewing (Wauwatosa): closed; space is now Gathering Place Tosa.
- Supermoon Beer Co.: Bay View TAPROOM closed Aug 2026; brewery continues distributing.
- The Fermentorium Wauwatosa barrel house: closed (Milwaukee Mag).
- Good City Brewing taprooms: sold Jan 2025; Mequon closed; others rebranded under Explorium.
- St. Francis Brewery: stfrancisbrewery.com now serves unrelated Italian car-rental content (strong closure signal; not confirmed by news due to search budget).
- The Counter Day Bar / Crossroads Collective (East Side): food hall says "We're permanently closed."
- Milwaukee Brewing Co. (9th St): site is now Pilot Project Brewing (closure not re-verified this session).
- MobCraft: named among 2024 closures in press, but official site shows taproom open with 2027 event; treat as operating.

## Brand/origin cautions
- Untitled Art FLVR! NA: official site gives no HQ/production city; "Waunakee, inside Octopi Brewing" comes from Fabulous Wisconsin (Jan 2024). Official ABV wording "<0.5%ABV"; "brewed to full fermentation before the alcohol is removed."
- Best Day Brewing (CA) was said by Binny's blog to be brewed "under special arrangement in Milwaukee" - unverified; do not claim local origin.
- Years NA beer (on Pilot Project menu, "<0.5%"): origin unverified; do not call local.
- Go Brewing (Naperville, IL), Guinness 0, Bitburger 0.0 etc. are not Wisconsin brands even though widely poured.
- Top Note Tonic: "Midwest made," 414 phone; HQ city not stated on store page.
- Mock & Co: "Wisconsin made"; HQ city not stated.
- Lotza (called "local" by Urban Milwaukee N/A Day coverage): official site rendered blank; omitted from JSON.
- Soul Brew Kombucha (Bay View): no working official site; low confidence.
- No Wisconsin-made NA wine found. Wollersheim Sparkling Grape juice (Shepherd Express) is grape juice, not de-alcoholized wine.
- No Lakefront root beer found on lakefrontbrewery.com/beer.
- Hop-water producers located: Third Space, Indeed (Minneapolis HQ, poured in Milwaukee), Broken Bat (Sunday Hop), Badger State (Green Bay). Untitled Art makes an NA Grapefruit Radler.

## Retail notes
- Ray's Wine & Spirits is the only local liquor store with a dedicated online NA category (NA Wine / NA Spirits / NA Beer collections). Contents not retrieved (429).
- Discount Liquor, Downer Wine, Thief Wine, Waterford Wine: no NA category online; in-store stock unverified.
- Otto's Wine Cask: ottoswinecask.com / ottoswine.com do not resolve; not included.
- Total Wine (Brookfield/Greenfield): totalwine.com blocked fetch; omitted rather than guess addresses.
- Whole Foods: not checked (no official NA content expected to be store-specific).
- Sendik's and Metcalfe's appear as Mock & Co retail partners (brand-side evidence only).
- Online/shipping: drinkuntitled.com, sprecherbrewery.com, mockandco.com (free shipping 4-packs), drink-sans.com/shop.
- No dedicated NA retailer or NA delivery service serving Milwaukee was found.

## WATCHLIST: did Dry January promotions in 2026 (re-check first week of Jan 2027)
- MobCraft Beer: inaugural NA Fest Jan 17 2026 (free; vendors incl. Great Lakes Distillery, My Soul Kombucha, Untitled Art, Years, Zero Proof Pass, Sprecher); 11-item Dry January menu. CONFIRMED again for Jan 9 2027.
- Milwaukee Record N/A Day: 5th annual Jan 3 2026 at The Cooperage, 822 S Water St ($20 adv/$30 door; ~30 vendors incl. Lakefront, Third Space, Sprecher, Point, Best Day, Athletic, Top Note, Soul Brew, Lotza). Organizer says it plans to return in future Januaries; no 2027 date found. Check milwaukeerecord.com.
- Meta House Dry January fundraiser (Jan 2026): zero-proof specialty cocktails with proceeds donated at ~20 venues incl. Great Lakes Distillery, Agency, Boone & Crockett, Cafe Corazon (3), Lupi & Iris (NA pairing dinner Jan 24), Cloud Red (Dry January Social Jan 15), Flour Girl & Flame (Pizza & Mocktails Jan 22). Check metahouse.org for 2027.
- Eagle Park: launched Solid State Jan 12 2026; anniversary release/promo plausible Jan 2027.
- Lakefront: N/A Day vendor 2026; no own promo found.
- Draft & Vessel / Draft MKE group: rolled out "extensive" NA menus Jan 2026.
- Agency: $1 per NA cocktail to Meta House in Jan 2026.
- Zero Proof Pass: 2026 and 2027 editions (Milwaukee + Madison).
- Spectrum News / TMJ4 covered a Jan 4 2026 Dry January beverage festival (likely N/A Day).

## Open verification tasks before publishing
1. Call/visit Indeed Milwaukee for hours and hop water ABV wording.
2. Confirm Third Space hop water is sold at the tap room (official site silent).
3. Confirm Eagle Park Solid State is on draft/cans at Hamilton St.
4. Confirm HoneyBee Sage address/hours (official site contact page is garbled: lists Toronto/Denmark placeholders).
5. Get Zero Proof Pass 2027 price and valid dates from zeroproofpass.square.site.
6. Re-check Ray's NA collections and Sprecher soda product pages when not rate-limited (alcohol-free wording).
7. Verify Wayfinder MKE, Ope!, Melms, Rebellion, Torzala, Biloba, St. Francis status.
