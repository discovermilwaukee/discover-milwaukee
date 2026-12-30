# Agent 1 (Official Source Verification) - Batch 6 Report

Verified Wednesday, Dec. 30, 2026, approx. 08:20-08:50 America/Chicago. Packet: `packets/batch-6.json` (45 rows: 25 events, 20 places; wellness, winter activities, free/budget).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 37 |
| PARTIAL | 5 |
| NOT_CONFIRMED | 1 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 2 |

## Method

1. Fetched every starting URL with WebFetch, then navigated each organization's own pages: hours/visit pages, event detail pages, pricing/policy pages, library calendars (LibraryMarket/LibCal), DNR event and admission pages, booking pages.
2. For events, required the organizer's own page to print 2027 or a weekday matching 2027 (Jan 1, 2027 = Friday; Jan 2 = Saturday; Jan 7 = Thursday; etc.). Milwaukee County pool/arena pages do not print a year; I accepted them only because the holiday weekdays (Mon Dec 21, Fri Jan 1, Sun Jan 3) match 2026-27.
3. Recorded prices and pricing basis as published ("free" only when the page says free; no inference from library context).
4. One WebSearch used (of 3 allowed) to find the W.J. Niederkorn Library domain (wjnlib.org) because the packet gave no starting URL. No ordering, booking, registration or login.

## Tool limitations

- JS-only / unreadable: heathaven.as.me (Acuity, both locations), momence.com (The Hive), Square checkout (Plunge Pewaukee first-session price), Float Oasis floathelm booking, Salt Spot booking widget, Facebook (Port Washington Winter Market organizer page returned title only).
- Blocked: wjnlib.events.mylibrary.digital returned HTTP 403 (W.J. Niederkorn programs unreadable).
- 404s: adventurerock.com/make-a-reservation, /walkers-point/, /walkers-point/memberships; heathaven.co/faq; hivemke.com/membership; performancerunning.com/pages/locations (found /pages/pro-locations instead).
- Timeouts: wjnlib.org homepage on first attempt (second attempt succeeded).
- LibraryMarket calendars ignore start_date/end_date filters; found Waukesha's Jan 30 Jammin' JanBoree by paging (?page=2).

## Findings for the editor

- **Two Jan 1 pool rows are NOT_HAPPENING**: Milwaukee County's own pages list Pulaski Indoor Pool "January 1 (Friday): Closed" and Noyes "Friday, January 1st: Closed." Both pools run year-round schedules otherwise; Saturday Jan 2 has lap swim 10-11:30am and open swim noon-4:45pm at both. Re-date or drop.
- **Port Washington Winter Market (NOT_CONFIRMED)**: only the Visit Port Washington aggregator shows the Jan 2, 2027 market; the organizer's page is Facebook (unreadable) and neither Inventors Brewpub nor Edison Hall lists it. Venue is a brewpub (beer served).
- **The Hive Wellness & Social (PARTIAL)**: site confirms Grand Opening January 2, 2027 and hours but prints no street address anywhere (only "Bay View KinetiK Building"); the packet's 2160 S. Kinnickinnic Ave. could not be verified. No day-pass price; memberships only.
- **Sunburst snow tubing**: the tubing page contains an undated "We're closed - thanks for a great season!" line under both rate blocks, yet the ticket shop sells tubing for Dec 31-Jan 3 and Jan 7-9 ($30 advance) and the homepage calendar lists Jan 2027 races. Treated as stale text; flagged material. Jan 4-6 "Not Available Online." Call 262.626.8404 before publishing.
- **Adventure Rock Walker's Point (PARTIAL)**: address confirmed, but no day-pass price or regular hours anywhere reachable; the homepage "Winter Break Hours" block has weekdays from 2024-25 (Tue Dec 24, Wed Jan 1) and the holiday-specials page is dated Nov 2025-Jan 2026 "Event Ended."
- **Port Washington Historical Society (PARTIAL)**: free Resource Center hours are stated "Wed and Thurs 1-4PM through 2026"; no January 2027 statement. First 2027 event is Feb 18.
- **W.J. Niederkorn Library (PARTIAL)**: address, hours and Dec 31-Jan 1 closure confirmed; event calendar blocked (403); "Winter Reading Challenge Jan 1-31" has no year printed.
- **Plunge Pewaukee (PARTIAL)**: prices and address confirmed, but the site shows only "Open today" hours, a 2025 copyright and no dated 2026/27 content.
- **Waukesha County Museum**: Museum Days ($5 per person) confirmed Thu Jan 21-Sat Jan 30, 2027; museum is closed Dec 23-Jan 6, 2027. Janboree on Jan 30 says free admission, which overlaps the $5 window.
- **Waukesha Public Library "Jammin' JanBoree"** (Sat Jan 30, 2027) is a children's program (caregivers required under 11), not an adult event. Many adult programs in January confirmed with dates.
- **New Berlin library**: weekly hours block says "Thu: Closed / Fri: Closed" yet the Jan 7 (Thursday) Novel Suspects program is listed 6:30-7:30pm - likely a hours-display quirk; check.
- **Retzer Nature Center**: a new vehicle daily permit/annual membership requirement starts Jan 1, 2027 (price not posted; the general parks page still says "except Retzer"). Snowshoes $7/4 hr, $11/day.
- **Schlitz Audubon Jan 2**: Raptor Saturday 1-2pm free with $12 admission is open; the 5-7pm Illuminated Hike that night is SOLD OUT.
- **Heat Haven**: Sweat The Regret (Jan 1-2, 2027) event page prints no price; the site's "what to expect" page states $35 per 75-minute community session. Dry & Toasty Fest (Jan 16, 2027) is an NA tasting with $25/$50 tiers; no brands or ABV statements listed, and whether alcohol is also sold at the Hoyt Park venue is not stated (a Nov 2026 event there advertised "$2 off beers").
- **Wilson Ice Arena** page prints ZIP 53211 for 4001 S. 20th St. (likely 53221); recorded as published.
- **Lapham Peak lighted trails**: not a dated event per se; the Jan 6, 2027 date is the start of the Friends' Wednesday league/time trials. Lights Mon-Sat until 9 PM in snow season; vehicle sticker ($13 daily) plus $5 daily trail pass required for skiing (16+).
- No THC/CBD products and no alcohol-in-"NA" issues found in this batch (no ABV statements existed to check).
