# Agent 2 (Registration, Schedule and Pricing Verification) - Batch 6 Report

Verified Wednesday, December 30, 2026, approximately 08:15-08:50 America/Chicago.
Batch 6: 45 rows (25 events, 20 places) - wellness and winter activities, free and budget options.

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 34 |
| PARTIAL | 9 |
| NOT_CONFIRMED | 0 |
| CONTRADICTED | 2 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL rows: Port Washington Historical Society (hours stated only "through 2026"), Port Washington Winter Market (only a tourism-bureau listing; organizer page is Facebook), W.J. Niederkorn Library (no dated January adult programs), Heat Haven Hoyt Park Jan 1 (Acuity scheduler unreadable; price only "around $35" on homepage), The Hive (no street address anywhere on site, Momence unreadable), Plunge Pewaukee (intro-session price behind Square JS), Adventure Rock (regular hours and age rules not found; day pass price only on a holiday-offerings page), Wednesdays in the Ward (page says the schedule changes in winter), Lapham Peak lighted trails (Friends-group site, not the DNR; rental prices not published).

CONTRADICTED rows: Pulaski Indoor Pool and Noyes Indoor Pool - the packet's intended date is 2027-01-01 and both county pages state the pools are closed Jan 1. Both pools are otherwise operating with posted schedules and fees; the listing just needs a non-holiday January date.

## Method

1. Fetched every starting URL with WebFetch, then followed the business's own pages: event detail pages (library LibCal/LibraryCalendar entries, Healium /happenings/ slugs, Heat Haven /events/ slugs, DNR event pages, Riveredge event pages, Schlitz Audubon event pages), pricing pages, hours pages, store-hours pages, and holiday-hours posts.
2. Schedule/registration lens: for each row I looked for the booking system (Acuity for Heat Haven, Momence for The Hive, Mindbody for AWELL/Tosa Yoga/Healium, ClubReady for YogaSix/Club Pilates, Square for Plunge Pewaukee, Zoo webstore for Samson Stomp, Sunburst ticket shop, LibCal/LibraryCalendar for libraries), whether drop-in or registration, price tiers (intro vs. regular vs. member), capacity/waitlist statements, and age rules. Pricing basis is recorded per row (per person, per session, per pair, free plus vehicle admission, etc.).
3. For events I accepted a date only when the organizer's own page printed the year 2027 or a weekday that matches 2027 (e.g., Wilson Ice Arena holiday schedule prints no year but Dec 21 Monday / Jan 3 Sunday match 2026-27; Shorewood DCC prints "Thursday, January 7" inside a January 2027 calendar).
4. One WebSearch was used (W.J. Niederkorn Library had no starting URL; niederkornlibrary.org and pwlibrary.org failed DNS; search found wjnlib.org). No other searches.
5. No registration, purchase, login, or personal data was entered anywhere. Booking pages were read only as public pages.
6. JSON was validated with `python3 -I` (json.load) and id order checked against the packet.

## Tool limitations

- heathaven.as.me (Acuity): all scheduler pages (HoytPark, HoytParkCalendar, HeatHavenAtBlum) render only the title. Live session times, capacity, and prices had to come from heathaven.co event pages instead.
- momence.com (The Hive): empty response; schedule and capacity unreadable.
- checkout.square.site / square.link (Plunge Pewaukee): title only; intro-session price unreadable.
- floatoasis.floathelm.com: showed contact details and a "system is disabled" message; prices taken from floatoasisspa.com instead.
- shorewood.librarycalendar.com: DNS failure; the library's own /connect/events/?eid= pages worked.
- Adventure Rock: /make-a-reservation/, /pricing/, /faq/, /rates/, /day-pass/, /walkers-point/ all 404; day pass $25 came from /holiday-offerings-new/.
- Heat Haven /faq, /locations, /plan-your-visit carry no prices or age rules.
- Perspire booking buttons point to "#" or the app; no web booking URL.
- Port Washington Winter Market organizer URL is a Facebook page (not fetched).
- Sunburst snow-tubing page carries a stale "closed for the season" banner that conflicts with its own ticket shop selling January 2027 dates.

## For the editor to check by hand

- Pulaski and Noyes pools: closed Jan 1 - change the listing date.
- The Hive (Bay View): the site never prints a street address ("Our Future Home"); confirm 2160 S Kinnickinnic Ave and opening-day programming by phone (414) 401-9695.
- Port Washington Historical Society: hours published "through 2026" only; confirm January 2027 winter hours.
- New Berlin and Waukesha library hours widgets showed Thu-Fri "Closed", which conflicts with their regular-hours pages; likely holiday-week widget state, but verify.
- Wilson Ice Arena: county page lists zip 53211 for 4001 S. 20th St., which looks wrong (left null).
- Waukesha "Jammin' JanBoree" (Jan 30) programs are all tagged Children; the Jan 12-14 adult book clubs/wellness talk fit an adult guide better.
- Schlitz Audubon Illuminated Hike Jan 2 is Sold Out; several January wellness programs show 1-13 tickets left as of Dec 30.
- Retzer Nature Center: a new vehicle permit requirement begins Jan 1, 2027 (fee not shown); rental availability is snow-dependent.
- Lapham Peak: snow-dependent; rental prices/hours live on Nordic Specialists' site, not fetched.
- Heat Haven Jan 1 "Sweat the Regret": price not printed on the event page (homepage says around $35; weekend socials $40); Hoyt Park beer garden supplies drinks, so alcohol may be present on premises.
- Dry & Toasty Fest: NA brands and ABV statements not published; do not infer 0.0%.
- Healium Community Meditation Jan 24: free sign-up currently requires emailing the studio because of a Mindbody glitch.
- Sunburst: ignore the stale "closed" banner; ticket shop sells Jan 1-3 and Jan 7-9, 2027 at $30 (Jan 4-6 not available online).

## Summary

34 CONFIRMED, 9 PARTIAL, 2 CONTRADICTED, 0 NOT_CONFIRMED/CLOSED/NOT_FOUND/NOT_HAPPENING. No closures found. No alcohol found inside anything presented as NA (no ABV statements published anywhere in this batch). No wrong-year events: every CONFIRMED event date carried 2027 or a 2027-matching weekday on the organizer's own page. Address corrections: none material; one suspicious zip (Wilson Ice Arena 53211 on the county page) and one missing address (The Hive).
