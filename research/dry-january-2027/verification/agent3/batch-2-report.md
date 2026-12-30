# Agent 3 (Social, Recency and Contradiction Verification) - Batch 2 Report

Verified Wednesday, Dec. 30, 2026, approx. 08:41-08:58 America/Chicago. 45 packet rows (coffee/tea, nightlife without drinking, wellness, date-night experiences and January 2027 shows). Output: `verification/agent3/batch-2.json` (validated, one object per packet row in packet order).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 32 |
| PARTIAL | 10 |
| NOT_CONFIRMED | 3 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL: Indulgence Chocolatiers, Haraz Coffee House, Valentine Coffee Third Ward, Summer of '85, Dave & Buster's Wauwatosa, Ma Fischer's, The Local Makery, Stone Creek cupping class, Breakout Games, Adventure Rock.
NOT_CONFIRMED: La Gozadera Social MKE (no January 2027 date exists on the venue calendar), Slice of Ice (county page 404), MSO Guitar Celebration (mso.org 403 on every page).

## Method

1. Fetched every starting URL with WebFetch, then the business's own menu, hours, FAQ, events and booking pages (about 110 fetches).
2. Recency lens: looked for December 2026 dated content, posted January 2027 calendars, holiday closures (Jan 1), stale copyright/calendar text, move/rename notices, and weekday-vs-date checks against the 2027 calendar wherever a page printed no year (Laughing Tap, Braise, Improv, Bowlero, Sports Complex all match 2027; Landmark Lanes league dates and Adventure Rock's winter-break table do not).
3. Image-only content was downloaded with curl into the scratchpad and read visually: Gilles winter hours sign, Pilcrow drink menu, Milwaukee Improv drink menu (Oct 2026), Discovery World price chart. Noted as "read visually" in the source notes.
4. Listing/booking platforms used as supporting sources only where the business links to them: BeerMenus (Up-Down, updated 11/28/2026), Setmore (C.B. Apothecary), Tempo Tickets (ComedySportz), Broadway Theatre Center cart, Eventbrite (La Gozadera NYE), Adventure Rock portal.
5. WebSearch used twice (of 3): Slice of Ice (county page dead) and MSO (site 403). Both results are secondary and left those rows NOT_CONFIRMED.
6. No orders, bookings, registrations or logins.

## Tool limitations / blocked hosts

- mso.org: HTTP 403 on homepage, /events/, /concerts/guitar-celebration/, /concerts/calendar/2027/january.
- county.milwaukee.gov Slice of Ice page: 404 under four URL variants (Sports Complex page on the same host fetched fine).
- harazcoffee-xg4lp0c0.toast.site (Haraz menu/hours): 403.
- thelocalmakery.com/collections/workshops: 429 rate-limited on five attempts over 15 minutes; homepage and FAQ did load.
- Indulgence pairings menu: Adobe Acrobat share link, viewer shell only.
- JS-only shells: Valentine's Square ordering site, Bars & Rec reservation calendar, UWM Planetarium vbotickets box office, Breakout Games game-times widget, Summer of '85 menu flipbook, Stone Creek booking-times feed.
- uwm.edu Fly Me to the Moon event page timed out twice (date/time still confirmed on the planetarium's month calendar).
- Instagram/Facebook not attempted (not readable by fetch).

## Notable findings for the editor

- La Gozadera Social MKE (row 20): the only dated event is the NYE party Dec 31, 2026 (Eventbrite: ages 21+, table service). The Cooperage's own calendar lists La Gozadera on Nov 20-21 and Dec 12-13, 2026 and nothing in January 2027. Do not list for January without a dated event. Separate lead on the same calendar: "N/A Day 2027: Dry January Beverage Festival," Sun Jan 3, 2027, 12-4pm, $20 advance / $30 door, The Cooperage.
- Up-Down MKE (row 4): BeerMenus NA section lists Blue Moon Non-Alcoholic and Lagunitas IPNA at a stated 0.5% ABV, and Pacifico Clara (4.5%) is misfiled under "Non-alcoholic Can." Heineken 0.0, Third Space Hop Water and San Pellegrino Limonata are stated 0.0%. Flagged offering_contains_alcohol per the 0.5% rule.
- Indulgence Chocolatiers (row 0): every published pairing (wine, cheese, bourbon) and every January 2027 class (Old Fashioneds, red wine) is alcohol-based; no NA pairing could be read. Questionable Dry January fit.
- Ma Fischer's (row 16): site says both "Open 7am-9pm" and "Full Menu 24/7" and has not been updated since 2018-2019. Confirm late-night hours by phone before listing.
- Summer of '85 (row 5): "All Ages welcome before 7PM," then operates as a "30+ club." Events page stale since Oct 2026; no NA menu readable.
- The Laughing Tap (row 17): packet address 761 N Jefferson St is the NEW downtown location ("New Digs Downtown"); drink menu advertises NA beer and mocktails and "no drink minimum."
- AXE MKE (row 29) moved from the East Side into NorthSouth Club, 230 E Pittsburgh Ave; public hours Thu-Sat only. Amped (row 9) likewise Thu-Sat only.
- Gilles (row 13) is closed Tuesdays on winter hours; a January 2027 specials page is already posted. Kopp's flavor page is dated today (Dec 30, 2026).
- Braise Basics (row 22): most January classes already sold out; only Jan 13 Tagliatelle Carbonara open at verification time. Year not printed but weekdays match 2027.
- MKE MIX: Art Moves opening night (Jan 22, 2027) already sold out.
- Jan 1, 2027 closures seen: Milwaukee Turners gym, Milwaukee County Sports Complex, The Local Makery, Skylight box office, Marcus Center box office.
- Daytime-only listings in a "date night"/"nightlife" packet: Pickleball open play (Tue-Fri 8am-noon), Discovery World (closes 4pm), Pilcrow (closes 3pm), Valentine (closes 6pm).
- Address notes: axemke.com prints a truncated zip ("5320"); northsouthclub.com gives 53204. First Stage and Milwaukee Ballet pages do not print the venue street address (Marcus Center 929 N Water St / Baumgartner Center) - only office addresses.
- Cactus Club (row 18) has the deepest NA program in the batch (NA wine, seven mocktails, six NA beers, NA weekly specials) but prints no ABV statements; "Lakefront Riverwest Stein $4" sits in the NA section unlabeled.

## Hand-check requests

1. county.milwaukee.gov Slice of Ice page (January hours; press says Sun 11-6, Mon-Thu 2-8, Fri 2-10, Sat 11-10).
2. mso.org Guitar Celebration page (Jan 22-23, 2027, 7:30pm per press release; prices/availability).
3. Haraz Milwaukee hours (Toast site blocked).
4. The Local Makery January workshop dates (collection page rate-limited).
5. Ma Fischer's current hours.
