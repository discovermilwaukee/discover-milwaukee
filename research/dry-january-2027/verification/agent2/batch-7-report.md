# Agent 2 (Registration, Calendar and Pricing Verification) - Batch 7 Report

Verified Wednesday, Dec. 30, 2026, approximately 08:15-08:50 America/Chicago. Packet: `packets/batch-7.json` (44 rows: 35 January 2027 events, 9 places; all free-budget section). Output: `verification/agent2/batch-7.json` (44 objects, packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 31 |
| PARTIAL | 10 |
| NOT_CONFIRMED | 2 |
| CONTRADICTED | 1 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL rows: Discovery World (Jan 1; prices image-only), Villa Terrace (Jan 3; $15, no free day, possible New Year's-weekend closure), Milwaukee County Historical Society (Jan 21; no Jan 21 hook on own site), Betty Brinn Community Access Day (no 2027 dates posted), Fondy Winter Market (Jan 16 only in press), Frankly Music (price unreadable), Wauwatosa Library yoga (free not printed), Admirals Jan 2 (price unreadable), Milwaukee Film Jan 9 (price not printed), Cathedral Wednesday concerts (no January dates posted).

NOT_CONFIRMED: Oak Creek Winter Farmers Market (official site says 2027 info "coming soon"; Jan 2 date only in Urban Milwaukee), MSO Guitar Festival Coffee Break at Colectivo (mso.org 403; colectivo.com/events 404).

CONTRADICTED: Jewish Museum Milwaukee "American Splendor" screening Jan 12, 2027. Date, time (7-9 PM), free price and JCC registration all confirmed on the museum's own event page, but the LOCATION is "Daniel M. Soref Community Hall, JCC" (6255 N. Santa Monica Blvd.), not the museum at 1360 N. Prospect Ave. Material address contradiction.

## Method

1. Fetched every starting URL with WebFetch (one call per URL), then followed the organizer's own calendar/event/visit/hours/admission pages and the public ticketing or registration page (Fevo, PatronBase, VBO Tickets, Blackbaud, Roller, GivePulse, LibraryCalendar, Communico, ticketapp) read-only.
2. For each event I looked for the date with a printed 2027 year or a weekday that only matches 2027, the start/end time, the price basis exactly as printed, registration requirement and any capacity/sold-out language, and age rules. For places I looked for posted hours, address, pricing and current dated content (holiday closures through Jan 2027).
3. Recorded one source object per page read, with the retrieval wave timestamp and which fields it supports. Secondary sources (Urban Milwaukee, VISIT Milwaukee for other museums) are marked as secondary and never used alone to confirm.
4. WebSearch used once (Oak Creek), within the 3-search budget. No registrations, purchases, logins or form entries were made.

## Tool limitations and blocked hosts

- `purchase.h-dmuseum.com` (H-D Museum ticket store): HTTP 403. Museum admission prices not read (the Marquette Thursdays event itself is free and confirmed on harley-davidson.com).
- `mso.org` and `mso.org/events/`: HTTP 403. MSO Coffee Break row unverifiable.
- `colectivo.com/events`: 404 after redirect from colectivocoffee.com.
- JS-only shells with no readable data: `discoveryworld.ticketapp.org` (no prices/dates), `ecom.roller.app` Betty Brinn checkout, `wlc.vbotickets.com` Frankly Music, `jccmilwaukee.my.site.com` registration, `gofevo.com` event pages (Fiserv tours, Admirals: date and venue only, no times/prices), `feedingamericawi.givepulse.com` (no shift listings), `mpl.libnet.info/events` Communico calendar (navigation only), `milwaukeeadmirals.com/schedule/` January month view.
- Discovery World and Betty Brinn publish admission prices as images; Discovery World's dollar amounts could not be read at all (Betty Brinn's plan-your-visit page did have text prices).
- 404s on guessed URLs: discoveryworld.org/visit/hours/, several harley-davidson.com museum subpages, msoe.edu/grohmann-museum/events/, marquette.edu/haggerty-museum/hours-and-directions.php (correct page is hours.php), villaterrace.org/visit/ and /events/ (correct paths under /plan_your_visit/ and /exhibitions_events/), bbcmkids.org/visit/, ramart.org/visit/ and /plan-your-visit/ (correct page is /ram-downtown/), oakcreekwi.gov farmers-market FAQ and "what's happening" pages, wauwatosalibrary.org/event/yoga-17581 (worked at wauwatosa.librarycalendar.com).

## For the editor to check by hand

1. **Jewish Museum "American Splendor" (Jan 12)**: event is at the JCC in Whitefish Bay area (6255 N. Santa Monica Blvd.), not the museum. Re-address or drop. Registration via JCC portal could not be read.
2. **Villa Terrace (Jan 3)**: no free program exists ($15 adult / $10 student / $5 senior); the hours page lists an undated "New Years Weekend" closure that may cover Sunday Jan 3, 2027, the last day of the Falkman exhibition. Call (414) 293-5678.
3. **Discovery World (Jan 1)**: appears open 9am-4pm (holiday-hours banner without year; a Jan 1, 2027 Animal Encounters program is on the calendar) but prices are unreadable and the calendar carries stale "January 3, 2026 CLOSED" text. Not free.
4. **Betty Brinn Community Access Day**: program rules confirmed (third Thursday 9am-7pm, free, groups under 10, capacity-limited) but the page says "2026 Community Access Days... No Events" and lists no 2027 dates. Do not publish Jan 21 until posted.
5. **Oak Creek Winter Market (Jan 2)** and **Fondy Winter Market (Jan 16)**: January dates exist only in Urban Milwaukee's Nov 6, 2026 roundup. Fondy's own page confirms venue (Sherman Phoenix) and 10am-3pm but no dates; Oak Creek's official page says 2027 info coming soon.
6. **Riverwest Winter Market (Jan 10)**: confirmed on host Amorphic Beer's calendar (Sunday 11am-3pm) but it is inside a brewery taproom that opens at 11am on market days; Dry January framing should note this.
7. **MSO Guitar Festival Coffee Break (Jan 19)**: entirely unverified; mso.org blocks fetching.
8. **Pricing gaps on otherwise-confirmed events**: Frankly Music (Jan 25), Admirals (Jan 2), Milwaukee Film Rocky Horror (Jan 9, 11:55 PM, Rated R), Wauwatosa Library yoga (Jan 7). None printed a price I could read; budget status unverified.
9. **Cathedral Wednesday Concert Series**: free with free-will offering, 12:15-12:45 PM, but no January 2027 dates or performers are posted; confirm the series runs in January.
10. **MCHS (Jan 21)**: the museum's own site has no Jan 21 event and does not mention Museum Days or "Behind the Marquee" (those appear only on VISIT Milwaukee). MCHS is closed Jan 11-15, 2027 for maintenance.
11. Minor: WCM Jan 16 is a "Horn Studio Recital: Darcy Hamlin" (free), not a generic student/faculty recital; UEC snowshoe hike card says "Just show up" but its Blackbaud page says registration required ($7-$10 pick-your-price); Feeding America minimum age reads 10 on its site and 12 on GivePulse; Domes Train Show opening printed as both Jan 16 and Jan 17.

## Notable confirmed free offerings (organizer's own page, 2027 date printed or weekday-matched)

MAM pay-what-you-wish every Thursday 4-8 pm (Jan 7 is a Thursday; cafe serves alcohol); H-D Museum Marquette Thursdays Jan 14 6-7 PM free at MOTOR; Grohmann free Jan 15 (5-9), Jan 16 (12-6), Jan 18, Jan 21-31; Haggerty always free (reopens Jan 4, 2027); Charles Allis Free Admission Thursday Jan 7 11-5 and Winter Gallery Night Jan 15 5-8; Domes After Dark Jan 2 9am-8pm included with $10/$9 admission; Zoo Family Free Day Jan 2 (parking $15+fees); Lynden Winter Carnival Jan 23 10-4 FREE, Knit @ Lynden Jan 12, Dog Days Jan 16 (garden admission free); RAM Craft Chat Jan 10 1-2pm free, no RSVP; Winter Gallery Night & Day Jan 15-16 free; Museum Days Jan 21-31; Festival City Symphony Jan 30 2pm free (box office 1pm); WCM Jazz Jam Jan 12 7pm and Horn Studio Recital Jan 16 3pm free; MLK Celebration Jan 18 4pm free, all ages; Arts @ Large yoga Jan 9 12-1 free and closing celebration Jan 15 6-9 free; UEC Jan 2, 7, 16 free programs; Early Music Now Jan 23 5pm ($10 student tier, $30-$70 adult); Fiserv Forum tours Jan 17/22/23/24/29 ($12.95-$21.58).
