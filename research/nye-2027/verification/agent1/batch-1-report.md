# Agent 1 (Official Source Verification) - Batch 1 Report

Verified: Tuesday 2026-12-29, roughly 22:05-22:45 CT. 50 items. Output: `verification/agent1/batch-1.json`.

## Results

| Result | Count |
|---|---|
| CONFIRMED | 25 |
| PARTIAL | 21 |
| NOT_CONFIRMED | 4 |
| CONTRADICTED / NOT_HAPPENING / OUT_OF_SCOPE | 0 |

"CONFIRMED" means a primary (venue/organizer/official) page states the 2026-27 holiday date (printed year, dated URL slug, "2027" title, or weekday match on an official page) plus the core facts. "PARTIAL" means core facts came only from the organizer's ticketing listing or an aggregator, or the official page lacks the year, price or times. "NOT_CONFIRMED" means no primary evidence of a 2026-27 event was found.

## Method

1. Read only `packets/batch-1.json`. For every item, fetched every starting URL with WebFetch and then navigated the official site (events page, happenings page, menu PDF, visit/hours page, reservation page) to confirm or correct.
2. Recorded only what a page states. Did not infer "free", "family-friendly", end times, or holiday hours from silence. Year evidence is quoted or described per item in `year_confirmation`.
3. Ticketing pages (Eventbrite, Humanitix, Tock, OpenTable, LineLeap, spkeasy, Fever) were used as a secondary check only; where the organizer itself is the Eventbrite host and no website exists, the listing is recorded as the organizer's own page and the item is marked PARTIAL.
4. Three menu PDFs (Lupi & Iris, il ponte, Le Reve) were downloaded by WebFetch as binary; `pdftotext`/`pdftoppm` are not installed, so I installed `pypdf` in a scratch venv and extracted text locally (run with `python -I`, paths passed as arguments). All three were readable.
5. Did not purchase, register, reserve, or enter personal data anywhere.

## Tool limitations encountered

- **WebSearch budget exhausted** after 3 searches (session-wide limit shared with other agents). Items that needed discovery of an unknown official domain (The VIG, Gatsby NYE, Upper Bar, City Lights, Heal Our City gala, Heat Haven) had to be resolved by guessing domains; two of those guesses worked (upperbarmke.com, heathaven.co/events), the rest did not.
- **HTTP 403** (bot-blocked): exploretock.com (Pfister, Bryant's, Lupi & Iris, Saint Kate omakase, il ponte), mso.org, tickets.lineleap.com, oakbarrelmke.com, journeymanhotel.com, hyatt.com, bowlero.com RFP.
- **Timeouts (60 s, twice each)**: all three OpenTable URLs (Birch, EsterEv, Saint Kate Studio).
- **DNS not found / dead domains**: thevigmilwaukee.com, thevigmke.com, manatap.com, winedownelmgrove.com, brassmonkeypub.com, 5pointsartgallery.com, seafoodshackmke.com, theoutsidermke.com; pauliespub.com is a parked GoDaddy domain (venue now uses pauliespubandeatery.com); highdivemke.com 301-redirects to an unrelated Norwegian site (domain apparently lapsed).
- **JS-rendered / empty pages**: visitmilwaukee.org event pages (title only), bradleysymphonycenter.org (empty), summerof85.com (empty), mosirishpub.com calendar (no events rendered), reservebarsandrec.com booking pages (navigation only), Square checkout (title only).
- No pdftotext/poppler on this machine; worked around with pypdf.

## Items not confirmed and why

- **Gatsby NYE at the Bradley Symphony Center** - Visit Milwaukee page renders no body; MSO site 403; Bradley site empty. The only "Gatsby" NYE event found is Gatsby MKE at The Trade Hotel dated **Dec 31, 2024** ("This event has passed"); the Bradley's known NYE event, "The NYE Xperience", is dated **Dec 31, 2025** on Jammin 98.3's page. Nothing ties a Gatsby event to the Bradley for 2026. Recommend dropping unless another agent finds a 2026 primary source.
- **New Year's Eve at The VIG** - no official site resolves, no NYE evidence anywhere; Visit Milwaukee profile has no event content.
- **Birch six-course tasting menu** - official site has no NYE content; OpenTable unreachable.
- **EsterEv holiday five-course prix fixe (Dec 30-Jan 2)** - official site has no holiday content; OpenTable unreachable.

## Items marked PARTIAL - main gaps

- Eventbrite/aggregator-only (no venue site): Harlem Nights (Summer of '85), Four Points gala, Seafood Shack, Mana Tap, Wine Down, Brass Monkey (Humanitix), American Legion Post 449 (allevents only; post449.com shows address but no gala), High Dive (allevents only; venue domain dead), 5 Points, Oak Barrel (venue 403), The Outsider (hotel 403), City Lights/Vue (spkeasy only; no year printed), Nasstive crawl, Mo's karaoke (no date printed; "multiple dates").
- Official page but missing year or price: Bryant's (undated draft `/nye` page with several conflicting past versions), Upper Bar (weekday only, no cover), aya (NYE menu on site but no year/price), il ponte and Le Reve (menu/price confirmed, no date or seating times), Saint Kate Studio (date confirmed, no price), Paulie's (official flyers are images).

## Things that looked like last year's or stale copy

- **Gatsby / NYE Xperience** (see above) - 2024/2025 pages.
- **Annual New Year's Gala 2026** (Four Points) - description says "ring in **2026**" while title/date point to Dec 31, 2026; likely copy carried over. Also ends 11:30 PM.
- **Dave & Buster's national NYE site** - headline "Ring in 2027" but FAQ still says "Ring in 2026"; Fever Wauwatosa page is cleanly dated Dec 31, 2026.
- **Bryant's `/nye`** - hidden draft page with multiple years' versions; only year on it is 2/14/19.
- **Mad Planet** - event URL slug is `/events/2015/12/31/...` but page text is current (Dec 31, 2026 - Jan 1, 2027; closed Jan 1, 2027).
- **PubCrawls.com** - page contains leftover "Madison" template text; date itself is clearly Dec 31, 2026.

## Notable corrections / flags for the guide

- **Pfister Blu**: official page says **sold out**.
- **Iron Horse Leather & Lace**: hotel's Eventbrite shows **sold out** (GA free, VIP $80).
- **City Lights / Vue**: General Admission **sold out**; other tiers unpriced.
- **Mana Tap**: listed end time 11:30 PM conflicts with promised midnight champagne toast.
- **Oak Barrel**: preview price $59.99 expired Dec 14; regular $74.99. Header/detail times conflict (9:30-11:30 PM vs 10 PM-12:30 AM).
- **Harlem Nights**: header 4 PM-2 AM vs details 9 PM-2 AM; free entry is stated.
- **Nasstive crawl**: listing says "6+ venues", not "10+".
- **Lupi & Iris**: header 5:30-11:59 PM vs body 5:00-9:45 PM; dinner from $155 + tax & service; closed Jan 1-3, 2027.
- **Le Reve**: $95 (3 courses) / $110 (4 courses) / $35 pairings per official PDF - item title "prix fixe" has no single price.
- **The Commodore** is $150 vs $130 at the other Bartolotta restaurants; all Bartolotta restaurants closed New Year's Day.
- **Potawatomi**: Heaven & Hell is explicitly "Price: FREE", Dec 31 9 p.m. at Rock & Brews; casino NYE hub is dated Dec 30, 2026-Jan 2, 2027.
- **Bowlero Wauwatosa**: no package prices published; Ball Drop bookings close 6 PM Dec 31; non-cancelable.
- **Epic Events by Holly**: venue street address (375 S Moorland Rd, Brookfield 53005) comes from Visit Brookfield, not the organizer page; hotel room-block cutoff (12/01/2026) has passed.
