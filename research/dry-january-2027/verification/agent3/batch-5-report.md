# Agent 3 (Social, Recency and Contradiction Verification) - Batch 5 Report

Verified Wednesday, Dec. 30, 2026, roughly 08:40-08:50 America/Chicago. 45 packet rows (date-night activities, January 2027 events, wellness places, free/budget listings). Lens: is it still true right now - seasonal and renovation closures, changed fee policies, discontinued or cancelled programs, last-year (January 2026) events masquerading as 2027, December 2026 notices, and contradictions with the packet's name, address or date.

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 25 |
| PARTIAL | 18 |
| NOT_CONFIRMED | 1 |
| CONTRADICTED | 1 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

## Method

1. Fetched every starting URL with WebFetch, then followed the organization's own hours, rates, menu, events and ticket pages where they existed (about 110 fetches in all).
2. For every event, required the year 2027 or a weekday consistent with 2027 on the organizer's or ticket platform's own page. Where a page printed no year (Crystal Ridge shop calendar, Brookfield Farmers Market banner, Kenosha HarborMarket, Ozaukee Ice Center), I checked the weekday against the 2027 calendar and said so in `assumptions_or_gaps` rather than asserting the year.
3. Looked for recency signals on every page: copyright year, latest dated post, holiday-hours notices, "winter break"/closure lists, December 2026 cancellations.
4. Menu PDFs: downloaded both. Slingshot Bar's menu has a text layer and was extracted with pypdf (`python3 -I`) in a scratch venv. Luxe Golf Bays' Nov 2026 PDF has outlined text (no fonts, no text layer); I split it with pypdf and rendered each page to PNG with macOS `sips`, then read the images visually.
5. WebSearch: one search (Retzer Nature Center fee change), used because the packet's registration link (`wauk.co/program`) redirected to a 403 host and the fee notice was material. No other searches.
6. Did not order, book, register, log in or submit any form. Instagram/Facebook were not attempted because no site linked a page that renders without a login; this is noted where it leaves a gap.

## Tool limitations (hosts that blocked or returned nothing)

- 403 Forbidden: foreupsoftware.com (Wanaki booking), cedarburgperformingartscenterinc.thundertix.com, wimilwaukeectyweb.myvscloud.com (Milwaukee County WebTrac, both Wehr events), wiwaukeshacountyweb.myvscloud.com (Waukesha County WebTrac, via wauk.co/program), germantownlibrarywi.events.mylibrary.digital.
- JS-only shells (no readable content): purchase.theoac.net, purchase.schauercenter.org, sunsetplayhouse.my.salesforce-sites.com, hfa-glendale.tripworks.com, mulletticecenter.finnlyconnect.com, pickleballkingdom.podplay.app, Just Kiln' Time calendar, Peace Yoga schedule (embedded Google Calendar), arts-people.com seat maps (dates/prices readable, availability not), librarycalendar.com month views for Brookfield and Elm Grove (the Brookfield `/events/upcoming` list view did render).
- 404: adventurerock.com/make-a-reservation/ (packet starting URL), several guessed Retzer, Germantown and Ozaukee Ice Center sub-pages.
- Redirects followed: barsandrec.com -> barsandrecmke.com (hours); wauk.co/program -> Waukesha WebTrac splash (403); yourpassnow.com says Wisconsin passes moved to shop.wi.gov.
- Luxe menu PDF: section headers and ingredient descriptions rendered, but item names and prices did not, so the three NA mocktails are described only by ingredients.

## Findings the editor should look at by hand

Wrong month / contradiction
- **Cedarburg Winter Festival** (CONTRADICTED): the official page dates Winterfest 2027 to Saturday-Sunday Feb 20-21, 2027, not January; every item is marked tentative; and alcohol is central (pub warming tent, beer & wine booth, Cedarburg Arms Pub). Does not belong in a January guide.

Closures and seasonal status in January 2027
- **Cedarburg Art Museum**: closed Jan 6-17 for exhibition transitions and building maintenance, plus New Year's Eve/Day. January open days are effectively Jan 2-3 and Jan 20-31. The closure list prints no year; confirm it applies to 2027.
- **Fox Point Village Ice Rink**: page says "2026-2027 winter conditions are not yet cold enough to create safe ice" - rink not open as of Dec 30. No address or fee on the page.
- **Boerner Botanical Gardens**: off-season hours Mon-Fri 9-3, closed Saturdays and Sundays through April 30; off-season admission not stated. Whitnall Park ski/snowshoe rentals are weekend-only "when trails are open".
- **Oconomowoc Arts Center**: closed for winter break Dec 30-Jan 3; Dinosaur Dimensions moved to a "NEW TIME" (6 PM Jan 8). Ticket prices unreadable (ticket site JS-only).
- Snow-dependent entries (Brown Deer Park, Kletzsch Park, Lapham Peak lighted trails, Retzer snowshoes, Crystal Ridge glow tubing) carry no current conditions on their pages.

Changed fee policy
- **Retzer Nature Center**: "Beginning January 1, 2027, all Retzer users must purchase an annual membership or daily permit" (Waukesha County). Prices were not on any page I could read. Jan 23, 2027 is an official free-entry day (JanBoree Winter Wildlife Scavenger Hunt, free snowshoe use if snow allows) - that matches the packet date. Snowshoe rental $7 (4 hr) / $11 (day).

Cancellations
- **Franklin Public Library**: the Jan 8, 2027 "Meditation - Keys to Cultivating a Meditation Practice" program is marked CANCELLED on the library's events page. Other January programs stand.

Alcohol inside "NA" or wellness listings
- **Brews and Snowshoes (Wehr)**: a beer-sampling event (Beer Barons of Milwaukee) with an unnamed non-alcoholic option; 21+ to drink. Fit for a Dry January guide is an editorial call.
- **Slingshot Bar**: seven NA drinks confirmed from the linked menu (three $9 Ritual spirit-alternative cocktails, three $7.50 frozen NA blends, $5 Sprecher sodas). No ABV statement anywhere; `offering_contains_alcohol` left false because nothing on the menu states an ABV. Menu is dated Nov 2025 and the footer says 2025, though the site advertises a NYE 2027 party.
- **Luxe Golf Bays**: Nov 2026 menu has an "NA MOCKTAILS" section (3 drinks, names/prices illegible in render) and also a "THC BEVERAGES" section. Full bar on every floor.
- **Waukesha Civic Theatre** (both shows) sells beer and wine at its bar alongside water and soda; **Pickleball Kingdom** sells alcoholic beverages; **Just Kiln' Time** invites BYO wine at classes.

Address / name notes
- **JCC**: publishes "6255 N. Santa Monica Blvd., Milwaukee, WI 53217"; packet says Whitefish Bay (non-material).
- **Cedarburg PAC**: W68 N611 Evergreen Blvd appears only as the administration/mailing address, as the packet suspected; the organizer page never names the performance venue or a curtain time for The Boulevards (Jan 9, 2027, $60).
- **Ozaukee Ice Center**: no street address, city or phone anywhere on the readable site; packet address was null and remains unverified.
- **Circle B**: Saturday bowling hours published as "11:00pm - 2:30am" (almost certainly 11:00am).
- **Art Perspective Gallery**: Mood Board workshop titled 270110 but its URL slug says Jan 9.
- **Germantown village parks** (Kinderberg sledding, Spassland skating): nothing on the Recreation Guide page or the Facilities listing; NOT_CONFIRMED.

Recency risk with no proof of current operation
- **Hawaii Fluid Art - Glendale**: page copyright 2024, booking widget unreadable; hours and prices posted but nothing dated 2026. Worth a call or an Instagram check.
- **Peace Yoga Studio**: no dated content; schedule unreadable.

Events confirmed with 2027 dates on the organizer's own page: Guys on Ice (Jan 23, 2 & 7 PM, $27-$57), Fun Home (Jan 8-17), Blind Dating at Happy Hour (Jan 29-Feb 14), Lobby Hero (Jan 8-16, $16), God of Carnage (Jan 15-31), Lapham Peak Candlelight Hike (Jan 30, 5-8:30 PM, free with park sticker), Eble Park Glow Skating (Jan 1, 4:30-6 and 6:30-8 PM, $12), Guided Forest Bathing (Jan 10, 1-2:30 PM, $35/$25, 18+), JCC Open House (Jan 3, 8 AM-noon, free), Corners of Brookfield Winter Yoga (Fridays 9 AM through Mar 26, free), Brown Deer Library Silent Book Club (Jan 12, 5:30 PM), Cedarburg Library Winter Reading Program (Jan 2-Feb 28), Kenosha HarborMarket indoor season (opens Jan 9). Availability/sold-out status could not be read for any ticketed event because every ticketing platform was JS-only or blocked.
