# Agent 2 (Ticketing & Transaction Verification) - Batch 4 Report

Verified: 2026-12-29, approx. 22:00-22:50 CST. 47 items.

## Method

- Read only `packets/batch-4.json`. Did not read other research, discovery, or verification files.
- Tools: WebFetch for every page (starting URLs, then the buy/reserve/hours pages linked from them). WebSearch was attempted once (7 queries) and was unavailable: the session-wide search budget was already exhausted, so all platform discovery was done by following links from official sites and guessing canonical URLs. No purchases, checkouts, reservations, waitlists, RSVPs, logins, or form submissions were made.
- For each item I recorded only what the public pre-checkout page states; anything inferred (e.g., year from weekday) is flagged in `assumptions_or_gaps`.
- Results: CONFIRMED 21, PARTIAL 23, NOT_CONFIRMED 3, CONTRADICTED 0, NOT_HAPPENING 0, OUT_OF_SCOPE 0.

## Sites / pages that could not be read

| Page | Problem |
|---|---|
| tickets.milwaukeezoo.org (Zoo ticket store) | HTTP 403; admission prices unobtainable |
| littleswitz.com/ski-board/tickets | HTTP 403 (prices taken from shop.littleswitz.com instead) |
| OpenTable experience page for The Studio NYD brunch (experienceId=783992) and the restaurant page | Timed out (60 s) on three attempts |
| sevenrooms.com/reservations/canalstreetcafe | JS-only; rendered title only |
| milwaukeedowntown.com NYE 2026 article | JS-only; 1,178 chars of nav, no article body |
| deerdistrict.com/events | JS 'Loading...' |
| nba.com/bucks/schedule and /tickets | JS-only; used ESPN schedule instead |
| ridemcts.com holiday-schedule pages (3 URL guesses) | 404 |
| thehopmke.com/holidays-on-the-hop | 404 (the /holidays page exists but has no NYE/NYD hours) |
| milwaukeezoo.org/visit/admission/, /visit/hours-admission/, /visit/upcoming-events/family-free-days/ | 404 |
| wisconsindot.gov DMV holiday pages (2 guesses) | 404 |
| 3acresracine.com | DNS failure (guessed domain) |
| Facebook event pages (Waukesha Elks, House of Guinness, Waxed, Maddy's) | Not attempted (not publicly readable) |

## Items without any ticketing / reservation page

- Wilson Ice Arena (walk-up; prices on Parks page)
- Alpine Valley Resort (explicitly window-only, day-of)
- Schlitz Audubon Winter Sound Waves (free with admission, no registration)
- East Troy Ball Drop (free; Travel Wisconsin listing only)
- NYE Encore at Saint Kate (no price/cover stated)
- Cafe Benelux, LuLu, Comet, Cafe at the Plaza, OPH Brookfield, Breakfast Place (hours notices only; LuLu and Breakfast Place encourage reservations without a link)
- Wonderland Pajama Brunch (hours only; NYE Art*Bar cover posted)
- LaCage NYD brunch / pub crawl (lineup only; club cover posted, brunch price not)
- Waukesha Masquerade Ball (phone reservations; $25 pp on listing)
- House of Guinness, One More Spin, Rustbucket at Maddy's (Waukesha Events listings only; no prices)
- Riveredge OWBC trip (email RSVP; deadline Dec 28 has passed)
- Practical items (MCTS, Hop, TLW, AAA, WisDOT, DPW, MPL, USPS/Fed, NWS) verified on operator pages

## Items that looked like last year's listing or had stale copy

- Riveredge OWBC event page body says "launch your 2026 list" while the listing is dated January 1, 2027 (stale copy; calendar entry says 2027).
- Several restaurant pages post holiday hours with no year (Wilson Ice Arena hours table, LuLu banner, Comet banner, Plaza Cafe, OPH Brookfield, Breakfast Place, Lowlands holiday hours, Blue Hour, Pfister Blu). Weekday labels where present (Thu Dec 31 / Fri Jan 1) match 2026-27, and most sit next to 2026 content, so none is clearly a 2025 leftover, but they are marked PARTIAL.
- Slice of Ice page labels "Sunday, January 2nd" (Jan 2, 2027 is a Saturday) - likely copied from a prior season's template but the date range still covers Dec 31 / Jan 1.
- Casino Royale (AllEvents) shows two price sets ($99 text vs $113.39 structured data), likely fee-inclusive vs base.

## Notable transactional findings

- Cheapest ticketed NYE party in batch: Waukesha Elks Masquerade Ball $25 pp with dinner. Most expensive: Casino Royale table of 8 $750 ($99 individual).
- Pfister "New Year's Eve in Blu" is SOLD OUT ($350/$450/$500 tables). The Pfister's only New Year offer with dates is a post-NYE "A Leisurely New Year" stay (Dec 30, 2026 - Jan 3, 2027; parking + $50 daily dining credit; no rate shown).
- Kenosha Masquerade: $110 couples tier sold out; $70 single and $120 couples still available; 21+, masks mandatory.
- Ski hills on Jan 1: Crystal Ridge $54 online (tubing from $34, 2-hour slots), Little Switzerland $59 online, Alpine Valley $82-$96 holiday rate at window only.
- Country Christmas final nights Jan 1-2 are Fri/Sat so the $35 carload rate applies; tickets non-refundable; expire Jan 2, 2027.
- Canal Street Cafe NYD buffet $32 pp, reservations recommended (SevenRooms). Oak Barrel NYD buffet $34.99 on Eventbrite, no refunds.
- MCTS free rides from 8 pm Dec 31, 2026; nine routes extended to 4 am Jan 1, 2027. The Hop is free but has posted no NYE/NYD hours. AAA Tow to Go runs 6 pm Dec 24, 2026 to 6 am Jan 4, 2027 in WI.
- City of Milwaukee: no meter enforcement Jan 1; night parking suspended 2-6 am Jan 1 and Jan 2; MPL closed Dec 31 through Jan 3, 2027.
- Contrary to the item title, the Domes and Slice of Ice are OPEN Dec 31 and Jan 1 (Domes closed only Thanksgiving and Christmas Day); the Zoo and Schlitz Audubon are closed Jan 1.
- Bucks host Philadelphia Jan 1, 2027 at 8 pm (ESPN); Globetrotters play Fiserv Forum Dec 31 at noon and 5 pm (Ticketmaster; prices not shown).
