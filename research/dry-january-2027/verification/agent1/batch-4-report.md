# Agent 1 (Official Source Verification) - Batch 4 Report

Verified Wednesday, December 30, 2026, approx. 08:38-09:10 America/Chicago. 45 packet rows; 45 result objects written to `batch-4.json` in packet order.

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 25 |
| PARTIAL | 19 |
| NOT_CONFIRMED | 0 |
| CONTRADICTED | 0 |
| CLOSED | 1 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

CONFIRMED: Café Corazón (Riverwest/Brown Deer row), La Dama, Bar Centro, Café Hollander x3, Buckatabon, Tofte's Table, ParkSide 23, Highland House, Cooper's Hawk Brookfield, Eddie Martini's, Joey Gerard's, Fleming's Brookfield, Jack Pandl's, The Stillery Grafton, Explorium Greendale, Le Rêve, Cubanitas DTS, Artisan 179, Water Street Brewery Grafton, Fiddleheads (3-cafe row), Java Dock, Fiddleheads Thiensville, The Steaming Cup.

PARTIAL: BelAir Cantina (no prices; Brookfield address conflict on site), People's Park (no prices), Mr. B's Mequon (only a happy-hour mocktail), Zarletti Mequon (no NA item anywhere on site), Five O'Clock (no prices, no hours published), Mader's (Oct 2024 PDF, no prices), Cafe Corazon Brown Deer (menu not tied to Brown Deer), Fermentorium Cedarburg (drink page empty), Water Street Delafield and Oak Creek (shared menu labeled Grafton), Hop Yard The Falls (address not printed), Foxtown (no NA item readable), Reefpoint (no prices), The Landing at Hoyt Park (no prices; Grand Hall not named), Blue Collar Delafield (no prices), Qahwah House Oak Creek (no prices), Cafe De Arts (no prices/ZIP), Stone Creek Whitefish Bay (no drink prices), Cedarburg Cultural Center (no NA offering; alcohol at events).

CLOSED: Jake's Restaurant (21445 Gumina Rd).

## Method

1. Fetched every starting URL with WebFetch, then the business's own hours/visit, menu, specials/happy-hour, events and reservation pages (about 130 fetches).
2. Menu PDFs (Bar Centro, Joey Gerard's, Explorium, Le Rêve, Cubanitas, Mader's, ParkSide 23, Stone Creek, Foxtown x2) were saved by WebFetch and text-extracted locally with pypdf in a scratch venv (`python3 -I`). Where the text layer was jumbled (Le Rêve, Cubanitas, Explorium) I split pages and rendered them to PNG with `sips`, then read them visually.
3. Image-only menus (Zarletti wine/spirits list, Fiddleheads holiday 2026 drink menu) were downloaded from the site's CDN and read visually.
4. ABV statements were recorded verbatim per drink; nothing was inferred from "NA"/"zero proof". Bitters and spirit-alternative ingredients are logged under `possible_alcohol_ingredients`.
5. One WebSearch was used (Jake's Restaurant operating status). No ordering, booking, login or form entry anywhere.

## Tool limitations / blocked hosts

- `order.toasttab.com` (Café Corazón Riverwest and Brown Deer, Foxtown): HTTP 403.
- `opentable.com` (Explorium Greendale, Five O'Clock, Jake's): timed out on every attempt; curl also returned nothing.
- `business.untappd.com` embed (Foxtown draft list), `order.incentivio.com` (Blue Collar), `kyoo.tech` (Stone Creek ordering), Fermentorium drink-menu page, Explorium `/greendaletaplist`: JavaScript-only or empty.
- Hoyt Park events calendar and Cedarburg Cultural Center monthly calendar render as widgets/images.
- WebFetch's summary model cannot read PDF binaries; all PDF facts came from local extraction.

## Notable findings for the editor

- **Jake's Restaurant (jake-s-restaurant): CLOSED.** The packet's "official" URL is a BentoBox `*-archive.getbento.com` copy; `jakes-restaurant.com` is a parked `/lander` redirect; search summary reports OpenTable lists it permanently closed with 2024 foreclosure/locked-door reviews. No first-party closure statement was readable, so confidence is medium. Do not publish.
- **Zarletti Mequon**: the only drink content on the site is a 2025 wine-by-the-bottle and spirits list (images); no mocktail, NA wine or NA beer anywhere. Material gap; drop or phone-verify.
- **Cedarburg Cultural Center**: no non-alcoholic offering; January classes advertise "a glass of wine" / "adult beverage" and the open mic has a "Full bar". Event dates lack a printed year (weekdays match 2027).
- **Alcohol statements on "NA" items**: Tofte's Table prints "The N/A beers do contain 0.5% ABV therefore are legally categorized as an alcoholic beverage" and "up to 0.5% ABV" for zero-proof cocktails and de-alcoholized wines; Café Hollander Wauwatosa/Brookfield list Athletic Free Wave at "0.5%" (Mequon page says "<0.5%") and footnote zero-proof wines "contains less than 0.5% of alcohol"; Buckatabon footnotes "N/A drinks with an asterisk contain less than .5% alcohol"; Hop Yard's Athletic Lite Lager "contains less than .5% alcohol". `offering_contains_alcohol` is true only for Tofte's and the two Hollander pages that print exactly 0.5%.
- **THC/CBD on the same menus (not the NA offering)**: Bar Centro has a "THC / CBD SELTZERS" section; Water Street Brewery lists "Alto Infused Seltzer $11 THC 4mg - CBD 5mg (N/A)" - do not describe these venues' "(N/A)" seltzers as dry.
- **Address corrections/notes**: BelAir's site header prints "3270 North 126th Street, Brookfield" while its Locations page (and packet) say 250 High Street; Jack Pandl's prints "Milwaukee, WI 53217" (packet: Whitefish Bay); Hop Yard never prints a street address (slug only); Explorium Greendale ZIP is 53129; Joey Gerard's and Mr. B's pages omit ZIPs; Bar Centro is 804 E. Center St with Centro Cafe at 808 next door.
- **Hours gaps**: Café Corazón publishes no hours at all; Five O'Clock publishes none on its site; Fermentorium's block is labeled "Holiday Hours" (Friday CLOSED); Water Street Brewery omits Monday.
- **January 2027 items seen**: Explorium 10th Anniversary Dinner Jan 26 and Third Ward Winter Wonderland Jan 21 (tickets on site); Explorium "Dry January" post has no year; Eddie Martini's closed Fri Jan 1, 2027; Bar Centro closed Dec 31 and Jan 1; Joey Gerard's / Mr. B's closed New Year's Day; La Dama "call for New Year's hours". No venue in this batch posts a Dry January drink special on its own site.
- **Mocktail-version pricing**: Cubanitas marks four cocktails "Mocktail Version Available" but prints no mocktail price; Mr. B's "Rosemary Peach Mocktail $10" exists only on the happy-hour list (Mon-Fri 4-5:30, bar only).
- **Menus dated/likely stale**: Mader's drink PDF is dated 10.1.24; Zarletti's list is "2025 WINE LIST"; Fiddleheads shows a holiday 2026 menu.
