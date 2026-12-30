# Agent 2 (Ticketing & Transaction Verification) — Batch 1 report

Verified 2026-12-29, approx. 22:35–22:55 CT. 50 items. Output: `batch-1.json` in this folder.

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 26 |
| PARTIAL | 20 |
| NOT_CONFIRMED | 3 (The VIG, aya, EsterEv) |
| CONTRADICTED | 1 (Annual New Year's Gala 2026) |
| NOT_HAPPENING / OUT_OF_SCOPE | 0 |

"CONFIRMED" means the public listing (or, for unticketed events and restaurant dinners, the organizer's own public booking/menu page) states the date for 2026-27, the venue, and the price/entry terms. "PARTIAL" means the event is confirmed for the date but a transactional fact (price, tier, availability) could not be read.

## Method

1. Read only `packets/batch-1.json`; no other research files.
2. For each item, fetched the public listing with WebFetch (static text). For Eventbrite (15 listings) WebFetch does not expose the ticket widget, so I additionally pulled each page's HTML with curl and parsed (a) the JSON-LD `SocialEvent` block (startDate, venue, `AggregateOffer` low/high price, `availabilityEnds`), (b) the public Eventbrite destination API (`/api/v3/destination/events/?event_ids=…&expand=ticket_availability,primary_venue,refund_policy`) for min/max price, `available_minimum_ticket_price`, `is_sold_out`, `status`, and (c) the visible description/"Good to know" text. No checkout was started, no account created, nothing purchased or reserved.
3. Eventbrite prices in the API/JSON-LD appear to be fee-inclusive display prices (e.g., SafeHouse $110 face -> 128.64; Iron Horse VIP $80 -> 86.32; 5 Points $15 -> 17.85). The JSON records both the face price quoted in the organizer's description and the displayed price; `min_available_price_usd` uses the face price when the description states one. Individual tier names are NOT visible without JavaScript; where a listing has several tiers only the price range is recorded.
4. Cross-checked with official venue pages (safe-house.com, theironhorsehotel.com, epiceventsbyholly.com, gatsbymke.com, pubcrawls.com, barsandrecreation.com, etc.), AllEvents mirrors, Visit Milwaukee's NYE roundup (posted 2026-12-17) and Milwaukee Magazine's roundup (2026-12-28) for year confirmation.
5. Web search (WebSearch) worked for 5 queries and then the session's shared search budget was exhausted; the remaining lookups (Birch, aya, EsterEv, The VIG website) could not be searched. Noted in each affected item.

## Sites that could not be read

| Site | Items affected | Failure |
|---|---|---|
| exploretock.com (Tock) | Pfister Blu, Lupi & Iris, Dark Room Omakase, il ponte, Bryant's (old link) | HTTP 403 on WebFetch; curl attempt was blocked by the sandbox policy, not retried |
| opentable.com experience/restaurant pages | Studio dinner (783987), EsterEv (743238), Birch (858848), aya | 60 s timeouts on every attempt (JS app) |
| tickets.lineleap.com | McGillycuddy's NYE 2027 | HTTP 403 |
| toast.app / tables.toasttab.com | Bryant's reservations | HTTP 403 |
| checkout.square.site | Epic Events by Holly ($85 Square checkout) | Page returns title only (JS-rendered) |
| reservebarsandrec.com booking + calendar | Amped Pop a Cork suites | Navigation shell only (JS); public links only 30 days out |
| bowlero.com booking widget | Bowlero Wauwatosa NYE | "Book Now" links are `#` placeholders; no prices anywhere |
| visitmilwaukee.org event/listing pages | Gatsby NYE (23058), The VIG (16169), Upper Bar (20943), Omakase (21848) | Body is JS-rendered; only nav/footer returned |
| Menu PDFs | Lupi & Iris (text extracted locally — courses only), il ponte (no text layer), Le Reve (Canva glyph encoding) | pdftoppm not installed; only Lupi's PDF yielded usable text |
| thevigmke.com / thevigmilwaukee.com | The VIG | DNS not found (guessed domains) |

## Items with no ticketing/reservation page found

- **The VIG** — only the Visit Milwaukee blog sentence ("four-hour drink package included in your ticket"); no venue site or listing located.
- **Upper Bar** — venue happenings page lists "Thursday, December 31 | 4 PM – Close" with no price or ticket link.
- **New Year's Eve at the Bar (Saint Kate)** — official event page, no price/reservation statement.
- **American Legion Post 449 Gala** — AllEvents says advance tickets required; Ticket Details empty, no link, no price.
- **High Dive 3ManyDJs** — $10 presale / $15 door stated; presale link "goes live 12/26/26" never posted on the listing.
- **Mad Planet NYE Bash** — venue calendar entry, 21+, no cover price or ticket link.
- **LaCage** — "Advance Ultra VIP tickets available" with no price or link; generic listing says no cover.
- **Mo's NYE Karaoke** — Eventbrite listing is a "Multiple dates" series with no visible date/price (JSON-LD low price 0; buffet $25 in FAQ); destination API returned no record.
- **aya**, **EsterEv** — nothing about NYE on their own sites; OpenTable unreachable.
- **Paulie's, Woody's, POP Glitter Ball, Potawatomi Heaven & Hell** — correctly unticketed (no cover / free); verified from venue/aggregator pages.

## Listings that look like last year's (or otherwise suspect)

- **Annual New Year's Gala 2026 (Eventbrite 1979372421195)** — CONTRADICTED. Listing date is Thursday 2026-12-31 and status "live", but the title says "Gala 2026", the copy says "say goodbye to 2025 and hello to 2026", the offer `validFrom` is 2025-12-31 and the image was uploaded 2025-12-31. Either a stale listing rolled to the new date or never updated. $75, "No refunds". Confirm with organizer (Heal Our City, God Inside Out Ministries) before publishing.
- **Bryant's /nye page** — contains 2022-era references and Brown Paper Tickets/Tock links; the current /events page points to Toast and gives a different cover start time (10 pm vs 8 pm). Treat /nye as stale.
- **Epic Events by Holly** — Eventbrite listing (1980315939283) shows $95 and SOLD OUT; the official site and Visit Brookfield say $85 via Square (Square page unreadable). Price/availability conflict flagged.
- **Dave & Buster's corporate NYE hub** — FAQ still says "Ring in 2026" (template), but the Wauwatosa Fever listing is clearly 2026-12-31 with $76.19 late-night all-in.
- **Bars & Recreation nye2027 page** — footer "© 2025" and booking IDs "AMPNYE2026…", though copy references closing out 2026; prices $199/$299 taken as current but booking unverified.
- **Mad Planet** event URL slug contains "2015" (template artifact); displayed date is 2026.
- **Gatsby NYE** — prior editions (2024) were at The Trade Hotel; 2026 edition is confirmed at Bradley Symphony Center via Speakeasy listing EVE-AR8Z53 and gatsbymke.com. Not a stale listing, but the item's venue history explains the confusing search results.

## Notable price / availability findings

- Sold out: Pfister Blu (all three packages, per official page); Hyatt Vue "Let's Go Dancing" GA (listing title); Epic Events Eventbrite listing (Square may still be live).
- "Almost full": Outsider Studio '87 VIP ($65). "Going fast": Oak Barrel open bar ($74.99 after $59.99 preview ended Dec 14). Nasstive crawl's lowest tier ($19.98) gone; now $29.97–$39.98.
- Free / no cover confirmed: Harlem Nights (Summer of '85), Iron Horse GA (registration required), Outsider GA, POP Glitter Ball, Woody's, Paulie's early shift, Potawatomi Heaven & Hell.
- Cheapest paid: Freight 38 Boiler Room early-bird $15 (+$0.38 fee), 5 Points $15 advance, Mana Tap $15 (includes $15 credit), Wine Down $30.45 displayed.
- Dinners: Bartolotta restaurants from $130 (Commodore $150); Lupi & Iris $155 + tax & service; Dark Room omakase $175 (14 seats); il ponte $95 + tax & service; Potawatomi Dream Dance $125/$150 (not in batch).
- Refund-wording discrepancies on several Eventbrite listings: page text says "No refunds" while the API `refund_policy` field says "Refunds up to N days" (SafeHouse, Gala, Mana Tap, Wine Down, Oak Barrel, Outsider). Recorded in each item; the visible page text is what buyers see.
