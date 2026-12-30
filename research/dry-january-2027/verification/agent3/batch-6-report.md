# Agent 3 (Social, Recency and Contradiction Verification) - Batch 6 Report

Verified Wednesday, Dec. 30, 2026, approximately 08:05-08:50 America/Chicago. Packet: `packets/batch-6.json` (45 rows: 25 January 2027 events, 20 places; wellness, winter activities, free and budget options). Output: `verification/agent3/batch-6.json` (45 objects, packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 34 |
| PARTIAL | 8 |
| NOT_CONFIRMED | 1 |
| CONTRADICTED | 2 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

Confidence: high 30, medium 13, low 2.

## Method

1. Fetched every starting URL with WebFetch (about 110 fetches total), then navigated each organization's own pages: event detail pages, calendars (LibraryCalendar / LibCal keyword and age-group filters), pricing, hours, store-hours, contact, holiday-hours and park-alert pages.
2. Recency lens: for each row I looked for (a) the year 2027 or a weekday that matches 2027 on the organizer's page, (b) December 2026 notices (holiday closures, cancellations, "coming soon", "closed for the season"), (c) season status for weather-dependent listings (rinks, snowmaking, snowshoe rentals, tubing), and (d) anything on the business's own page that contradicts the packet's name, address or date.
3. WebSearch used once (budget rule): the W.J. Niederkorn Library row had no starting URL and my domain guesses (niederkornlibrary.org, pwlibrary.org) did not resolve; the search surfaced wjnlib.org, which I then read directly.
4. No orders, bookings, registrations or logins. Booking platforms (Acuity, Momence, Square, Mindbody, Sunburst shop, Adventure Rock portal) were only read as public pages.
5. Every result object cites each page read, the fields it supports, and a note on what the page said. Costs were not assumed free unless the page said so (Oconomowoc's calendar carries a "free and open to the public" statement; most other library pages do not state cost).

## Tool limitations

- JS-only / unreadable: heathaven.as.me (Acuity) booking pages (title only); momence.com page for The Hive (empty); Square checkout for Plunge Pewaukee (title only); shorewoodlibrary.org/connect/events/ calendar widget (template placeholders; the per-event `?eid=` page did render); laphampeaksnowmaking.org/trail-conditions ("Loading..."); Perspire /locations locator; Adventure Rock portal pass page (no price); Sunburst ticket shop (prices rendered, time slots did not).
- Blocked / no content: facebook.com/portwashingtonwintermarket (title only).
- 404s: adventurerock.com/make-a-reservation/ (packet starting URL), /pricing/, /walkers-point/, /day-passes/, /locations/, /day-pass/, /walkers-point/memberships/; aestheticallywell.com/pricing and /membership; thesaltspotllc.com/brookfield; waukeshacounty.gov Retzer long path and one park-alerts path (alternates worked); laphampeakfriends.org/ski-rentals/ and /rentals/ (the real slug is /skirentals/).
- Timeout: wjnlib.org home page (60 s); the /visit/ and /events/ pages loaded.
- DNS failures: niederkornlibrary.org, www.pwlibrary.org, shorewood.librarycalendar.com.
- Waukesha County Museum event pages do not print the year; the year was taken from the museum home page listing.

## For the editor to check by hand

Date / contradiction findings (material):
- **Pulaski Indoor Pool** and **Noyes Indoor Pool** (intended date 2027-01-01): both County Parks pages list Friday, January 1 as **Closed**. Re-date to Jan 2 or later; Noyes also has no Sunday hours. Marked CONTRADICTED.
- **Retzer Nature Center snowshoe rentals**: the county Park Alerts page currently says "Snowshoe rentals are not available" (offered "as conditions allow"); the Learning Center is closed Dec 31-Jan 3; and "Beginning January 1, 2027, all Retzer users must purchase an annual membership or daily permit" (price not published on pages read). PARTIAL; confirm rental status and permit cost before calling it free.
- **Perspire Sauna Studio Brookfield**: page lists hours and prices but also invites sign-ups for "updates on our studio opening" and "founding membership rates"; no "now open" statement anywhere. Call (262) 333-2188 to confirm it is open. PARTIAL, low confidence.
- **Port Washington Historical Society**: its own site gives conflicting winter days (Wed/Thu "through 2026" on the events page vs Mon/Thu Oct-June on the Resource Center page) and no 2027 statement. Call 262-268-9150.
- **Port Washington Winter Market**: only source with January 2027 dates is the Visit Port Washington tourism listing (secondary); organizer's Facebook page unreadable; neither Edison Hall nor Inventors Brewpub mentions the market. NOT_CONFIRMED. Venue is a brewpub (alcohol on premises).

Non-material but worth fixing:
- **Waukesha County Museum**: Museum Days ($5) is Jan 21-30, 2027; Coffee with the Curator is a separate event on **Jan 9, 2027 at 10:30 am**, not Jan 21. Museum is closed until it reopens Wednesday, Jan 6, 2027.
- **Waukesha Public Library Jammin' JanBoree (Jan 30, 2027)**: confirmed with the 2027 date, but all three JanBoree sessions are children's programs (caregivers required for under-11s). Adult January programs are listed separately in the result object.
- **Wilson Ice Arena**: page prints ZIP 53211 for 4001 S. 20th St. (likely 53221). Jan 1, 2027 public skate confirmed noon-3 and 3:30-6:30 pm.
- **Adventure Rock**: Dec 31, 2026 hours are listed two ways (9am-8pm vs 9am-10pm); the $25 gear-included day pass appears on a holiday-offerings page and may be holiday pricing; Walker's Point regular hours could not be read.
- **Sunburst snow tubing**: tubing page copy says "We're closed-thanks for a great season!" while the ticket shop sells tubing for Dec 30-Jan 9, 2027 ($30 advance / $40 day-of) and the home page lists January 2027 races. Treat the closed banner as stale, but confirm by phone (262.626.8404). Bar on site.
- **The Hive (Jan 2, 2027 grand opening)**: date confirmed on hivemke.com, but the street address (packet: 2160 S. Kinnickinnic Ave.) is not published anywhere readable on the site ("KinetiK building in Bay View" only). No drop-in price; "Refreshments" unspecified.
- **Lapham Peak**: lighted loops Mon-Sat until 9 PM confirmed (Jan 6 is a Wednesday), but whether the snowmaking loop is open right now could not be read; rental hours/prices (Nordic Specialists at Evergreen Shelter) are on the vendor's site, not read. Candlelight Hike/Ski is Sat Jan 30, 2027, 5-8:30 pm.
- **Schlitz Audubon Jan 2**: the Illuminated Hike (5-7 pm, $12-$18) is **sold out**; Raptor Saturday 1-2 pm and trails/admission are open.
- **Havenwoods**: only the Jan 1, 2027 First Day Hikes (7 am and 10 am) were seen; the packet's "January 2027 programs (incl. Winter Break Milwaukee)" were not found on pages read.
- **W.J. Niederkorn Library**: operating and address confirmed via wjnlib.org, but the events page showed "events not found", so "free January programs" is unconfirmed.
- **Wednesdays in the Ward**: free weekly run confirmed on PRO's page with no winter pause stated, but the page is undated; check the PRO Run Club app/Instagram for Dec 30 and Jan 6.
- **Heat Haven Jan 1**: the organizer calls it "Sweat The Regret (January 1st & 2nd)"; price for Jan 1 slots is not on the event page (home page says community sessions are "around $35/person"). A Nov 1, 2026 Heat Haven event advertised discounted beers, so alcohol may be available at some Hoyt Park events; none mentioned for Jan 1 or Dry & Toasty Fest.
- **Dry & Toasty Fest (Jan 16, 2027)**: no brands or ABV statements published; "nonalcoholic" is the organizer's wording only.

Holiday closures seen (all Dec 31, 2026 / Jan 1, 2027 unless noted): New Berlin, Oconomowoc, Shorewood, West Allis (closes 5 pm Dec 31; closed Jan 1), Niederkorn, Waukesha libraries; Waukesha County Museum (Dec 23-Jan 5); Schlitz Audubon (Jan 1); Retzer Learning Center (Dec 31-Jan 3); Pulaski/Noyes pools (Jan 1); Wilson Ice Arena open Jan 1, closed Jan 3; WAC Downtown Jan 1 6:30am-4pm.

## Summary

34 CONFIRMED, 8 PARTIAL, 1 NOT_CONFIRMED, 2 CONTRADICTED. No permanent closures found. The two contradicted rows are the Jan 1 pool listings (closed that day). Season-dependent uncertainties remain for Retzer snowshoe rentals (currently unavailable, new 2027 permit), Lapham Peak snowmaking status, Sunburst's stale "closed" copy, and Perspire Brookfield's open status. All 25 event rows except the two pools and the winter market carry a 2027 date (or matching weekday) on the organizer's own page.
