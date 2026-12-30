# Agent 1 (Official Source Verification) — Batch 4 report

Verified: 2026-12-29, ~21:30–22:50 CST. Output: `verification/agent1/batch-4.json` (47 objects, ids match `packets/batch-4.json`).

## Method
- Read only `packets/batch-4.json`. For each item, opened the starting URL(s) with WebFetch and then navigated the owner's official site (venue, organizer, hotel, transit agency, city/county, NWS, USNO) for the controlling page. Ticketing/aggregator pages (Eventbrite, allevents.in, Arts People, waukeshaevents.com) were used only as secondary checks or, where the official site had nothing, as the sole available source — flagged as such in `sources[].note` and reflected in `result`/`confidence`.
- Recorded only what a page states. Year confirmation is quoted or described for every item; undated pages are flagged (weekday match noted but not treated as proof).
- Two pages that WebFetch could not render were downloaded raw with curl and text-extracted locally (Milwaukee Downtown BID 21 article; Oak Barrel site — the latter returned only a JS challenge).

## Tool limitations
- **WebSearch budget exhausted** after 3 searches (session-wide limit shared with other agents). All later lookups were direct WebFetch to guessed/known official URLs. Items that needed discovery (MCSO/MPD NYE advisories, Water Street pickup zones, Milwaukee County Tavern League, other hotel packages, 3 Acres / Marianne official pages) are therefore thinner.
- WebFetch returns truncated/JS-less text on several sites (Crystal Ridge ticket widgets, Zoo tickets page, Deer District events "Loading...", nba.com schedule, BID 21 article).

## Blocked / unreachable
- oakbarrelmke.com — 403 / Cloudflare "Just a moment" challenge.
- waxedvinyl.com, maddysbar.com, 3acresracine.com — DNS not found (guessed domains).
- easttroy.org event page — "Event not found" (link exists in nav as /events/2027/jan/01/new-years-eve-ball-drop).
- 404s: milwaukeezoo.org/visit/hours-admission, .../family-free-days; thecountrychristmas.com subpages (home returned title only); ridemcts.com holiday-schedule URLs (two guesses); thehopmke.com/alerts; saintkatearts.com/offers; fiservforum.com/plan-your-visit/parking (correct page is /directions-parking); WisDOT DMV holiday pages (two guesses); themariannevenue.com/contact (correct page is /get-in-touch).

## Could not confirm / weak items
- **MCSO/MPD NYE OWI task force** — NOT_CONFIRMED: nothing on either agency's site as of Dec 29.
- **East Troy Ball Drop** — only Travel Wisconsin listing (Dec 31, 2026, free, 8 PM kid drop); Chamber page dead. Park street address unverified (2096 Church St is the Chamber's address).
- **Waukesha Elks Masquerade Ball** — CVB calendar says $25 public Masquerade Ball; the Lodge's own site lists Dec 31, 2026 only as "Thursday Night Social and Fundraiser Dinner 4–9 pm, Members & Guests." Treat as contradicted/low confidence; call the lodge.
- **3 Acres (Racine) and The Marianne (Kenosha)** — allevents.in only; price discrepancies between listing text and structured data (fees). No organizer site reached.
- **MCTS New Year's Day** — MCTS only says a "holiday schedule" runs on New Year's Day; no page reached says it is the Sunday schedule.
- **The Hop** — free; regular hours confirmed; no NYE/NYD hours statement anywhere on thehopmke.com.
- **Rideshare zones** — only Fiserv Forum's standing rideshare zone (Juneau Ave; fallback Vel R. Phillips & Highland). Nothing for Water Street.
- **Hotel NYE packages** — Pfister NYE in Blu is SOLD OUT ($350–$500); no priced overnight NYE package found at Pfister or Saint Kate.
- **Crystal Ridge** — hours (10AM–9PM "holiday hours this week") only; no prices rendered.
- Undated-but-live holiday notices (weekday match only): Wilson Ice Arena, LuLu, Comet, Plaza Cafe, OPH Brookfield, Breakfast Place, Studio (Saint Kate), Blue Hour, House of Guinness.

## Looked like last year's / stale
- **Slice of Ice** holiday hours text says "Saturday, December 26th through Sunday, January 2nd" — Jan 2, 2027 is a Saturday; likely last season's copy.
- **Wilson Ice Arena** page prints ZIP 53211 for 4001 S. 20th St. (should be checked; 53221 is the Wilson Park ZIP).
- **Zoo home page** "Frosty Free Week Dec 26–30" supersedes the packet's framing; the FAQ page confirms Family Free Day Sat Jan 2, 2027, closed Jan 1, and Wild Lights through Dec 31, 2026.

## Notable corrections to the packet
- Riveredge OWBC excursion meets at **Coal Dock Park, Port Washington** (not Riveredge) at 7:30 am; lunch at Riveredge barn at noon; free; RSVP was requested by Dec 28; ages 12+.
- Alpine Valley Jan 1, 2027: 9 am–10 pm, holiday rates $82/$96 (not just "holiday hours").
- Little Switzerland has an official **NYE party Dec 31, 2026** (Tinker Boys 7–12:30, torchlight parade + fireworks 10:30 PM) in addition to holiday hours 9–9:30 through Jan 2.
- Don's TV & Repair NYD brunch is **11 AM–9 PM**; Lowlands "extended brunch" means brunch **ends 2 pm instead of 11 am** at Benelux (both Dec 31 and Jan 1).
- Potawatomi Canal Street brunch buffet is **$32** (no hours posted).
- DPW: no meter enforcement Jan 1; no night-parking enforcement 2–6 a.m. Jan 1 and Jan 2; resumes Jan 4.
- Bucks are **away** Dec 31 (at Atlanta 3 PM); home Jan 1 vs Philadelphia (ESPN lists 8:00 PM, timezone unlabeled).
- Globetrotters Dec 31: **12 PM and 5 PM** shows.

## Note on scope
The task brief mentions a Bradford Beach Polar Bear Plunge item; **no such item exists in batch-4.json**. For the record, the BID 21 article (Dec 16, 2026) lists "Polar Plunge Milwaukee — Friday, January 1 | 12 PM, Bradford Beach" as an annual tradition with no organizer named; I found no Milwaukee County Parks, MFD, Coast Guard or NWS statement for Jan 1, 2027 and did not search further since it was not an assigned item.
