# Agent 1 (Official Source Verification) - Batch 7 Report

Verified Wednesday, December 30, 2026, approximately 08:20-08:50 America/Chicago. Packet: `packets/batch-7.json` (44 rows: 35 events, 9 places; all free/budget section). Output: `verification/agent1/batch-7.json` (44 objects, packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 30 |
| PARTIAL | 8 |
| NOT_CONFIRMED | 5 |
| CONTRADICTED | 1 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

## Method

1. Fetched every starting URL with WebFetch (about 110 fetches total), then navigated each organization's own site: visit/hours/admission pages, event detail pages, calendar month views, exhibition pages, volunteer pages.
2. For events I required the organizer's page to print a January 2027 date (year printed, or weekday matching 2027). Standing policies without a dated calendar entry (MAM Thursday pay-what-you-wish) were marked PARTIAL, not CONFIRMED.
3. Prices recorded exactly as published; "free" recorded as pricing_basis "free". Discovery World's price chart is an image: I downloaded it with curl and read it visually (General vs Winter Break columns).
4. Booking platforms used only as supporting sources (Fevo, PatronBase, Blackbaud, Roller). Aggregators/press were not used to confirm anything.
5. One WebSearch used (Oak Creek, site:oakcreekwi.gov) after the city's own pages had no winter market content; results were only secondary sources and were not used to confirm.
6. No ordering, registration, login or form entry.

## Tool limitations

- **mso.org**: HTTP 403 on homepage and guessed festival page. Row 24 (MSO Guitar Festival Coffee Break) could not be verified at all.
- **purchase.h-dmuseum.com** (H-D Museum webstore): 403; museum admission prices not read (radio show verified on harley-davidson.com).
- **JS shells (unreadable)**: ecom.roller.app (Betty Brinn tickets), wlc.vbotickets.com (Frankly Music prices), gofevo.com group pages (Admirals single-game prices; Fiserv tour times - dates were readable), mpl.libnet.info events, GivePulse opportunity list, discoveryworld.ticketapp.org date picker.
- **uwmpantherarena.com**: connection refused; Panther Arena street address not confirmed from any official page.
- **mam.org**: several guessed hours/free-days URLs 404; the calendar renders only through Jan 2-3, 2027 today.
- **oakcreekwi.gov**: about-the-market and FAQ subpages 404; main market page says "2027 Farmers Market Information Coming Soon!".
- Cathedral of St. John Wednesday concert lineup is image-only; January performers unreadable.
- Visit Milwaukee Museum Days page: participating museums/offers not rendered in text.

## Notable findings for the editor

**Contradicted / material**
- **Jewish Museum Milwaukee, Jan 12 (American Splendor screening)**: the museum's own event page places it at the **JCC's Daniel M. Soref Community Hall** with registration through the JCC, not at 1360 N. Prospect Ave. Date (Tue Jan 12, 2027, 7-9 PM) and "COST: Free" are solid; venue must be corrected.
- **Villa Terrace, Jan 3, 2027**: no free day exists on the museum's site (adult admission $15), no January events are listed, and the museum is "closed New Years Weekend", which may include Sun Jan 3. The only Jan 3 item is the exhibition's end date. Recommend dropping or re-dating.

**Not free / pricing surprises in a free-budget section**
- **Discovery World, Jan 1**: open 9-4 (Holiday Break Dec 26, 2026-Jan 3, 2027) but **Winter Break pricing applies: Adult $27, Child/Senior $23** (general $25/$21). No free day in January 2027. Only the $7 Access Admission (qualifying WI families, in person) is budget.
- **Early Music Now, Jan 23**: $30-$70 adult tiers; $10 student (ages 6-26).
- **UEC Snowshoe Hike, Jan 9**: $10/person ($7 price-break), registration required.
- **Fiserv Forum tours**: $12.95-$21.58; Fevo shows January 2027 tour dates (17, 22, 23, 24, 29).
- **Milwaukee County Zoo Family Free Day Jan 2, 2027**: admission free, but **parking is $15 plus fees**.
- **Milwaukee Domes, Jan 2**: Domes After Dark is included with regular admission ($10 adult / $9 county resident), not free.

**Date/detail corrections**
- **Domes Train Show**: event page says opens **January 16, 2027**; plan-your-visit sidebar says January 17. Use Jan 16.
- **Grohmann Museum**: four free windows in January 2027 - Gallery Night Jan 15 (5-9 p.m.), Gallery Day Jan 16, MLK Day Jan 18, and Museum Days Jan 21-31 (free for all guests). Closed Dec 24-Jan 1.
- **Milwaukee County Historical Society**: closed for maintenance **Jan 11-15, 2027**; no event on Jan 21; "50% off Admission during Museum Days" appears on its own event page (dates only on visitmilwaukee.org).
- **Haggerty Museum**: reopens Jan 4, 2027; closed MLK Day.
- **Lynden**: closed Dec 24, 2026-Jan 4, 2027; Knit (Jan 12), Dog Days (Jan 16) and Winter Carnival (Jan 23, FREE on homepage) all dated 2027 on event pages.
- **Betty Brinn Community Access Day**: policy confirmed (3rd Thursday, 9 a.m.-7 p.m., free for groups under 10, first-come), but the museum page lists no 2027 dates yet; Jan 21 is by calendar only. Regular admission $14 online / $15 door.
- **UEC event pages** show template strings "Sold out" / "This date has passed" on future drop-in events while the calendar says "Free / Just show up"; treated as a template artifact, worth a glance.
- **Feeding America**: minimum age 10 on its site vs 12 on GivePulse; Milwaukee campus closed Dec 23-Jan 3.
- **Wauwatosa Library yoga, Jan 7**: event page says "Registration is not required"; the word "free" does not appear (library program, no fee listed).
- **Admirals**: Jan 2 (Sat 6 pm vs Grand Rapids, winter hat giveaway), Jan 23, Jan 26 home games listed without a printed year (weekdays match 2027); no ticket prices readable.

**Unverifiable on official pages (NOT_CONFIRMED)**
- MSO Guitar Festival Coffee Break (site blocked).
- Fondy Winter Farmers Market Jan 16 (season running, two Saturdays/month 10-3 at Sherman Phoenix, but no dates published).
- Riverwest indoor market Jan 10 (site says "Stay tuned" for 2027; Amorphic Beer is a brewery host).
- Oak Creek Winter Farmers Market Jan 2 (city page: 2027 info coming soon; no winter market or Community Center venue on the site).
- Villa Terrace Jan 3 (see above).

**Alcohol notes**: no "NA drink" offerings in this batch. Alcohol on premises noted where the organizer says so (MAM Lakeshore Cafe: wine, beer, cocktails). Brewery/restaurant venues (Amorphic Beer, MOTOR Restaurant, Component Brewing for MCHS trivia) flagged in notes; no page read described bar service at the specific events.
