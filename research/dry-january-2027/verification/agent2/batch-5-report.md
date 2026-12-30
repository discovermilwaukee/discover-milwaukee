# Agent 2 (Booking, Ticketing and Pricing Verification) - Batch 5 Report

Verified Wednesday, December 30, 2026, approximately 08:40-08:58 America/Chicago. Packet: `packets/batch-5.json` (K=5, N=2), 45 rows: free/budget activities, date-night experiences, wellness places and ten January 2027 events. Output: `verification/agent2/batch-5.json` (45 objects, packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 35 |
| PARTIAL | 9 |
| NOT_CONFIRMED | 0 |
| CONTRADICTED | 1 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL rows: wanaki-golf-course-indoor-golf-simulators, art-perspective-gallery-january-2027-workshops, adventure-rock-brookfield, mullett-ice-center-public-skate, peace-yoga-studio-wellness-center, ozaukee-ice-center-public-skate, fox-point-village-ice-rink, germantown-community-library-winter-reading-program-adult-pr, germantown-village-parks-kinderberg-park-sledding-hill-spass.

CONTRADICTED row: cedarburg-winter-festival-2027-a-cedarburg-tradition-with-a- (organizer dates it Feb 20-21, 2027, not January).

## Method

1. Fetched every starting URL with WebFetch (all 45 rows, ~95 fetches total), then followed the business's own booking, rates, menu, hours, events and ticketing pages.
2. Lens applied: ticketing/registration systems and pricing basis. Read public pages of Arts People (Waukesha Civic Theatre), ThunderTix (CPAC), Crystal Ridge's own shop, OpenTable link (Luxe), TripWorks (Hawaii Fluid Art), foreUP (Wanaki), easy-ware (Racine Theatre Guild), Salesforce Sites (Sunset Playhouse), Milwaukee and Waukesha County WebTrac, FinnlyConnect (Mullett), PodPlay (Pickleball Kingdom), SchedulWerks (Ozaukee), LibraryCalendar and mylibrary.digital (libraries), DNR pass shop (shop.wi.gov). Nothing was booked, registered, logged in to or purchased.
3. Menu PDFs: Slingshot Bar menu extracted with pypdf in a scratch venv; Luxe Golf Bays menu had no text layer, so it was rendered to PNG with PyMuPDF and read visually. Both noted as "PDF" in sources.
4. Pricing basis recorded exactly as published (per bay per hour, per 75-minute booking, per person per session, per skater, per pair of snowshoes, per vehicle, etc.).
5. Events: accepted only dates carrying the 2027 year or a weekday matching 2027 on the organizer's or ticket vendor's page.
6. WebSearch used once (Ozaukee Ice Center address, restricted to ozaukeeicecenter.org); the result snippet (5505 W. Pioneer Rd) is recorded only in notes because the center's own pages show just "Pioneer Road, Mequon".

## Tool limitations

- HTTP 403: foreupsoftware.com and app.foreupsoftware.com (Wanaki bookings); wimilwaukeectyweb.myvscloud.com (Milwaukee County WebTrac: Brews & Snowshoes, Forest Bathing registration); wiwaukeshacountyweb.myvscloud.com (Waukesha County WebTrac: Retzer programs, Eble Glow Skate tickets, events.waukeshacounty.gov); cedarburgperformingartscenterinc.thundertix.com/events (root page worked); germantownlibrarywi.events.mylibrary.digital.
- HTTP 404: adventurerock.com/make-a-reservation/ (a packet starting URL), adventurerock.com/brookfield/, adventurerock.com/day-passes/, slingshotbarmke.com/bar-hours (hours found on barsandrecmke.com), ozaukeeicecenter.org/contact, /directions, /about.
- JavaScript-only shells (no readable content): purchase.theoac.net, purchase.schauercenter.org, racinetheatre.easy-ware-ticketing.com, Sunset Playhouse Salesforce ticket page, TripWorks widget (root is a login screen; not used), reservebarsandrec.com calendar, PodPlay, FinnlyConnect, SchedulWerks, Adventure Rock portal pass pages, LibraryCalendar month views (the /events/upcoming list views did render), Just Kiln' Time calendar, Peace Yoga Google Calendar embed, Brown Deer library calendar.
- Seat-level availability was therefore not visible for any ticketed show; `availability_status: "open"` means "on sale with no sold-out notice on the organizer/vendor page".
- Images not readable: Luxe Golf Bays hours table, Ozaukee Ice Center holiday schedule image, Brookfield Farmers' Market year (none printed).
- Timeout: Waukesha Civic Theatre Fun Home production page on first attempt (succeeded on retry).

## Items for the editor to check by hand

1. **Cedarburg Winter Festival** is February 20-21, 2027 (organizer page, marked tentative) and is alcohol-forward (pub tent, beer & wine booth). Not a January listing.
2. **Brews and Snowshoes (Wehr, Jan 22)** is a beer-sampling walk; the page does say non-alcoholic brews are also sampled and teens are welcome. Editorial fit for Dry January is questionable.
3. **Luxe Golf Bays** menu has a genuine "NA MOCKTAILS" section ($7) and Heineken 0% ($5), but also a "THC BEVERAGES" line (Eagle Park Pink Lemonade Kooler THC 5mg, $8). Daily hours are an unreadable image.
4. **Slingshot Bar** N/A cocktails use Ritual "Spirit Alternative" products with no ABV printed; menu PDF is dated 11/2025.
5. **Cedarburg Art Museum** is closed Jan 6-17 (year not printed, but it follows the 2026 list) plus Jan 1; only about two weeks of January are open.
6. **Art Perspective Gallery** workshops carry dates only as title codes (270110 etc.); one URL slug (010927) conflicts with its code (270110). Confirm dates and times by phone (262-235-4010).
7. **Ozaukee Ice Center**: street number/ZIP absent from its own site; public skate Sundays 12:00-1:30 PM with "Times subject to change"; no January 2027 dates seen.
8. **Germantown Spassland Park** ice rink appears only in the 2027 Recreation Guide PDF, not on the park's facility page; no rink status, lights or hours published anywhere. Kinderberg sledding hill is confirmed on both.
9. **Fox Point rink** page says 2026-27 ice is not yet safe; re-check status at publication.
10. **Retzer Nature Center** begins requiring a vehicle permit/membership on January 1, 2027 (daily permit price not found on the pages read); JanBoree Jan 23, 2027 is explicitly free entry.
11. **JCC** publishes its city as Milwaukee (53217), not Whitefish Bay as in the packet; non-material but should match the JCC's own usage.
12. **Adventure Rock**: day-pass and rental prices could not be read anywhere (portal is JS, reservation page 404); only the $75 Fundamentals of Climbing price is confirmed.
13. **Eble Park Glow Skate Jan 1, 2027**: advance online purchase required and "sessions often sell out"; sold-out status could not be checked (WebTrac 403).
14. Library hour footers on LibraryCalendar (Brookfield "Fri closed", Elm Grove "Fri-Sat closed", Cedarburg Thu/Fri closed) reflect the New Year holiday week; regular hours should be confirmed before printing.
15. Circle B Recreation publishes Saturday hours as "11:00pm - 2:30am" (almost certainly 11:00am) and has no online lane booking; lane availability is by phone.

## Summary

35 CONFIRMED, 9 PARTIAL, 1 CONTRADICTED, 0 NOT_CONFIRMED/CLOSED/NOT_FOUND/NOT_HAPPENING. All ten January 2027 events in the packet carry the 2027 year on the organizer or ticket-vendor page (Schauer Jan 23, OAC Jan 9, WCT Jan 29 and Jan 8, CPAC Jan 9, Eble Jan 1, Forest Bathing Jan 10, Retzer Jan 23, Brown Deer library Jan 12, JCC Jan 3), plus Lobby Hero Jan 8-16, God of Carnage Jan 15-31, Brews & Snowshoes Jan 22 and the Lapham Peak candlelight hike Jan 30. No closures found. No "NA" drink was shown to contain alcohol; ABV statements are absent from every NA cocktail seen (only "Heineken 0%" carries a figure in its name). The one wrong-month listing is Cedarburg Winterfest (Feb 20-21, 2027). Address corrections: JCC city (Milwaukee per the JCC), Adventure Rock ZIP 53072, Germantown park street addresses added, Ozaukee Ice Center street number still unverified on its own site.
