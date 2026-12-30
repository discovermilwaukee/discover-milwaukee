# Agent 1 (Official Source Verification) — Batch 3 report

Verified: 2026-12-29 (Central). Items: 50. Output: `verification/agent1/batch-3.json`.

## Method
- Read only `packets/batch-3.json`. For each item, fetched the starting URLs and then navigated the venue/organizer/municipality/DNR site itself (events pages, hours pages, event detail pages, RSS/structured data where the HTML was client-rendered).
- Recorded only what a page states; year evidence is quoted per item (printed date, URL slug, structured-data `startDate`, weekday match). Fields a page did not state were left null.
- Results: CONFIRMED 32, PARTIAL 10, NOT_CONFIRMED 8, CONTRADICTED 0, NOT_HAPPENING 0, OUT_OF_SCOPE 0.

## Tool limitations encountered
- WebSearch: the session-wide budget was exhausted after ~8 searches (shared across agents). All later work was WebFetch only; several "no official site found" items could not be re-searched.
- WebFetch cannot execute JavaScript. Pages that render listings client-side returned only titles/nav: theargolive.com/events, gomarquette.com schedule (all variants), nba.com/bucks/schedule, deerdistrict.com/events, bondsports.co (The Yard registration), ecom.roller.app (Betty Brinn checkout), book.peek.com (HighWater registration), LibCal month/day views (RSS feed worked instead).
- Admirals printable PDF schedule downloaded but contains no extractable text (outlined glyphs); no PDF tools (pdftotext/pypdf) installed.

## Blocked / unreachable sites
- HTTP 401: all ticketmaster.com event pages (Bucks x2, Admirals, Marquette). HTTP 901: am.ticketmaster.com Deer District Showcase.
- HTTP 403: kidboogiedown.com (root and event page), threelionspub.com (root and /events), toast.app reservation pages, exploretock.com (Lakefront Swedish New Year), tickets.milwaukeezoo.org webstore.
- Connection refused: uwmpantherarena.com (www and bare), wisconsincenter.org arena page. ECONNRESET: 5kevents.raceentry.com root. DNS fail: diverdansscuba.com.
- HTTP 404: county.milwaukee.gov/EN/Parks/Explore/Slice-of-Ice (packet URL; correct page is /EN/Parks/Experiences/Slice-of-Ice), thepettit.com/public-skate (correct: /public-skating/), thebavarianbierhaus.com/events (correct: /events-1), northshorelibrary.org/childrensevents and /children, county Bradford Beach page, bigeast.com schedule (500).

## Items not confirmed and why
1. Club Timbuktu New Year's party — no official venue website exists/found; only allevents.in (third-party). ZIP conflict 53212 vs 53224 within that listing.
2. Kid Boogie Down Noon Year's Eve (Bavarian Bierhaus) — organizer site 403; Bierhaus events page lists nothing after Dec 19. Note BBCM's official page has Kid Boogie Down running its noon ball drop at the museum the same day.
3. Three Lions Pub British countdown — site 403; no readable official page.
4. North Shore Library Noon Year's Eve Eve — library site shows no events; also library address is 711 Grace St Suite 112, Bayside (packet says Glendale).
5. Brown Deer Library Noon Year's Eve Eve — calendar shows no Dec 30 listing (children's listings start Jan 8, 2027).
6. Milwaukee Polar Bear Plunge (Bradford Beach) — no starting URL, no official organizer; search budget exhausted.
7. Kenosha Polar Bear Swim — only allevents.in; Diver Dan's Kenosha has no site located (diverdans.com is a California shop).
8. Racine Dash and Splash — see "last year's" below.

## Partial items (core facts confirmed, gaps remain)
- Marquette WBB vs Seton Hall: official schedule unreadable; ESPN (secondary) gives Sun Jan 3, 2027, 3:00 PM home; Ticketmaster slug matches.
- Deer District NYE fireworks: 7:30 PM, free; no printed year (slug `cheerdistrict2026`); "More information coming soon."
- Wild Lights Zoo Year's Eve: 5:30–9 PM, half-hourly countdowns, $60 4-pack / $30 date night; no printed year; ticket store blocked.
- The Yard Pajama Party: noon balloon drop, no walk-ins; date/time/price not printed; registration system unreadable.
- Cafe Hollander Tosa Noon Year's Eve: Dec 31, 11 AM activities, noon balloon drop, free sparkling cider; year only as "winter 2026" banner; "Jordaan Room" is not mentioned on the official page.
- MPM: "last day to visit is Sunday, January 3" (no year printed); Dec 31/Jan 1 not individually listed; Dec 30–Jan 2 preorders sold out, walk-ups available.
- Discovery World: holiday banner Dec 28–Jan 3 9–4, programs scheduled Jan 1–3, 2027, but a calendar line reads "Sunday, January 3, 2026 CLOSED" (wrong year, conflicting).
- UEC Fairy Door: calendar shows Dec 30, 2026 free drop-in; event page carries "Sold out" / "This date has passed" labels (slug 2026-12-28).
- Run Into the New Year: date/price confirmed; Estabrook Park not named on any race page (course "preliminary, pending permits").
- Cool Fool Kite & Snow Carving: organizer site stale (© 2018); only Travel Wisconsin lists Jan 1, 2027, 11–5, free.

## Looked like last year's / stale
- Racine Dash and Splash 5K (5kevents.raceentry.com): page content is the January 1, 2022 race. No 2027 edition found on Racine Yacht Club site or 5k.run (© 2025).
- Gift of Wings (Cool Fool): site footer © 2018; "Kite Festival" banner links to an unrelated food-menu site.
- Deer District Cheer District page footer © 2025 (content itself is the 2026 season by slug/dates).

## Notable corrections to the packet
- Menomonee Falls: official title is "Noon Year's Eve Party (In-Person)", Thu Dec 31, 2026, 11:00–12:30, countdown at noon (packet: "Family New Year's Eve").
- Delafield Noon Year's Eve is in the Library Lobby (room not in packet).
- Slice of Ice: Dec 26–Jan 2 hours are 10 AM–11 PM (incl. Dec 31 and Jan 1); free with own skates; rentals $11/$9. Packet URL is dead.
- Pettit: Jan 1, 2027 public skate runs 12–10 PM (longer than other days); packet URL `/public-skate` is dead.
- Holiday Lights Festival: Jingle Bus ended Dec 27; downtown page says Nov 19 start, city page Nov 20 (Nov 19 is kickoff).
- Admirals: no home game on NYE (at Grand Rapids Dec 31); Jan 2, 2027 6:00 PM confirmed with hat giveaway (first 4,500) and Pat McCurdy.
- Bucks: Jan 1 7:00 PM CT vs 76ers; Jan 3 4:30 PM CT vs Hornets (fiservforum.com + nba.com team schedule).
- Eventbrite API (organizer-run) gives Daft Disko $16.26–$24.97, ends 1 AM Jan 1; Countdown with Greece $10.59–$15.89, doors 1 PM, 2–4:30 PM, countdown 4 PM; both on sale.
- Lakefront Swedish New Year is SOLD OUT (waitlist by email).
