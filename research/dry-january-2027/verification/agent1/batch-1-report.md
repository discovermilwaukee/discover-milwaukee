# Agent 1 (Official Source Verification) - Batch 1 Report

Verified Wednesday, December 30, 2026, roughly 08:40-08:52 America/Chicago. Lens: the business's own pages only (site, menu page or PDF, hours/visit/taproom page, maker product pages for brands). Third-party pages are cited only as secondary context and never used to upgrade a result.

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 26 |
| PARTIAL | 12 |
| NOT_CONFIRMED | 7 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

CONFIRMED (26): lakefront-brewery, mobcraft-beer, broken-bat-brewing-co, black-husky-brewing, amorphic-beer, dead-bird-brewing-company, pilot-project-brewing-milwaukee, the-explorium-brewpub, water-street-brewery, great-lakes-distillery-tasting-room, untitled-art-flvr, stevens-point-brewery, potosi-brewing-company-na, sans-junipre, mock-co, thief-wine-shop-bar, honeybee-sage, canary-coffee-bar, haven-cafe, rochambo, anodyne-bay-view, anodyne-walkers-point, colectivo-lakefront, stone-creek-downer, fiddleheads-wauwatosa, discourse-downtown.

PARTIAL (12): eagle-park-hamilton, third-space-brewing, sprecher-taproom, lion-s-tail-wauwatosa, draft-vessel-shorewood, central-waters-milwaukee, top-note-tonic, ray-s-wine-spirits, discount-liquor, waterford-wine-spirits, zero-proof-pass-milwaukee-2027, anodyne-milwaukee-public-market.

NOT_CONFIRMED (7): indeed-brewing-milwaukee (403 everywhere), eagle-park-solid-state (no maker page mentions it), downer-wine-spirits (static page, (c) 2024, no NA content), scout-wine-merchants (site renders title only), azal-coffee (Toast 403; own domain is a coming-soon page), vennture-brew-co (Square site is JS-only), jasher-s-organic-tea-house (no official page exists; press only).

## Method

1. Fetched every starting URL with WebFetch, then followed the site's own menu / beer / taproom / hours / visit / FAQ / events pages and, for brands, the individual product pages to get the ABV statement verbatim.
2. Recorded ABV statements exactly as printed and did not infer 0.0% from "NA", "non-alcoholic", "zero proof" or "mocktail". Where a page printed something odd I kept it as printed (Broken Bat "< 0.5%% ABV"; Potosi ".05% Alc/Vol").
3. Menu PDF (Explorium "Cocktails and NA"): WebFetch saved the binary; extracted text locally with pypdf in a scratch venv (`python3 -I`). Noted that PDF column order interleaves, so the NA-section mapping follows ingredient lists.
4. WebSearch used 3 times (the batch cap): Jasher's (no starting URLs), Indeed (all own URLs 403), Vennture (own site JS-only). None produced an official page that could be fetched; results treated as secondary only.
5. For retail/brand rows I looked for the NA category or product on the business's own site and for a Dry January display/sale statement; none of the five bottle shops publishes a Dry January promotion.
6. Nothing was ordered, booked, registered or logged into. Age gates ("Are you 21?") were passed only in the sense that the fetched HTML contained the content behind them.

## Tool limitations

- **HTTP 403 (blocked):** indeedbrewing.com (root, /milwaukee, www /visit/milwaukee, www /thc/milwaukee), order.toasttab.com and www.toasttab.com (Indeed to-go, Azal Coffee).
- **HTTP 429 rate-limited:** rayswine.com collection pages (seven attempts across /non-alcoholic, /NA-Beer, /NA-Wine, /NA-Spirits) and mockandco.com product pages (three attempts). Ray's home page and Mock & Co home/about/where-to-buy pages did load.
- **JS-only / empty renders:** Eagle Park Hamilton tap and to-go lists and both BeerMenus fallbacks (web_menus/250 and /251); shopthirdspace.com; MobCraft Untappd menu embed; Explorium Third Ward tap list; Draft & Vessel "LIVE MENU"; Dead Bird /beer; Eagle Park beer finder; zeroproofpass.square.site; vennturebrewco.square.site; scoutwinemerchants.com (title only on every path).
- **Image-only menus:** Fiddleheads cafe menu, Water Street "Green Sheet" specials, Ray's holiday-hours banner.
- **Unread PDFs:** Anodyne cafe menus (2025 PDFs), Stone Creek Winter 2026 menu, Water Street food/drink PDF; these are coffee/food menus and were not needed for the NA fields.
- **404s:** Dead Bird /new-page-2, Scout /contact and /shop, Top Note /pages/find-us, Anodyne /pages/public-market (guessed).

## For the editor to check by hand

1. **Third Space Brewing** - no NA beer or NA drink on any own page (beer list is 7 beers, 5.0%-6.5%). Flagged as a material contradiction inside a PARTIAL. Drop unless another agent sees an NA item on the live tap list.
2. **Lion's Tail Wauwatosa** - the live Untappd menu (activity Dec 30, 2026) has no NA section; the site only says "other non-alcoholic beverages are also available." Zero Proof Pass lists them as a 2027 partner, so something may exist off-menu.
3. **Eagle Park Solid State** - the NA line is not mentioned anywhere on eagleparkbrewing.com that I could read; the only reference is MobCraft's NA Fest page ("Solid State: Cran-Orange Sour (NA)", "New School Sour: Berry (NA)"). Do not print an ABV without a maker page.
4. **Potosi NA** - product pages print ".05% Alc/Vol" (almost certainly 0.5%). Quote carefully or omit the number.
5. **Sprecher** - no NA beer exists on the site; the Dry January angle is craft soda. Sprecher Hard Root Beer is "Now with 5% ABV" and sold in the taproom - make sure copy does not blur the two.
6. **Great Lakes Distillery** - the "Crantini (Low Alcohol)" uses Good Land Cranberry Liqueur; honestly labeled, but it must not be listed as NA. "A Dry Splash" ($10) and Lakefront NA beers ($6, "<0.5% ABV") are the NA items.
7. **Discourse Coffee** - several "Craft" drinks list bitters, "bourbon essence" and "n|a amaretto"; fine as coffee drinks, but not strictly alcohol-free. Own site says 1016 N Broadway; Toast slug says 1020.
8. **Water Street Brewery** - locations page also lists "The Brewery" at 1101 N Water St, Milwaukee (open Wed-Sun, late), which the packet omits. Only NA beer is Heineken 0.0 ($5); menus "vary by location." Site has no copyright year; newest artifact is a Feb 2026 image.
9. **Dead Bird** - footer is "(c) 2020"; hours are posted and ZPP lists them for 2027, but a quick call would help.
10. **Downer Wine & Spirits** - static page with 2024 copyright and no NA content; verify it is still open before listing.
11. **Ray's Wine & Spirits** - the NA collections exist in the nav (NA Wine / NA Spirits / NA Beer / Mixers) but every collection page 429'd; pull a few products by hand.
12. **Rochambo** - weekend hours printed "8-12 pm" (8am-noon vs 8am-midnight); confirm before saying open late.
13. **Zero Proof Pass** - price and explicit 2027 validity dates were unreadable (shop is JS-only; FAQ's Jan 1-Dec 31 rule uses a 2026 example). Home page copyright still says 2025.
14. **MobCraft** - strongest Dry January event: NA Fest "Saturday, January 9, 2027" with a free NA sampling 12-3pm and an "expanded dry January menu"; note "under new ownership." Everyday NA menu names/prices live in an Untappd embed that did not render.
15. **Holiday closures seen:** Lakefront closed Fri Jan 1 (NYE limited menu 11am-2pm); Amorphic closed Jan 1; Explorium open Jan 1 11am-10pm; Lion's Tail open Jan 1 noon-11pm; Discount Liquor closed Jan 1.

## Summary

45 rows: 26 CONFIRMED, 12 PARTIAL, 7 NOT_CONFIRMED, 0 CONTRADICTED/CLOSED. No permanent closures found. No item presented as NA was found to be 0.5% ABV or higher; the only alcohol-adjacent catches are GLD's honestly labeled "Crantini (Low Alcohol)" (cranberry liqueur), Sprecher's 5% hard root beer sitting beside its sodas, kombucha on several menus with no ABV printed, and Discourse's bitters/"bourbon essence" coffee drinks. THC products are sold alongside NA items at Lakefront (High Jinx), Black Husky (Kind Oasis), Water Street (Alto), Haven (Indeed/BLNCD) and Draft & Vessel; none of the NA items themselves are THC. Address corrections: Central Waters Milwaukee is 1037 W. Juneau Ave 53233 (packet had none); Explorium zips 53203/53129/53222; Water Street has a fourth, Milwaukee location; Discourse own site says 1016 N Broadway. Brands with no Milwaukee address (Untitled Art, Point, Potosi, SANS/Boundless, Top Note, Mock & Co) have ABV statements recorded verbatim from their own product pages where present; local availability is shown on own pages only for SANS (GLD tasting room), Untitled Art (Amorphic menu) and Mock & Co (stockist list).
