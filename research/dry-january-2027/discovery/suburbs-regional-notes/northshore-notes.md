# North Shore research notes — Dry January 2027 / "Milwaukee without drinking"

Research window: 2026-12-30 ~00:55–01:30 CST (America/Chicago). All retrieval times in the JSON are approximate to the nearest 5 minutes.

## Towns searched
Shorewood, Whitefish Bay, Glendale (incl. Bayshore), Fox Point, Brown Deer, Mequon, Thiensville. Also included Bayside-adjacent Schlitz Audubon Nature Center and North Shore Library because they were requested / serve Fox Point-Glendale.

## Tool limitations encountered
- WebSearch budget was exhausted after the first 6 queries (session-wide 200-call limit shared with other agents). All later discovery was by direct WebFetch of official domains I already knew. Some candidates (sauna studios, escape rooms, pottery/candle studios, pickleball, bowling, comedy in these towns) could not be discovered without search and are listed under GAPS below.
- Toast online-ordering pages (order.toasttab.com) return HTTP 403 to WebFetch: Foxtown Brewing, Sprecher's Restaurant & Pub Glendale, Bavarian Bierhaus, Highland House ordering, Café Hollander ordering all blocked. Highland House and Café Hollander had readable menus on their own domains, so those were used instead.
- Marcus North Shore Cinema (Mequon) pages are JavaScript-rendered; WebFetch returned empty content twice. Not recorded.
- Lynden Sculpture Garden (River Hills; snowshoe rentals in past winters): site certificate expired at fetch; not recorded. Worth re-checking.
- Sprecher taproom food/drink menu is posted as an image; soda flight prices unreadable.
- Fiddleheads cafe drink menu is an image; prices unreadable.
- Camp Bar Shorewood "Santa Camp" menus are not in page text (images); no NA items could be read. Camp Bar site's "Coming Soon" list oddly includes "Camp Bar Shorewood"; the contact block lists 4044 N Oakland Ave with hours Mon-Thu 4pm-2am, Fri 3pm-2:30am, Sat 12pm-2:30am, Sun 12pm-2am.
- Bavarian Bierhaus drink menu is a PDF (read locally); its file metadata says last modified 2024-10-31, so it may be stale.

## Places checked with NOTHING NA-specific on the current online menu
- Bavarian Bierhaus (Glendale): beers page and drink-menu PDF list no NA beer / alkoholfrei / mocktails. Only Root Bier Float ($4) and kids' small drinks.
- Foxtown Brewing (Mequon): draft list is an Untappd embed (unreadable); no NA/hop water in page text. Toast 403.
- Sprecher Brewery Taproom (Glendale): craft sodas are the NA option; no NA beer or mocktail list posted; no prices.
- Draft & Vessel Shorewood: group site says "wine, gluten-free, NA, and THC options" but no NA products named; tap list not in text.
- Remington's River Inn (Thiensville, 130 S Main St): posted menu is food-only (no drink sections).
- Mequon Public Market / Fenwick's Pub: no drink menu posted.
- Hubbard Park Lodge (Shorewood): no drink items posted; beer garden menu on a separate domain (seasonal).
- Stone Creek Whitefish Bay: no NA-specific list; winter menu is a PDF (URL not captured). Note it SERVES alcohol (4 taps, canned cocktails, self-serve wine).
- Colectivo Shorewood (4500 N Oakland Ave): closes 6pm daily; seasonal Ube Vanilla Matcha and Honey Ginger Fizz named; no alcohol statement. Colectivo Whitefish Bay page URLs returned 404 (both colectivo.com/cafes/whitefish-bay and /pages/whitefish-bay) — location status unverified.
- Stone Creek Shorewood (4106 N Oakland) and Glendale (6969 N Port Washington Rd): close 7pm; no NA-specific program.
- North Shore Boulangerie (4401 N Oakland Ave, Shorewood): coffee/espresso only; hours conflict on page (Wed-Sat 7-5 vs Tue-Sat 7-6); Sun 7-3.
- Jose's Blue Sombrero: official site now lists ONLY Mt. Pleasant (6430 Washington Ave). No Whitefish Bay/North Shore location on site — treat North Shore location as closed/absent.
- Café Hollander Mequon: see JSON (extensive NA list) — included.
- Highland House Mequon: see JSON ("Zero Proofs" section) — included.

## Could not reach / unverified (no record written)
- Buttermint (4195 N Oakland Ave, Shorewood; 2022 Milwaukee Magazine listed a "CosNOpolitan" mocktail): buttermintmke.com and buttermintfinerdining.com do not resolve (DNS). Possible closure — verify by phone/Google before any mention.
- Three Lions Pub (Shorewood): threelionspub.com returns HTTP 403 (www and bare).
- Harry's Bar & Grill (Shorewood): harrysbarandgrill.com redirects to a Detroit restaurant; correct domain unknown.
- Ferrante's (Mequon): ferrantesmequon.com does not resolve; correct domain unknown.
- The Cheel (Thiensville): thecheel.com redirects to an unrelated Oklahoma City business — domain lapsed; status unknown, possibly closed.
- Ruby Tap: it is in Wauwatosa, not a North Shore town; not checked.
- Anodyne and Interval coffee: no North Shore locations; not checked.
- Walter Schroeder Aquatic Center (Brown Deer): wsacswim.com / wsacswim.org do not resolve; wsac.org returns 403.
- Ozaukee Ice Center: public-skate page read (Sun 12-1:30pm, $6 + $4 rental) but street address not on any reachable page (/contact, /about 404).
- City of Mequon site (Rotary Park) — TLS handshake failure. Rotary Park amenities unverified.
- Shorewood Recreation Dept site — connection refused. Mequon-Thiensville, Nicolet, and Whitefish Bay rec-department URLs guessed and returned 404; open-swim schedules unverified.
- YogaSix Mequon page returned only generic chain content; no intro offer or address captured.
- X-Golf Glendale: playxgolf.com location URLs 404 — existence unverified.
- HotWorx Glendale (listed as a Bayshore tenant in Bayshore directory): hotworx.net studio URL 404.
- Board Game Barrister (Bayshore tenant): site redirects to online store; no events/hours captured.
- Bayshore (5800 N Bayshore Dr, Glendale): bayshorelife.com now redirects to a domain-for-sale page; bayshoretowncenter.com is live but events page says "Check back soon." Mall hours Mon-Wed 10-8, Thu-Fri 10-6, Sat 10-8, Sun 11-6. Directory tenants of interest: Hawaii Fluid Art (recorded), Board Game Barrister, Vibez Creative Arts Space, HotWorx, SereniTea, Four Winds Lounge, The Little Gym, Goldfish Swim School, Kids Empire. No cinema/arcade/bowling listed.
- Frank L. Weyenberg Library (11345 N Cedarburg Rd, Mequon; Mon-Thu 9-8, Fri 9-6, Sat 9-4, Sun 12-4): events calendar at flwlib.events.mylibrary.digital returned 403. No January programs captured.
- Whitefish Bay Public Library (5420 N Marlborough Dr): events calendar page shows unfilled template placeholders; only All Ages Storytimes (Jan 4, 6, 7 10am) visible on home page. Closed Dec 24, 25, 31, Jan 1.
- Shorewood Public Library events calendar: template placeholders; countycat calendar URL 403. Only the Dungeon Crawl Classics (Jan 7 & 14, 6pm) was readable.
- Wilson Park / Wilson Ice Arena (4001 S 20th St, Milwaukee — NOT North Shore): open skate Mon-Fri 12-2:30pm, Sat 2:30-4:30pm; Jan 1 noon-3 & 3:30-6:30; adult $6.75, junior/senior $5, rental $3.75. Recorded here only for reference.
- Milwaukee County Parks: Estabrook Park is NOT on the county sledding list; Kletzsch and Brown Deer are (recorded). Snowshoe/ski rentals only at Whitnall Park Clubhouse (south county). All county golf courses closed for season; no simulator info found on mke.golf.

## Closures / status changes found
- Jose's Blue Sombrero: no North Shore location on official site (only Mt. Pleasant).
- Buttermint (Shorewood): domains dead — likely closed (unconfirmed).
- The Cheel (Thiensville): domain lapsed — likely closed (unconfirmed).
- bayshorelife.com domain abandoned (Bayshore now uses bayshoretowncenter.com).
- Fox Point Village Ice Rink: not yet open for 2026-27 as of fetch (ice not safe).

## Dry January 2027 promotions found
- NONE in the seven towns as of 2026-12-30. No venue page mentioned Dry January 2027. Café Hollander and Highland House have year-round zero-proof sections but no January promo language.

## WATCHLIST — venues in/near these towns with past Dry January activity
- Sprecher Brewery (701 W Glendale Ave, Glendale) — "7 Sprecher Craft Mocktails" blog post dated Jan 6, 2022, promoting a family-friendly Dry January mocktail workshop at the brewery on Friday Jan 13 (year not printed; calendar fits 2023). https://www.sprecherbrewery.com/7-sprecher-craft-mocktails/ . Also covered by CBS58 "Sprecher Brewery shares 'Dry January' mocktails" and OnMilwaukee "sprecher-dry-january-mocktail-tasting" (years 2022-2023). Nothing for 2027 on taproom-events or news blog as of fetch.
- Café Hollander (Lowlands Group) — OnMilwaukee mocktails guide (Jan 13, 2023) lists Café Hollander 5900 W Mequon Rd; Lowlands has appeared in local Dry January TV segments (CBS58, Jan 2024). Current menu has "Free-Spirited Drinks" year-round. https://onmilwaukee.com/articles/mocktails-guide
- Buttermint (Shorewood) — Milwaukee Magazine mocktail roundup (Dec 2022) "CosNOpolitan". https://www.milwaukeemag.com/where-to-get-mocktails-in-milwaukee/ — venue status now doubtful.
- Camp Bar Shorewood — OnMilwaukee Dry January 2021 mocktail challenge listed 4044 N Oakland Ave. https://onmilwaukee.com/articles/dry-january-2021-mocktails — current menus unreadable.
- Lynden Sculpture Garden (River Hills, adjacent to Fox Point/Brown Deer) — winter snowshoe rentals in past seasons; site unreachable (expired cert) this pass.

## GAPS to fill with a later search budget
Sauna/cold-plunge studios, yoga intro offers (Shorewood/WFB/Mequon), escape rooms, pottery/candle studios, pickleball, bowling, comedy, Colectivo Whitefish Bay status, Three Lions Pub and Harry's menus, Ferrante's domain, Ozaukee Ice Center address, Schroeder Aquatic Center open-swim pricing, Rotary Park (Mequon) rink/sledding, Frank L. Weyenberg and WFB library January programs, Marcus North Shore Cinema deals.
