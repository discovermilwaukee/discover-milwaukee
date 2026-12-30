# Agent 2 (Booking Platform and Pricing Verification) - Batch 2 Report

Verified Wednesday, December 30, 2026, approximately 08:30-09:10 America/Chicago.
Packet: `research/dry-january-2027/packets/batch-2.json` (45 rows: coffee/tea, nightlife without drinking, wellness, date-night experiences and performances). Output: `verification/agent2/batch-2.json` (45 objects, packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 35 |
| PARTIAL | 8 |
| NOT_CONFIRMED | 2 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL: Indulgence Chocolatiers, Haraz Coffee House, Valentine Coffee (Third Ward), Summer of '85, Dave & Buster's Wauwatosa, Ma Fischer's, The Laughing Tap, Breakout Games.
NOT_CONFIRMED: La Gozadera Social MKE at The Cooperage (no January organizer date), MSO Guitar Celebration (mso.org returned 403 to every request).

## Method

1. Fetched every packet starting URL with WebFetch, then followed the business's own pricing, menu, hours, FAQ and booking pages. Where the business publishes through a booking or ticket platform I read only the public listing: BeerMenus (Up-Down), Setmore (C.B. Apothecary), Resova (Escape The Room), Reserve Bars & Rec (AMPED / AXE MKE), Bowlero lane-reservation flow, Eventbrite (The Cooperage), TempoTickets (ComedySportz), TicketWeb (Improv, via improv.com), Broadway Theatre Center cart overviews (Skylight, MCT), secure.firststage.org, my.milwaukeeballet.org, Ticketmaster artist page, VBO Tickets (UWM Planetarium), discoveryworld.ticketapp.org, Servicify availability feed (Stone Creek). No booking, cart, registration or login was started anywhere; where a price only appears after seat or slot selection it is recorded as not shown.
2. Image-only content was downloaded with curl and read visually: Gilles winter hours graphic, Pilcrow Coffee menu image, Discovery World price table. Pages that rate-limited WebFetch (thelocalmakery.com, HTTP 429) were read via direct download of the public HTML.
3. Pricing basis recorded exactly as the business states it (per person per game, per person per hour with 2-hour minimum, per seat with deposit, guaranteed spend per party, free with own skates plus rental per person). For food/ice-cream menus I used `"per item"`, which is outside the schema's example list; for Summer of '85 lounge packages I used `per person` with a note that the real basis is guaranteed spend per party.
4. ABV statements copied verbatim and never inferred. The only venue publishing ABV on NA items is Up-Down (via BeerMenus); Blue Moon NA and Lagunitas IPNA are listed at 0.5%, so `offering_contains_alcohol` is true for that row per the brief's threshold. Cactus Club, AMPED, NorthSouth Club, Bowlero and D&B list NA/zero-proof drinks with no ABV.
5. WebSearch used 3 times, all after the official URL was dead or blocked: Slice of Ice (packet county URL 404; found the live page at /EN/Parks/Experiences/Slice-of-Ice), MSO (403), and a second Slice of Ice query to locate the moved page.

## Tool limitations

- mso.org: HTTP 403 on home page, concert page and January calendar (WebFetch and curl). Row 41 rests on a press-release repost and is NOT_CONFIRMED.
- harazcoffee-xg4lp0c0.toast.site: 403; Haraz hours and prices unavailable. Valentine's Square ordering site rendered as a title-only shell.
- JS-only shells with no readable content: Resova (Escape The Room), Reserve Bars & Rec calendars (AMPED, AXE), Breakout Games bookings/FAQ answers, Summer of '85 flipbook menu, Indulgence pairings menu (Adobe viewer), Purple Door flavor templates, VBO Tickets, Discovery World ticket portal (XTruLink login), Milwaukee Ballet price chart (image), D&B location page (hours placeholder in template), Laughing Tap show-detail buttons, Local Makery session calendar (Google Calendar embed).
- uwm.edu individual event pages for Fly Me to the Moon and Pride Night reset the connection on every attempt; the month view and Cake and Constellations page did load.
- county.milwaukee.gov packet URL for Slice of Ice and three guessed alternates are 404; the live page is `/EN/Parks/Experiences/Slice-of-Ice`.
- thepettit.com blocks curl with a Cloudflare challenge; WebFetch read it.
- Ticketmaster artist page did not render the Milwaukee Buena Vista Social Club dates (only Minneapolis and Mexico City appeared); treated as a partial render, not a contradiction.

## Things the editor should look at by hand

- **Up-Down (row 4):** two of five NA options are 0.5% ABV (Blue Moon NA, Lagunitas IPNA). Heineken 0.0, Third Space Hop Water and San Pellegrino are the 0.0% items. BeerMenus also files a 4.5% Pacifico under "Non-alcoholic Can".
- **Ma Fischer's (row 16):** site says both "Open 7am-9pm" and "Full Menu 24/7"; call before listing it as late-night.
- **Indulgence Chocolatiers (row 0):** the only visible drink offering is wine/bourbon pairings; January 2027 classes are Old Fashioned and red-wine pairings. Sunday hours conflict between the locations and contact pages. Weak Dry-January fit unless the pairings menu (image) shows an NA option.
- **La Gozadera (row 20):** the only organizer-confirmed date is the Dec 31, 2026 21+ NYE party ($15 presale / $20 door). The Cooperage's own Eventbrite instead lists **"N/A DAY 2027: A Dry January Beverage Festival", Sunday Jan 3, 2027, 12:00 PM** - a far better fit for the guide; worth a dedicated verification row.
- **MSO Guitar Celebration (row 41):** open mso.org/concerts/guitar-celebration/ in a browser to confirm Jan 22-23, 2027, 7:30 pm, address and prices.
- **Discovery World (row 44):** Jan 3 open/closed conflict (banner vs. "January 3, 2026 CLOSED" typo); winter-break pricing ($27 adult) applies through Jan 3.
- **Slice of Ice (row 32):** replace the dead packet URL with the live county page; regular January hours (Mon-Thu 2-8 pm, Fri 2-10, Sat 11-10, Sun 11-6) come from FOX6 only, not the county page.
- **Adventure Rock (row 30):** packet URL /make-a-reservation/ is 404; pricing now at /rates-new/ (day pass $20, $25 with gear).
- **Price gaps on otherwise confirmed performance rows:** Milwaukee Rep, Skylight, MCT, RTW, First Stage, Marcus Center/BVSC, Milwaukee Ballet all hide base ticket prices behind seat selection; Milwaukee Improv and Laughing Tap hide them behind TicketWeb/JS. Milwaukee Improv enforces a two-item minimum that NA drinks satisfy and is 21+ by default.
- **Morning-only activities filed under date-night:** Stone Creek cupping (Sun 8:30 am, Jan 10 with 6 spots and Jan 24 with 2 spots left), Kitchen Basics (Sat 9 am-noon), Sports Complex pickleball (Tue-Fri 8 am-noon).
- **Cactus Club (row 18)** is the strongest NA listing in the batch: priced mocktails ($5-$12), two Leitz NA wines ($8), seven NA beers ($3-$8), weekly NA specials (Mon/Tue $5 NA Best Day Kolsch, Wed $6 NA Leitz), and a full January 2027 VenuePilot calendar.

## Summary

35 CONFIRMED, 8 PARTIAL, 2 NOT_CONFIRMED, no closures found. Notable: 0.5% ABV items presented as NA at Up-Down; no January 2027 La Gozadera date (but a Cooperage "N/A DAY 2027" Dry January festival on Jan 3); dead packet URLs for Slice of Ice and Adventure Rock (both relocated and verified); mso.org unreachable; Ma Fischer's and Indulgence hours conflicts.
