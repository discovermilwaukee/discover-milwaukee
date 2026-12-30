# Agent 1 (Official Source Verification) - Batch 2 Report

Verified Wednesday, December 30, 2026, approx. 08:41-08:52 America/Chicago. Packet: `packets/batch-2.json` (45 rows, all `kind: place`; date-night experiences, nightlife without drinking, coffee/tea, wellness). Output: `verification/agent1/batch-2.json` (45 objects, packet order, validated with `python3 -I json.load`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 29 |
| PARTIAL | 14 |
| NOT_CONFIRMED | 2 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

## Method

1. Fetched every starting URL with WebFetch (one structured extraction prompt per page: address, hours, operating statements, activity/offering, pricing, age policy, alcohol, NA items with verbatim ABV, booking, dated content).
2. Followed the business's own links: menu/drink pages, hours pages, pricing/FAQ pages, event calendars and ticketing pages (Broadway Theatre Center cart, First Stage secure site, tempotickets, BeerMenus, Eventbrite, Setmore were used only as supporting platform sources, read publicly).
3. For venues with dead or blocked packet URLs I guessed official paths first; used 2 of the 3 allowed WebSearches (Slice of Ice page relocation; MSO official URL).
4. Recorded ABV only where printed. Flagged `offering_contains_alcohol` where an "NA" item is listed at 0.5% or more.
5. Never ordered, booked, registered or logged in.

## Tool limitations (what I could not read)

- **mso.org** - HTTP 403 on every page (home, events, concert page, calendar, bare domain). Row 41 is NOT_CONFIRMED; only an Urban Milwaukee repost of the MSO press release (secondary) gives Jan 22-23, 2027.
- **thelocalmakery.com/collections/workshops** (and products.json) - HTTP 429 on five attempts. Row 25 PARTIAL on homepage data only.
- **Ticketmaster** (Buena Vista) - 403; Marcus Center's own page sufficed.
- **JS-only shells, no text:** Resova (Escape The Room booking), Reserve Bars & Rec calendars (Amped/AXE), Valentine Square ordering site, cb-apothecary.com, vbotickets (UWM), Adventure Rock portal, Adobe Acrobat share (Indulgence pairings menu), Summer of '85 Toast flipbook menu, Haraz Toast site (403).
- **Image-only content:** Gilles hours and flavor calendar; Discovery World admission prices; Pilcrow tasting-room menu prices.
- **Dead packet URLs:** county.milwaukee.gov Slice-of-Ice (404; current page is /EN/Parks/Experiences/Slice-of-Ice), adventurerock.com/make-a-reservation/ (404), improv.com/milwaukee/faq/ (404; /milwaukee/info/ works).
- uwm.edu per-event page: connection reset twice; month and list calendars were sufficient.

## Notable findings for the editor

- **Alcohol in "NA" items:** Up-Down MKE's BeerMenus NA list (updated 11/28/2026) shows Blue Moon Belgian White Non-Alcoholic and Lagunitas IPNA at **0.5% ABV** (flagged). San Pellegrino, Third Space Hop Water and Heineken 0.0 are 0.0%.
- **No ABV statements anywhere else** - Cactus Club (17 NA items), ComedySportz, Bowlero zero-proof cocktails, Laughing Tap, Dave & Buster's mocktails all omit ABV.
- **Cactus Club** menu lists "Lakefront Riverwest Stein" $4 inside the NA cans section without an NA label; the same beer is on tap at 6%. Likely a layout error, not an NA beer.
- **La Gozadera (row 20):** the venue's own calendar (cooperagemke.com, 47 events through Apr 2027) has **no La Gozadera date in January 2027**; the NYE edition is 21+ with table service. The Cooperage does list "N/A DAY 2027: A Dry January Beverage Festival" Sun Jan 3, 2027, 12-4pm, $20 adv/$30 door, which may be a better fit.
- **Indulgence Chocolatiers (row 0):** own pages describe pairings only with wine, cheese, bourbon and cocktails; no NA pairing, coffee or tea is published. Packet lists it under coffee-tea.
- **Ma Fischer's (row 16):** site copyright 2018/2019, "Open 7am-9pm" vs "Full Menu 24/7"; serves beer/wine. Phone to confirm before publishing as late-night.
- **Summer of '85 (row 5):** events page has nothing after Oct 29, 2026 and footer is 2025; activity confirmed but operation should be spot-checked.
- **Landmark Lanes:** bowling-page league dates (Tue Jan 27, Thu Jan 15) match 2026 weekdays, so that text is stale; hours conflict 11pm vs 12am for bowling.
- **Purple Door** flavors named Whiskey, Brandy Old Fashioned, Beer and Pretzels, Orange Bloody Mary - alcohol content not stated. **Kopp's** Dec 30 flavors are Chambord Alexander and Kahlua & Cream, also unstated.
- **Address notes:** Real Chili zips not published; Sports Complex and Improv zips not published; AXE MKE's own site prints a truncated zip ("5320") while northsouthclub.com gives 53204; Winnie-the-Pooh venue address (929 N Water St) comes from the Marcus Center's site, not First Stage's.
- **Alcohol-free venues confirmed:** Tabletop Bookshelf ("Alcohol is prohibited by law"); Real Chili Marquette location (alcohol sold only downtown). Oakland Gyros and Kopp's menus contain no alcohol but make no explicit statement.
- **Year inference:** Braise Basics, Laughing Tap and Slice of Ice print dates without a year; I accepted them only where weekdays match the 2027 calendar and noted the inference.
- **Daytime-only rows** (not after-8pm): Valentine (6pm), Pilcrow (3pm), Tabletop (8pm), Sports Complex pickleball (noon), Kitchen Basics (noon), Discovery World (4pm), UWM Planetarium (8pm), Winnie-the-Pooh matinees.
