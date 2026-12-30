# Agent 3 (Social, Recency and Contradiction Verification) - Batch 7 Report

Verified Wednesday, Dec. 30, 2026, approx. 08:40-09:02 America/Chicago. 44 rows (35 events, 9 places), all in the free-budget section.

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 38 |
| PARTIAL | 5 |
| NOT_CONFIRMED | 1 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL: discovery-world-2027-01-01 (open Jan 1 but prices are image-only), villa-terrace-2027-01-03 (possible New Year's weekend closure), milwaukee-museum-days (participant list did not render), fondy winter market (Jan 16 date only in press), cathedral Wednesday concerts (no January dates readable). NOT_CONFIRMED: MSO Guitar Festival Coffee Break (mso.org 403; press release only).

## Method

1. Fetched every starting URL with WebFetch (about 110 fetches total), then followed the organization's own event pages, hours/admission pages, exhibition pages, holiday-closure notices and restoration/maintenance pages.
2. Lens applied to each row: does the organizer's own page show the January 2027 date (year printed, or weekday matching 2027)? Any December 2026 notice of closure, maintenance, cancellation, date change or policy change for 2027? Does the packet's name, address or date contradict the page?
3. Host-venue pages were used where the organizer posts no dates (Amorphic Beer for the Riverwest market; Oak Creek Community Center calendar for the Oak Creek market).
4. WebSearch used 3 times (budget cap): Oak Creek winter market (located the Community Center calendar), MSO Guitar Festival (found the press release; mso.org blocked), Fondy January dates (press only).
5. No ordering, registration, login or form submission. Volunteer application forms were read, not filled.
6. Timestamps in `sources[].retrieved_at` are batch-level approximations (six fetch waves between 08:44 and 09:01 CST).

## Tool limitations

- 403 Forbidden: purchase.h-dmuseum.com (H-D ticket store), www.mso.org (homepage and January calendar).
- JS-only shells (no readable data): discoveryworld.ticketapp.org, wlc.vbotickets.com (Frankly Music prices), gofevo.com (Admirals tickets; Fiserv tour times/prices, though tour dates did render), feedingamericawi.givepulse.com (shift list), mpl.libnet.info events widget, stjohncathedral.org/calendar.
- 404s on guessed subpages: discoveryworld.org/events, harley-davidson.com museum events, msoe.edu grohmann events (found at /exhibitions-events/ instead), villaterrace.org/events (found at /exhibitions_events/upcoming_events/), bbcmkids.org/visit (found /plan-your-visit/), ramart.org/visit (found /ram-downtown/), colectivo.com/cafes/prospect, mkefilm.org/faq, oakcreekwi.gov FAQ pages.
- Image-only data: Discovery World admission prices; Cathedral upcoming performers (no alt text).
- Fondy's Instagram/Facebook footer links point to Wix placeholder accounts, so social could not be checked; Instagram/Facebook were not fetched for any row.

## Recency and contradiction findings for the editor

- Milwaukee County Historical Society: CLOSED FOR MAINTENANCE Mon Jan 11-Fri Jan 15, 2027. "Behind the Marquee" opens Jan 21, 2027. Admission is $8; no Museum Days discount appears on MCHS's own site.
- Villa Terrace (Jan 3 row): the museum lists "New Years Weekend" as a holiday closure without dates; Sun Jan 3, 2027 may be closed. Admission $15, no free day. Interior open during the exterior restoration (into spring 2027). Call (414) 293-5678 or move the date.
- Holiday closures that end in early January 2027: Haggerty reopens Mon Jan 4; Lynden closed through Jan 3 (homepage) or Jan 4 (visit page); Grohmann closed Dec 24-Jan 1; MPL all locations closed Dec 31-Jan 3; Feeding America campuses closed Dec 23-Jan 3; RAM closed Dec 31-Jan 1; MAM, Zoo, JMM closed Jan 1.
- Jewish Museum Jan 12: the only dated Jan 12 event ("American Splendor" screening, free) is at the JCC's Soref Community Hall, not at 1360 N Prospect. The exhibit itself is at the museum through May 16, 2027 ($9 adults; 25% off Jan 21-31).
- Grohmann: the "free days in January" claim is supported: free admission Jan 15 (5-9 p.m.), Jan 16, Jan 18, and Jan 21-31, 2027 (sponsored for Museum Days).
- Mitchell Park Domes: Train Show start printed as both Jan 16 and Jan 17 on the same page. Domes After Dark Jan 2, 2027 confirmed; admission $10 ($9 county residents), not free.
- Urban Ecology Center event pages show "Sold out" and "This date has passed" on future free drop-ins while the calendar says "Just show up"; status widgets look broken. Check registration in a browser.
- Lynden Winter Carnival is marked FREE on the homepage; the event page itself does not restate price (garden admission is free).
- Oak Creek market: City's farmers-market page says "2027 Farmers Market Information Coming Soon!"; the Jan 2, 2027 9am-1pm Winter Market appears on the Community Center's own calendar.
- Riverwest market: dates (Jan 10 and 24, 11am-3pm) come from host Amorphic Beer's events page, not the organizer; the venue is a brewery taproom with no NA options listed.
- Harley-Davidson Museum campus goes cashless beginning Jan 4, 2027. Marquette Thursdays Jan 14, 2027, 6-7 p.m., free, at MOTOR Restaurant.
- Not-free rows in a "free-budget" packet: Discovery World (dynamic, unreadable), Villa Terrace ($15), Domes ($10), ABHM ($7), MCHS ($8), JMM ($9), Early Music Now ($30-$70, $10 students), Frankly Music (price unknown), Fiserv Forum tours ($12.95-$21.58), Admirals (unknown), Milwaukee Film (unknown). Flagged as non-material contradictions.
- Alcohol: MAM's Lakeshore Cafe serves wine, beer and cocktails; Admirals games have a Coors Light Chill Zone; Riverwest market is inside a brewery taproom. No NA-labelled drink was found to contain alcohol (no drink menus apply to these rows).
- No December 2026 cancellation or 2027 policy change was found for any row.
