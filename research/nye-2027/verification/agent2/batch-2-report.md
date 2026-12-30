# Agent 2 (Ticketing and Transaction Verification) — Batch 2 report

Verified: 2026-12-29, approx. 22:15–22:45 CST. Output: `verification/agent2/batch-2.json` (50 items).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 17 |
| PARTIAL | 23 |
| NOT_CONFIRMED | 10 |
| CONTRADICTED / NOT_HAPPENING / OUT_OF_SCOPE | 0 |

## Method

- Read only `packets/batch-2.json`. For each item, fetched the starting URLs with WebFetch, then followed the official site's reserve/buy button to the public listing (OpenTable, Tock, Toast, Resy, VenuePilot, TicketWeb, Etix, AXS, Ticketmaster, Fevo, Eventbrite, Tempo Tickets, Occasion). No checkout, reservation, login, waitlist or personal data entry was performed.
- WebSearch: only one query succeeded (Avli; no 2026 result) before the session-wide search budget was exhausted. All further verification relied on direct fetches of official or platform pages. Items with no readable page and no search fallback are marked NOT_CONFIRMED with the gap noted.
- The Cassis NYE menu PDF was downloaded by WebFetch and its text extracted locally (course list, no printed price; price came from the web page: "5 courses starting at $110pp").
- Prices recorded exactly as printed; `min_available_price_usd` only set when a tier was shown as purchasable (ComedySportz is null because both tiers read sold out).

## Sites that could not be read (limitations)

- **OpenTable** (all pages: Il Cervo, Saffron, Amilinda, Smoke Shack, Five O'Clock, CASSIS, Mason Street Grill, Joey Gerard's): timed out at 60 s on every attempt. Experience prices/seatings/availability on OpenTable are therefore unverified.
- **Tock** (The Diplomat experience 635164 and venue page; Braise; Nadi Plates): HTTP 403.
- **Toast Tables** (The Pasta Tree reserve page; Relish Supper Club NYE experience): HTTP 403.
- **Resy** (Tofte's Table event page; Braise venue page): JavaScript-only shell, no content.
- **Ticketmaster** (Holiday Face-Off event page): HTTP 401. Admirals/Globetrotters Ticketmaster pages not attempted after this; prices unread.
- **AXS** (Spafford Dec 31 event, series page, with and without `skin=pabst`): HTTP 403.
- **Etix** (Seven Lions, RivalRave): page renders empty (JS); tiers named on therave.com but no prices.
- **Fevo** (Wave single-game MKE2627): loading placeholder only. Admirals Fevo and Wave nonprofit Fevo pages read but show no base prices.
- **avlimke.com** (home and /events): JS-only, renders a tracking pixel.
- **www.edisonmke.com**: SSL handshake failure (edisonmke.com without www read fine, but no NYE content).
- **themiramartheatre.com** event page: HTTP 503 (two attempts). Eventbrite listing 2008130527465: **HTTP 404**.
- **laughingtap.com**: show detail/ticket links are JS; API guess returned 404.
- **milwaukeerep.com /instances**: individual performances not rendered.
- **braiselocalfood.com/events**: only navigation rendered.
- **MOXIE Food + Drink**: no starting URL; two guessed domains did not resolve; no search available. Not reached.

## Items with no public ticketing/reservation listing found

- Sanford — phone reservations only (414-276-9608); NYE reservations opened Nov 29; no price/courses posted.
- Shakers Cigar Bar — reservations by email (kayla@shakerscigarbar.com); no prices posted.
- Saffron, Bridgewater, The Edison, Onesto, Smoke Shack — official sites have **no NYE content at all** (Bridgewater/Onesto/Edison list only January events). The Smoke Shack "$25 smoked turkey dinner" is not on smoke-shack.com.
- Avli, Braise, Nadi Plates, MOXIE — no readable listing (see limitations).
- X-Ray Arcade (both events), Back Alley Warehouse (mkeshows), Mad Planet — door cover only, no ticketing platform (recorded as CONFIRMED/PARTIAL from the venue/listing page).

## Pages that looked like last year's or had date/ID problems

- **Mad Planet Brew City Boogie Bash**: event URL slug is `/events/2023/12/30/...` (a recycled listing) but the printed date is Saturday, January 2, 2027, doors 9 pm, $7, 21+. Treated as current.
- **Laughing Tap** shows page prints no year on any date; the NYE Carmen Morales show sits at the top of a schedule running into May 2027, so it is current, but showtimes/prices were not exposed.
- **Greg Warren**: starting URL `14963563` is the **Jan 2, 2027 6:00 PM** show, not a Dec 31 show. Dec 31 shows are 5:00 PM (ticketweb 14963593, $45.59 incl. $10.59 fees, 21+, includes champagne glass, future-show VIP pass, party favors) and 7:30 PM (improv.com "Starts at $45.59").
- **ComedySportz**: Early Bird 8:00 PM is sold out as the packet said; however the 10:30 PM event page (idjnVD) also showed the $50 (+$2.25 fee) package as "Sold out" at retrieval, while the venue listing index did not mark it sold out. Flagged as a contradiction with the item name; likely sold out.
- **Milwaukee Film**: the second starting URL is *Phantom Thread* (4:00 PM Dec 31), not *When Harry Met Sally* (7:00 PM Dec 31). Both are Season's Screenings in Herzfeld Cinema East.
- **Miramar NYE**: Eventbrite listing returns 404 and the venue page 503 — the event may have been cancelled, moved, or re-listed. Re-check before publishing.
- Many restaurant pages (Il Cervo, Pasta Tree, Mason Street Grill, Bartolotta pages, Five O'Clock, Cassis, Chef Pam's, Movida) print "Thursday, December 31" with no year; Thursday matches 2026, and `ticket_page_year_ok` is left null for those.

## Notable price/availability findings

- Tofte's Table "One Last Indulgence": $175 pp incl. wine pairings and gratuity, 21+, nonrefundable, 5:45 arrival / 6:00–9:30 dinner, community seating, sold via Resy.
- CASSIS: 5 courses "starting at $110pp" 4–10 pm; late-night bar menu 11 pm–1 am; separate reservations for dining room, bar and bar tables.
- Chef Pam's Kitchen (Waukesha) Elvis dinner: $85 + $5.10 fee = $90.10, 18+, doors 6:30, ends ~9:30; tiered credit-only cancellation policy; availability calendar did not load.
- Bartolotta: Joey Gerard's, Mr. B's Brookfield and Mequon all a la carte, Thursday Dec 31 4–10 PM, closed New Year's Day; Mequon specials $18–$99 (A5 wagyu strip $48, American wagyu filet $99).
- Cactus Club (VenuePilot): Doss $30.90/$36.49 (18+); Transport: Dreamscape $25.02 (21+); Uranium Club $25.30 (all ages); Primitive Broadcast Service $14.12/$19.71; Offtide $19.71/$25.30 — all fees-inclusive, non-refundable, none marked sold out.
- La Gozadera at The Cooperage: $15 presale / $20 door, 21+, no refunds, 8 PM–2:30 AM.
- Shank Hall Candy Cigarette: $12 adv / $15 door (from shankhall.com), all ages.
- X-Ray Arcade: Blacklight Glow Party $10 cash day-of (18+); Severin Takeover nights $10 suggested donation (18+ unless with guardian).
- Admirals Dec 30: Family 4-Pack $64 listed; first 5,000 fans get a Potawatomi cowbell; Princess Night confirmed.
- Milwaukee Wave Dec 31: 3:05 PM kickoff, gates 2:05 PM; nonprofit Fevo link closes 1:05 PM day-of; base prices unread.
