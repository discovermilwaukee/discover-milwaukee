# Ozaukee / Washington / Waukesha-edge suburbs — Dry January 2027 discovery notes

Research run: 2026-12-30 ~00:55–01:40 CST. Towns searched: Cedarburg, Grafton, Port Washington, Germantown, Menomonee Falls.
Output: `ozaukee.json` (23 records: 11 high / 9 medium / 3 low confidence).

## Tool limits that shaped this run
- The session's shared WebSearch budget ran out after my first 6 searches. Everything after that was WebFetch of official pages at known/guessed domains plus official municipal/chamber/tourism calendars used for discovery. No search-engine workarounds were used.
- WebFetch could not read JavaScript-rendered menus (Toast, Wix/Squarespace SPAs) or image/PDF menus. Where that happened it is noted per venue below and in each record's `notes`.
- Germantown's 2027 Winter/Spring Rec Guide is a 9.4 MB InDesign PDF; `pdftotext`/`pypdf` were unavailable, so I did a crude zlib/Tj-string extraction. Library program dates and park amenities from it are flagged "crude extraction" — verify before publishing.

## Best finds (verified on official pages)
- **The Stillery – Grafton**: 3 zero-proof drinks ($10) under "Seasonal Sips" (Not So Old Fashioned, NA Blackberry Pomegranate Mule, NA Not Toddy). Open till 9/10 pm. Note Angostura bitters in the Old Fashioned.
- **Hop Yard Ale Works – The Falls (Menomonee Falls)**: dedicated "Non-Alcoholic Options" section — Athletic Lite Lager (<0.5%), Athletic N/A Hazy, Untitled Art N/A Sour / N/A Orange Wit / Chocolate Dark ($5 cans), Eins-Zwei-Zero NA sparkling rosé ($5), Potosi craft sodas, Liquid Death. Open till 10 pm Tue–Sat.
- **Water Street Brewery – Grafton**: Heineken 0.0 ($5), house root beer ($3), root beer float ($5.50).
- **Cedarburg Cultural Center**: 5 January 2027 dates (free open mic Jan 6; Campfire Sessions Jan 15; free artist talk Jan 17; Comedy Tonight Jan 23, 18+; WhiskeyBelles Jan 30) plus classes. Full bar at shows. Yoga is cancelled in January; next Feb 20 ($10 non-members).
- **CPAC**: The Boulevards, Sat Jan 9 2027, $60.
- **Cedarburg Winter Festival**: Feb 20–21, 2027 confirmed on cedarburgfestivals.org/winter (tentative schedule posted).
- **Free**: Cedarburg Art Museum (free, $10 suggested; closed Jan 6–17); Cedarburg Public Library Winter Reading Program Jan 2–Feb 28, 2027; Germantown Community Library Winter Reading Jan 4–Feb 27 + adult puzzle/craft days; Port Washington Winter Market Sat Jan 2, 9–noon at Inventors' Edison Hall; PW Historical Society Resource Center free exhibits.
- **Date night / wellness**: Just Kiln' Time pottery (open till 9 pm Mon–Sat, $8 studio fee + piece); Art Perspective Gallery PW January classes ($40–$125); Pickleball Kingdom Menomonee Falls (open play $12–17, free PB101); Wanaki indoor golf sims ($60/75 min per bay); Circle B bowling Cedarburg ($21.95–24.95/lane-hr); Peace Yoga Studio ($28 drop-in).

## Places checked with nothing NA-specific on the readable menu
- **13 North Kitchen & Cocktails, Grafton** — dinner menu has no drink section at all online; call 262-375-2337.
- **Cedar Creek Winery, Cedarburg** — open daily 10–5 (closed Jan 1); $11 flight / $25 reservable Saturday tasting; no NA wine/juice mentioned on homepage.
- **Circle B Recreation, Cedarburg** — bar & grill; no NA drinks listed online.
- **Wanaki Golf Course** — Turn Bar & Grill; no NA list.
- **Water Street Brewery Grafton** — also lists an "Alto Infused Seltzer $11 – THC 4mg/CBD 5mg (N/A)": alcohol-free but THC; caveat if mentioned.
- **Cedarburg Cultural Center** — "Full bar available"; no NA list published.

## Unreadable / blocked menus and pages (do not infer)
- **Inventors Brewpub, Port Washington** — drink menu is JS/Toast behind an age gate; events page says "We are updating our events." Hours verified (Mon–Thu & Sun 11–9, Fri–Sat 11–10).
- **The Fermentorium Cedarburg** — drink list did not render; only hours (holiday schedule), "24 taps," and Wednesday trivia 7–9 pm (Jan 6) captured.
- **Moonlight Tavern, Port Washington** — Toast page HTTP 403; search snippet suggested a "Mocktails" heading and Lyre's spirits — unverified, recorded as low confidence.
- **Twisted Willow, Port Washington** — SPA; homepage and /menu returned only "Home"/"Menu."
- **The Stilt House, Cedarburg** — SSL handshake failure on both www and bare domain.
- **BSG Coffee & Cocktails Lounge, Grafton (graftonbottleshop.com)** — HTTP 403.
- **Fiddleheads cafe menu** — image only; hours captured (all three towns 6:30/7 am–7 pm).
- **Java Dock Cafe menu** — /menu 404; December specials are an image.
- **Peace Yoga intro offer** — image only.
- **Germantown rec guide** — PDF; crude extraction only. "Germantown Community Pool" open swim was NOT found in the 2027 guide text (only Rocket Aquatics swim team at GHS pool).
- **Falls Patio Players** — homepage says "2026-2027 Season" but no shows listed; /season and /tickets 404; venue is North Middle School Auditorium, N88W16750 Garfield Dr (per village tourism page).
- **Menomonee Falls Public Library LibCal** — calendar is JS; no January events readable. Hours: Mon–Thu 9–8, Fri–Sat 9–5, Sun closed.
- **Germantown Community Library events site** — HTTP 403.
- **fallsrec.org (Menomonee Falls Rec Dept)** — HTTP 403 on homepage and aquatics page; Village pages gave no rink/sledding/pool detail.
- **Village of Grafton** — Cloudflare browser-check blocked; no rink/Lime Kiln sledding info captured.
- **City of Port Washington** — homepage returned empty content.
- **Ozaukee Interurban Trail** — interurbantrail.us cert error/connection refused; county site only lists trail pocket/wayside parks. Not recorded.
- **Menomonee Falls Events 2027 calendar** — PDF only, not read.
- **Cedarburg Chamber ThunderTix (CPAC)** — HTTP 403.

## Could not locate an official site (DNS failures on guessed domains)
Rebellion Brewing (Cedarburg), Sahale Ale Works (Grafton), Von Rothenburg Bier Stube (Germantown), W.J. Niederkorn Library (Port Washington), USS Liberty Memorial Library (Grafton; graftonlibrary.org is Grafton MA), Port Exploreum (portexploreum.org), Rivoli Theatre Cedarburg. Not verified → not recorded (Niederkorn recorded as low via Visit PW calendar). Also unverified from the brief: Tap Yard, Kyoto Falls, Steny's (Menomonee Falls), Jittery Bean, Maple Street Café, Cafe Blue Grafton, Candle Bar, Ridgestone Vineyards, Germantown Performing Arts Center.

## Closures / status flags
- **Anvil Pub & Grille, Cedarburg** — anvilpub.com now redirects to a GoDaddy "domain for sale" page. Possible closure/rebrand; unconfirmed — do not list.
- **Cedarburg Art Museum** — closed Jan 6–17 (exhibit change).
- **Cedarburg Cultural Center yoga** — January class cancelled.
- **Friends of the Cedarburg Library Cribbage Tournament** — date "To Be Determined," $50/team of two, adults, American Legion Post.

## Dry January 2027 promotions found in these towns
None. Searches (before the budget ran out) and all official pages fetched showed no Dry January 2027 promotion or event in Cedarburg, Grafton, Port Washington, Germantown or Menomonee Falls. Regional roundups (TMJ4 Jan 2026; UpNorthNews 2026-01-07; Urban Milwaukee / Bars & Recreation; Milwaukee Record N/A Day) named only Milwaukee, Shorewood, Racine, Madison, Sheboygan, Neenah, Wausau, Eau Claire, Fox Crossing venues.

## WATCHLIST — venues in these towns with past Dry January activity
No venue in the five towns could be documented with past Dry January activity from official or news sources this session. Candidates to watch (reason, source, year):
- **The Stillery – Grafton** — currently runs a zero-proof "Seasonal Sips" trio; likely to feature NA drinks in January. Source: https://www.thestillerywi.com/menu/ (retrieved 2026-12-30).
- **Hop Yard Ale Works – The Falls** — maintains a dedicated "Non-Alcoholic Options" section year-round. Source: https://hopyardaleworks.com/the-falls-beer-menu/ (2026-12-30).
- **Moonlight Tavern – Port Washington** — Toast menu reportedly has a "Mocktails" heading / Lyre's; unverified (403). Source: https://www.toasttab.com/local/order/moonlight-tavern-101-east-main-street (search snippet, 2026-12-30).
- **Water Street Brewery – Grafton** — Heineken 0.0 on list; the Milwaukee locations have appeared in regional NA coverage, Grafton not specifically. Source: https://waterstreetbrewery.com/beer (2026-12-30).
- **Inventors Brewpub – Port Washington** — Google review mentions "great selection of ... sodas"; hosts the Winter Market (sober-friendly Saturday mornings). Source: https://www.inventorsbrewpub.com/ (2026-12-30).
- Regional references for context (outside these towns): TMJ4 "Milwaukee-area bars, breweries embrace Dry January" (MobCraft, Draft & Vessel Shorewood, Draft MKE) — Jan 2026; UpNorthNews Wisconsin Dry January mocktails — 2026-01-07.
