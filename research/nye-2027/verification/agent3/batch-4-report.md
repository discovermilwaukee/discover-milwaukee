# Agent 3 (social / recency / contradiction) — batch-4 report

Verified: 2026-12-29, approx. 22:00–23:40 CST. Output: `verification/agent3/batch-4.json` (47 items).

## Counts

- result: CONFIRMED 29 · PARTIAL 15 · NOT_CONFIRMED 2 · CONTRADICTED 1 · NOT_HAPPENING 0 · OUT_OF_SCOPE 0
- status: happening_as_described 36 · unverifiable 5 · changed 3 · wrong_year_risk 2 · sold_out 1

## Method

1. Read `packets/batch-4.json` only (no other research files). Opened every starting URL with WebFetch and asked for exact wording, dates and the year printed on the page.
2. For each item, tried to reach the operator's own page first (hours/specials/events), then the organizer's ticketing page (Eventbrite, arts-people), then social (Facebook Events / Instagram), then December 2026 local press (Milwaukee Downtown RSS, Urban Milwaukee press-release archive pages 1–5 covering Dec 22–29, OnMilwaukee RSS, Milwaukee Magazine search, WisDOT newsroom, MCTS news, MPD/MCSO news pages, NWS products).
3. Treated syndicated copies (allevents.in ↔ Eventbrite; waukeshaevents.com ↔ Facebook events; Urban Milwaukee ↔ city releases) as one originating source.
4. Did not purchase, register, RSVP or log in anywhere.

## Platforms / tools that blocked me

- **WebSearch**: the session-wide budget (200 calls) was exhausted after my first search; only one query (East Troy) returned results. Everything else is direct-URL WebFetch. Items that needed open-ended discovery (rideshare pickup zones, Sheriff/MPD NYE advisories, Polar Plunge coverage) are therefore under-researched.
- **Facebook**: every page/event URL returned a bare "Facebook" shell (House of Guinness, Waxed Vinyl, Maddy's, LuLu). Facebook event IDs are recorded as `social_url` where known.
- **Instagram**: profile pages returned image alt-text only, no captions (LuLu, Comet Cafe).
- **403 / unreachable**: OnMilwaukee article pages, Milwaukee Record, Shepherd Express search, Hyatt Regency, Kimpton Journeyman, TLW saferide-locator, Oak Barrel website, Harlem Globetrotters site, Fox6 tag page. **DNS failures**: hiltonmilwaukee.com, mctavernleague.com, waxedvinyl.com, maddysbar.com. **404**: thecountrychristmas.com subpages, Zoo tickets/family-free-days subpages, WisDOT DMV holiday page, The Hop /alerts and /news, MCTS /holiday-schedule and /rider-alerts.
- **Dynamic pages**: milwaukeedowntown.com NYE guide (read via RSS feed instead), deerdistrict.com/events, Milwaukee County pool open-status.
- USNO sunrise/sunset API returned HTTP 500; used timeanddate.com.

## Wrong-year traps found

- **Riveredge / OWBC excursion**: event description still says participants start their "2026 bird lists" while the listing says 2027 — stale copy carried over.
- **East Troy Ball Drop**: an older Travel Wisconsin listing for the same event is marked "This event has ended" and surfaces in search; the live listing is correctly dated Dec 31, 2026 – Jan 1, 2027 ("Ring in 2027").
- **Lowlands holiday-hours page**: Café Hollander/Centraal rows are labelled "January 1 | New Year's Eve" (typo for New Year's Day). Benelux row is correct.
- **Undated holiday banners** (no year printed): LuLu ("Open for New Year's Day Brunch 10–3"), Comet Cafe ("Open NYE and NYD 9am–9pm"), Cafe at the Plaza, OPH Brookfield, Breakfast Place, Wilson Ice Arena, Slice of Ice, Crystal Ridge. Weekday names (Thu Dec 31 / Fri Jan 1) match 2026-27 where given; LuLu and Comet are flagged `wrong_year_risk` because nothing on-page ties them to 2027.
- **Milwaukee Magazine** search also returns a Dec 22, 2025 guide titled "Milwaukee New Year's Eve 2026" — that is last year's guide; the current one is "Close Out 2026 at These New Year's Eve Events" (Dec 28, 2026).
- **Bucks Jan 1 tip time**: ESPN shows 8:00 PM (Eastern); Fiserv Forum shows 7:00 PM (Central). Use 7 PM.

## Material contradictions (publish-blocking unless resolved)

1. **Waukesha Elks "New Year's Eve Masquerade Ball"** — waukeshaevents.com lists a public $25 ball at 5 PM, but the lodge's own site and events calendar show only a Dec 31 "Thursday Night Social and Fundraiser Dinner, 4–9 pm — Members & Guests," no Masquerade Ball, and no reservation phone. CONTRADICTED; confirm by phone or drop.
2. **Pfister "New Year's Eve in Blu"** (anchor of the hotel-packages item) — the Pfister page says **"This event is sold out."** ($350/$450/$500 packages). Milwaukee Downtown's Dec 16 guide still lists it. No true NYE-night overnight package found at Pfister or Saint Kate (only post-NYE "A Leisurely New Year," "Winter Luxury from $159 in January," Saint Kate stays "from $179 through December 31").
3. **Riveredge OWBC New Year's Day Excursion & Luncheon** — it is a club outing for "members of OWBC organizations," meets at **Coal Dock Park, Port Washington** (not Riveredge), and required **RSVP by Dec 28** (already passed). Riveredge's visitor center is closed Jan 1–3 (trails open). Do not present as a walk-up Riveredge event.
4. **Marianne (Kenosha) Masquerade Party** — allevents structured data shows Couples Deluxe ($110) SoldOut and Enchanted Admission ($70) both InStock and SoldOut; Eventbrite shows "Sales end soon" and organizer "The Marianne" (allevents says Elan Events). Tier availability must be re-checked before quoting prices.
5. **Milwaukee Downtown guide** — lists Blu without the sold-out status (see #2).

## Other notable findings

- **MCTS NYE free rides** are confirmed (Dec 10, 2026 release): free from 8 p.m. Thu Dec 31 through end of service, extended to 4 a.m. Jan 1 on CONNECT 1, 14, 18 (partial), 21 (partial), 24, 30, Purple/Blue/Green. The 2026 release brands it **Molson Coors "SIP Smart, Ride Smart"**, not "Miller Lite Free Rides" — rename in the guide.
- **MCTS Jan 1**: "holiday schedule" is stated but the service level (e.g., Sunday) is not defined anywhere reachable.
- **The Hop**: no NYE/NYD holiday hours published as of Dec 29; regular Mon–Fri 5 a.m.–midnight applies by default. Don't claim extended streetcar hours.
- **DPW** (Dec 23 release): no overnight parking enforcement Dec 31→Jan 1 and Jan 1→Jan 2; no meter enforcement Jan 1; resumes night of Jan 3→4; no garbage pickup Jan 1. Dec 28 city notice: online/phone parking-citation payments temporarily unavailable.
- **DMV**: Wis. Stat. 230.35(4)(a) lists **Dec 24, Dec 31 and Jan 1** as state holidays, so DMV service centers are closed **Thu Dec 31 as well as Fri Jan 1** (inferred from statute; DMV notice page not found). USPS and Federal Reserve: Jan 1 only.
- **MPL**: closed Dec 31, Jan 1 **and Sat Jan 2**.
- **Zoo**: closed Jan 1; Family Free Day Sat Jan 2 (admission free; parking $15+fees and attractions still charged); Wild Lights ends Dec 31 with "Zoo Year's Eve"; bonus Frosty Free Week Dec 26–30 free daytime admission.
- **Domes**: open Dec 31 and Jan 1, 9–4 (holiday hours), late night to 8 pm Jan 2. **Slice of Ice**: 10 a.m.–11 p.m. Dec 26–Jan 2. **Wilson**: Dec 31 & Jan 1 public skate Noon–3 and 3:30–6:30.
- **Weather** (NWS 10:21 pm Dec 29): Dec 31 mostly sunny high ~45; NYE night low ~33; Jan 1 mostly cloudy high ~44; dry throughout; HWO: no hazardous weather days 2–7; nearshore Small Craft Advisory conditions possible late Sat. Sunrise/sunset Jan 1: 7:23 am / 4:27 pm.
- **No Sheriff/MPD NYE advisory** exists as of Dec 29 (MCSO, MPD, mkepdpio.org latest Dec 21, Urban Milwaukee Dec 23–29). **No rideshare pickup-zone source** found.
- **Bradford Beach Polar Bear Plunge** is NOT an item in batch-4, but the Milwaukee Downtown guide (Dec 16) lists "Polar Plunge Milwaukee, Bradford Beach, Jan 1, 12 PM" with no organizer named; I did not research it further because it was outside my packet.
