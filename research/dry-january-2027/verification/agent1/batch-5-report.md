# Agent 1 (Official Source Verification) - Batch 5 Report

Verified Wednesday, Dec. 30, 2026, approx. 08:30-08:52 America/Chicago. Packet: `packets/batch-5.json` (45 rows: date-night activities, events, wellness places, free/budget listings). Output: `verification/agent1/batch-5.json` (45 objects, packet order, validated JSON).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 32 |
| PARTIAL | 12 |
| NOT_CONFIRMED | 0 |
| CONTRADICTED | 1 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

## Method

1. Fetched every starting URL with WebFetch (all 45 rows), then navigated the organization's own pages: hours/visit pages, rates pages, event detail pages, box-office/ticket-information pages, facility directories, program calendars.
2. Followed redirects by hand (cedarburgpac.com/events -> /cpac-events/performances-and-artists/; barsandrec.com -> barsandrecmke.com; wauk.co short links -> myvscloud WebTrac).
3. Three PDFs were saved by WebFetch and text-extracted locally with pypdf in a scratch venv (`python3 -I`): Luxe Golf Bays Nov-2026 menu (image-only, no text), Slingshot Bar 2025.11.13 table menu (readable; N/A sections recorded verbatim), Germantown 2026-2027 Fall/Winter Rec Guide (parks directory read).
4. Events (kind=event, 10 rows): accepted a date only when the organizer's own page printed 2027 or a weekday matching 2027. All ten passed: Schauer (01/23/27 printed), Oconomowoc Arts Center (Sat Jan 9, 2027 printed), Blind Dating (Fri 1/29/27), Fun Home (Fri 1/8/27), Cedarburg PAC Boulevards (Saturday, January 9, 2027, 7:30 pm), Eble glow skating (Jan 1, 2027 on county calendar), Guided Forest Bathing (Sunday, January 10, 2027), Retzer JanBoree (January 23, 2027, free entry), JCC Open House (Jan 03, 2027 / Sunday), Brown Deer Library Silent Book Club (Tue Jan 12, 2027).
5. No WebSearch was used (0 of 3). No ordering, booking, registration or login.
6. Prices and pricing basis recorded as published ("free" used only where the page says free). ABV: none of the N/A drinks found carry an ABV statement; `abv_statement` is null throughout and no 0.0% was inferred.

## Tool limitations / blocked hosts

- 403 Forbidden: `wimilwaukeectyweb.myvscloud.com` and `wiwaukeshacountyweb.myvscloud.com` (Milwaukee and Waukesha County WebTrac registration: Wehr, Retzer, Eble glow-skate tickets), `cedarburgperformingartscenterinc.thundertix.com`, `germantownlibrarywi.events.mylibrary.digital`.
- JS-only shells with no readable content: `purchase.theoac.net/Events`, `sunsetplayhouse.my.salesforce-sites.com`, `hfa-glendale.tripworks.com`, `mulletticecenter.finnlyconnect.com`, `pickleballkingdom.podplay.app`, `ozaukeeicecenter.schedulewerks.com`, Just Kiln' Time calendar widget, Peace Yoga Google-Calendar embed, Lapham Peak snowmaking conditions widget.
- 404 on guessed/linked pages: adventurerock.com `/make-a-reservation/` (a starting URL), `/brookfield/`, `/pricing/`, `/day-passes/`, `/hours/`, `/locations/`; circlebrecreation.com `/bowling-specials`; golfwanaki.com `/contact/`; ozaukeeicecenter.org `/contact`, `/about`, `/directions`; jccmilwaukee.org `/hours/` with trailing slash (worked without); waukeshacounty.gov `/retzer/membership/`.
- Image-only content: Luxe Golf Bays rates/hours table and full menu PDF; Ozaukee Ice Center holiday schedule image.
- WebFetch does not follow pagination on `germantownwi.gov/Facilities` (pages 2-4 returned page 1).
- `yourpassnow.com/ParkPass/wi` now redirects users to shop.wi.gov; prices were taken from DNR's admission and trail-pass pages instead.

## Notable findings for the editor

- **Not a January event (CONTRADICTED):** Cedarburg Winter Festival 2027 ("A Cedarburg Tradition with a British Twist") is Sat-Sun **Feb 20-21, 2027** per cedarburgfestivals.org/winter, all events marked tentative, with three bar locations. Drop from a January guide.
- **Alcohol-centric event:** Wehr's Brews and Snowshoes (Fri Jan 22, 2027) is a homebrew sampling (alcoholic and non-alcoholic brews, 21+ to drink). The NA brews are unnamed. Editorial call whether it belongs in Dry January.
- **Slingshot Bar N/A menu** is the only row with named NA drinks: "N/A COCKTAILS & SODAS" (three Ritual spirit-alternative cocktails $9, Sprecher sodas $5) and "FROZEN N/A COCKTAILS" ($7.50). The menu PDF is dated November 2025 and the site footer still says 2025. No ABV statements.
- **Address caveats:** Cedarburg PAC publishes only its office/mailing address (W68 N611 Evergreen Blvd.); the performance-hall address is not on any page read. Ozaukee Ice Center publishes no street address anywhere I could read (packet address is also null). JCC prints "Milwaukee, WI 53217" (packet says Whitefish Bay). Fox Point rink address comes from the village facility directory (Longacre Pavilion, 7343 N. Longacre Road), not the rink page. Brown Deer Park / Kletzsch Park pages do not print city or zip.
- **Closures / status:** Fox Point rink is currently "Closed" awaiting safe ice. Cedarburg Art Museum lists a Jan 6-17 closure (year not printed; page written Aug 2026) and its Jan 1-3 holiday exhibit is ticketed. Boerner Botanical Gardens is weekday-only (Mon-Fri 9-3) in the off-season and does not state winter admission. Franklin Library's Jan 8 meditation program is CANCELLED.
- **New fee:** Retzer Nature Center requires a vehicle annual membership or daily permit from Jan 1, 2027 (prices not on the pages read); entry is explicitly free on Jan 23, 2027 for JanBoree.
- **Stale sites:** Brookfield Farmers' Market (footer 2018, "2nd Annual" text) but its calendar does show Sat Jan 2 and Jan 23, 2027 at Brookfield Square; skipped January Saturday is inconsistent (1/16 vs an entry dated Tue 1/12). Hawaii Fluid Art footer says 2024. Adventure Rock's winter-break hours carry wrong weekday names.
- **Dates encoded, not printed:** Art Perspective Gallery's January classes carry YYMMDD title prefixes/SKUs (270110, 270111, 270117, 270124, 270130) but no printed date or start time; confirm by phone before listing.
- **Hours gaps:** Luxe Golf Bays (image table), Wanaki simulators, Mullett and Ozaukee public skate sessions, Peace Yoga class times, Adventure Rock regular hours could not be read.
