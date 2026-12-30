# Agent 3 — Batch 2 verification report (social / recency / contradiction)

Verified: Tuesday 2026-12-29, approx. 21:30–22:50 CT. 50 items. Output: `batch-2.json` (same folder).

## Results

| result | count | items |
|---|---|---|
| CONFIRMED | 25 | Cassis, Joey Gerard's, Mr. B's Brookfield, Mr. B's Mequon, Tofte's Table, Relish, Mason Street Grill, Chef Pam's, Holiday Face-Off, Admirals, Doss, Globetrotters, Wave, Greg Warren, When Harry Met Sally, Severin night one, X-Ray Glow Party, Transport: Dreamscape, Uranium Club, Primitive Broadcast Service, Offtide, Candy Cigarette, La Gozadera, Mad Planet Boogie Bash, Noche Latina |
| PARTIAL | 12 | Il Cervo, Movida, Braise, Diplomat, Shakers, Pasta Tree, Spafford, Seven Lions, RivalRave, Carmen Morales, Milwaukee Rep, Back Alley Warehouse |
| CONTRADICTED | 2 | Five O'Clock Steakhouse (hours vs. music), ComedySportz (10:30 PM shows "Sold out") |
| NOT_CONFIRMED | 11 | Sanford, Saffron, Amilinda (wrong-year risk), MOXIE, Avli, Bridgewater, Edison, Onesto, Smoke Shack, Nadi Plates, Miramar |

Status: happening_as_described 37, unverifiable 10, wrong_year_risk 1, changed 1, sold_out 1. No item was found cancelled.

## Method

1. Read the batch file only. Fetched every starting URL with WebFetch and recorded exactly what each page states (date, year, time, price, inclusions, availability).
2. For each item attempted the venue's Instagram / Facebook / Facebook Events and the venue's own events/news pages, then the 2026 roundups: Visit Milwaukee "New Year's Eve in Milwaukee" (published 2026-12-17), Milwaukee Magazine "Close Out 2026" (2026-12-28), WPR event listings for 2026-12-31, plus Urban Milwaukee and Milwaukee Magazine articles surfaced by search.
3. Treated weekday agreement (Dec 31, 2026 = Thursday) as supporting but not sufficient evidence of year; recorded when a year came only from a URL slug, image filename, or footer.
4. For Squarespace sites whose events pages render client-side (Braise), read the site's `?format=json-pretty` calendar feed; this surfaced the Braise NYE record that the HTML page did not show.
5. Read the Cassis NYE menu PDF locally (Read tool) after WebFetch could not parse it.

## Tool limits that affected coverage

- WebSearch: the session-wide budget was exhausted after my 6th query (shared across agents). Everything after the restaurant roundups was verified by direct WebFetch only. Items with no reachable official page (MOXIE, Avli, Saffron, Sanford menu, Nadi, Smoke Shack turkey dinner, Edison, Onesto, Bridgewater) could not be rescued via search.
- Instagram: profile pages return thumbnails with auto alt text only (no captions). I could see post dates (e.g., Saffron Dec 29, Diplomat Dec 23, Nadi Dec 23, Braise Dec 27 "poster" image) but not what they say. Several profiles (Il Cervo, Sanford, Avli, MOXIE) returned only base64 images.
- Facebook: pages and /events return only the page title. Nothing readable.
- Tock (Diplomat, Nadi Plates) 403; Toast reservation pages 403; Ticketmaster 401 (Holiday Face-Off, Admirals, Globetrotters, Wave); AXS 403 (Spafford); etix pages empty (Rave); Resy did not render (Tofte's); OpenTable restaurant pages timed out repeatedly (Il Cervo, Saffron, Amilinda, Smoke Shack, Five O'Clock).
- Sites down/unreachable: themiramartheatre.com (HTTP 503, four attempts), edisonmke.com (TLS handshake failure; curl 000), moxiefoodanddrink.com and moxiewfb.com (DNS not found), hospitalitydemocracy.com (DNS not found), avlimke.com (returns only a tracking pixel).
- Milwaukee Rep performance-instances page and calendar returned no schedule / 404, so the existence of a Dec 31 curtain could not be confirmed.

## Wrong-year traps found

1. **Milwaukee Magazine "Milwaukee New Year's Eve 2026: Where to Eat and What to Do"** (`milwaukeemag.com/milwaukee-new-years-eve-2026/`) is dated **Dec 22, 2025** and covers **Dec 31, 2025**. The "2026" in the slug refers to the year being rung in. Its prices (Mason Street Grill $84, Movida $55, Amilinda Portugal menu, Shakers 8:30 switch to prix fixe) are last year's. The genuine 2026 roundups are Visit Milwaukee (Dec 17, 2026) and Milwaukee Magazine "Close Out 2026" (Dec 28, 2026).
2. **Amilinda "Portugal-inspired a la carte menu"**: all substantive descriptions come from Urban Milwaukee (Dec 26, 2025) and the Dec 2025 Milwaukee Magazine piece. The embed on amilinda.com is undated and matches that 2025 post. No 2026-dated source found. Flagged `wrong_year_risk`.
3. **Hospitality Democracy venues (Bridgewater, Edison, Onesto, Smoke Shack)**: the only source describing NYE "specials" (and the Edison $55/$90 pricing) is Urban Milwaukee's **Dec 28, 2023** guide. Their 2026 sites list January 2027 events but nothing for Dec 31; Smoke Shack's own 2026 holiday promo page has no $25 turkey dinner.
4. **Avli "buffet"**: 2023 coverage described a four-course prix fixe, not a buffet; nothing for 2026 reachable.
5. **Il Cervo**: third-party prices ($90 family-style in a 2025-26 guide; $195 in 2023) must not be reused; the 2026 page lists no price.
6. Braise's calendar feed has a duplicate "New Years Eve 4 Course Prix Fixe" record dated Dec 29, 2026 (same title/image as the Dec 31 record) — looks like a data-entry duplicate, not a second night.
7. Milwaukee Film's second starting URL for "When Harry Met Sally" is actually *Phantom Thread* (4:00 PM same screen).

## Material contradictions

1. **ComedySportz 10:30 PM match** — Item says 8 PM sold out / 10:30 PM available. The 10:30 PM Tempo event page (`tempotickets.com/event/idjnVD`) displays a **"Sold out"** label above "$50.00 + 2.25 service fee" (confirmed on two fetches); the 8 PM Early Bird page says "Tickets for this event are sold out." Only the Tempo *listing* page shows 10:30 without the label. Treat 10:30 as sold out pending a phone check (414-272-8888).
2. **Five O'Clock Steakhouse hours** — Venue holiday block says "NEW YEARS EVE 3:00PM – 8:00PM" (no year), but the venue's own live-events calendar has the J Ryan Trio on Dec 31 at 8:30–10:30 PM and Visit Milwaukee (2026) repeats "J Ryan Trio at 8:30 p.m." The 3–8 PM hours cannot be published as "confirmed."
3. **Miramar NYE (Artifakts et al.)** — Eventbrite ticket link returns 404 and the venue site is 503. No reachable source confirms the show.
4. **Sanford "five-course prix fixe"** — Only confirmed fact is "We are open on New Year's Eve; reservations open Nov 29." No course count or price anywhere official.
5. **Saffron three-course, MOXIE four-course, Avli buffet, Nadi Plates dinner, Smoke Shack $25 turkey dinner, Bridgewater/Edison/Onesto specials** — no 2026 official statement found; see wrong-year notes above.

## Non-material discrepancies worth a line in the guide

- Pasta Tree: venue says 4–9 PM; Visit Milwaukee says 5–9 PM (use venue).
- Mr. B's Brookfield: venue 4–10 PM; Visit Milwaukee 4–9 PM (use venue).
- La Gozadera: Eventbrite ends 2:30 AM, WPR 2:00 AM; price "$15 presale / $20 door" (WPR lists $20).
- Holiday Face-Off Dec 30: championship (Arizona State vs Northern Michigan) is the **4:00 PM** game; third-place (Wisconsin vs UMass) is **7:30 PM**, because Wisconsin is contractually in the second slot.
- Movida: NYE price not published for 2026 (regular unlimited tapas $49; the $55 figure is 2025).
- Mason Street Grill: 2026 prix fixe price not published ($84 is 2025).
- Mad Planet: closed New Year's Day (Jan 1, 2027); Boogie Bash is Jan 2.

## Source-diversity summary

3 independent sources: Globetrotters, X-Ray Glow Party, La Gozadera. 2: Cassis, three Bartolotta venues, Pasta Tree, Five O'Clock, Mason Street Grill, Holiday Face-Off, Greg Warren, ComedySportz, Noche Latina. 1: most venue-only music/comedy listings (VenuePilot + venue site counted as one originator). 0: the eleven NOT_CONFIRMED items.
