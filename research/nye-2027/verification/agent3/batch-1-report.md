# Agent 3 - Social / Recency / Contradiction Verification - Batch 1 (50 items)

Verified Tuesday, December 29, 2026 (Central). Output: `verification/agent3/batch-1.json`.

## Method

1. Opened every starting URL in the packet with WebFetch (no purchases, registrations, logins).
2. Pulled the three December 2026 roundups that cover most of the batch and treated each as one originating source:
   - VISIT Milwaukee, "2026 New Year's Eve and 2027 New Year's Day in Milwaukee" (published Dec 17, 2026)
   - Milwaukee Magazine, "Close Out 2026 at These New Year's Eve Events" (published Dec 28, 2026, Charles Usher)
   - WPR events calendar for 2026-12-31
   - AllEvents Milwaukee "new-year" index (aggregator; used only for tier prices hidden on Eventbrite, counted as a copy, not a new source)
3. For each item, tried the venue/organizer's own site, Eventbrite/Humanitix/Tock/Fever ticket pages, and Facebook event pages, then looked for a second distinct source.
4. Menu PDFs (Lupi & Iris, il ponte, Le Reve) were downloaded and text-extracted locally with PDFKit; prices/courses were read from the extracted text.
5. Results: CONFIRMED when the organizer's own page gives full details and nothing contradicts; PARTIAL when only an aggregator/Eventbrite listing exists, the date or price is missing, or internal inconsistencies remain; NOT_CONFIRMED when no source for the event could be reached.

## Platforms and tools that blocked me

- **WebSearch**: the session-wide search budget was exhausted about one-third of the way through (after ~12 searches for this batch). Everything after that was WebFetch only, so single-source items (Mana Tap, Wine Down, Seafood Shack, 5 Points, High Dive, Gatsby MKE, The VIG) could not be cross-searched for Instagram/Facebook/TikTok posts or additional December news.
- **Instagram / TikTok**: not attempted after Facebook failed; historically unreadable without login.
- **Facebook**: SafeHouse and The VIG event pages returned only the word "Facebook" (login wall). No Facebook Events content was readable for any item.
- **Tock (exploretock.com)**: HTTP 403 on every attempt (Pfister Blu, Bryant's, il ponte, Lupi & Iris, Saint Kate omakase). Tock availability (sold-out status) is therefore unknown for those.
- **OpenTable**: timed out (60s) on all five attempts (Saint Kate Studio, Birch, EsterEv, aya).
- **LineLeap** (McGillycuddy's tickets), **mso.org**, **journeymanhotel.com**, **freight38.space/events**, **Eventbrite destination search for MSO**: HTTP 403.
- **VISIT Milwaukee event detail pages** (`/event/.../id/`): render only the title via fetch (JS-driven); the blog post was the usable source.
- **Resy** (Le Reve): JS-only shell.
- **Dead/absent venue domains**: thevigmke.com, thevigmilwaukee.com, manatap.com, winedownelmgrove.com, 5pointsartgallery.com, richtrueman.com, theoutsidermke.com do not resolve; highdivemke.com 301-redirects to an unrelated Norwegian site (dinannonse.no). bryantsnye.brownpapertickets.com redirects to corp.events.com (Brown Paper Tickets gone).

What I could see: venue websites, Eventbrite/Humanitix/Fever/spkeasy ticket pages (including structured-data stock flags), VISIT Milwaukee blog, Milwaukee Magazine, WPR calendar, Visit Brookfield, Urban Milwaukee event pages (prior years), AllEvents copies, and the three menu PDFs.

## Wrong-year traps found

1. **Gatsby NYE at Bradley Symphony Center** - every organizer-level page found for "Gatsby MKE" is the Dec 31, 2024 edition at The Trade Hotel ("This event has passed"); the only Bradley Symphony Center NYE pages found were "The NYE Xperience" for Dec 31, 2025. The 2026 Bradley listing exists only in the VISIT Milwaukee blog (9 p.m.-1:30 a.m.). Treat as unverified.
2. **Annual New Year's Gala 2026 (Four Points North Shore)** - title says "2026" and copy says "say goodbye to 2025 and hello to 2026", but the listed date is Thursday Dec 31 (a Thursday only in 2026) and AllEvents data shows sales opened May 5, 2026. Probably stale copy on this year's listing; confirm before publishing.
3. **Dave & Buster's NYE site** - headings say "RING IN 2027" while the FAQ still says "Ring in 2026". The Wauwatosa Fever page is unambiguous (Dec 31, 2026), so not material.
4. **SafeHouse** - Shepherd Express / HappeningNext search snippets say "Wednesday, December 31" (2025 weekday). Official and Eventbrite pages say Thursday, 2026. Not material.
5. **Clifford's Supper Club** site says only "Dec 31st" with no year; the Eventbrite listing fixes it to 2026.
6. **Bryant's**, **Woody's**, **McGillycuddy's**, **Bartolotta specials pages** print no year; all were accepted on the basis of "Thursday, December 31" and/or 2026-tagged assets/copyright.
7. **Epic Events by Holly** - hotel room-block rate cutoff (12/01/2026) has passed; expired promotion, event unaffected.
8. **Oak Barrel** - $59.99 "preview" price expired Dec 14; current price $74.99.

## Material contradictions (publish with care)

| Item | Contradiction | Source |
|---|---|---|
| New Year's Eve in Blu (Pfister) | Venue's own pages say **"This event is sold out" / "SOLD OUT"**; VISIT Milwaukee blog still lists it without a sold-out note. | thepfisterhotel.com/happenings/new-years-eve-in-blu/ and /holidays |
| Leather & Lace (Iron Horse) | Eventbrite registration page is **"Sold out" / "Tickets Sold Out"**; hotel page and homepage still advertise free GA "registration required" with no sold-out notice; AllEvents shows InStock. | eventbrite.com/e/leather-lace-nye-party-tickets-2002964103552 vs theironhorsehotel.com |
| Let's Go Dancing (Hyatt Vue) | Ticket page header reads **"GA SOLD OUT"**; Milwaukee Magazine (Dec 28) lists it with no caveat. Other tiers may remain; no prices shown. | spkeasy.com/event/EVE-ET8V4E |
| Gatsby NYE at Bradley | Only one source (VISIT blog); all organizer pages are prior years at a different venue. | see above |
| The VIG | Only one source (VISIT blog); no venue site, ticket page, price or address found. | visitmilwaukee.org blog |
| Annual New Year's Gala 2026 | Year ambiguity (2025->2026 copy on a Dec 31, 2026 listing). | eventbrite.com/e/annual-new-yearss-gala-2026-tickets-1979372421195 |
| Manhattan Meets Milwaukee (Oak Barrel) | Advertised $59.99 preview price expired Dec 14; current $74.99. Header time 9:30-11:30 PM vs details 10 PM-12:30 AM. | Eventbrite |
| Nasstive All Access Party Pass | Packet name says "10+ Venues"; Eventbrite says "6+ venues", lineup "coming soon"; early-bird tier sold out. | Eventbrite |
| NYE Karaoke at Mo's Downtown | Eventbrite lists "Multiple dates" with no date and no price; Mo's own calendar shows nothing before Jan 2, 2027. | Eventbrite / mosirishpub.com |
| aya, Birch, EsterEv | No New Year's Eve menu, price or date found on the restaurants' sites; OpenTable unreachable. | restaurant sites |

## Non-material inconsistencies worth a copy check

- Saint Kate "NYE at the Bar": event page names Evan Christian/Joe Jordan; calendar and VISIT list Carmen Nickerson/Janet O'Mahony/Phil Seed.
- Harlem Nights in Bronzeville: Eventbrite header 4 PM vs details 9 PM start (VISIT says 4 p.m.).
- Bryant's: cover starts 8pm (/nye) vs 10pm (/events); opens 5pm vs 7pm; Brown Paper Tickets link dead.
- McGillycuddy's: 8 PM-3 AM vs a second entry 8 PM-2 AM.
- LaCage: calendar displays 4-6 PM and 10 AM-10 PM for entries whose text says doors 4 PM / open to 2:30 AM; Ultra VIP price and link absent.
- PubCrawls.com page copy refers to "Madison" throughout (copy-paste); free tier sold out.
- American Legion Post 449: end 12:30 am (AllEvents) vs 1:00 AM (band site); price text truncated ($75 / $135 couple; a "$30" also appears).
- Lupi & Iris: page header 5:30-11:59 PM vs dinner text 5:00-9:45 pm.
- Heat Haven: events index 9 AM-6 PM vs event page Fri 9 AM-9 PM / Sat 9 AM-6 PM.
- Freight 38 afterparty is Jan 1, 2027 2-6 AM (packet date correct); WPR lists the Dec 31 main event separately.

## Counts

- Result: CONFIRMED 33, PARTIAL 14, NOT_CONFIRMED 3, CONTRADICTED 0, NOT_HAPPENING 0, OUT_OF_SCOPE 0.
- Status: happening_as_described 37, sold_out 3 (Pfister Blu; Iron Horse per Eventbrite; Hyatt GA), changed 2 (Oak Barrel price; Nasstive venue count), wrong_year_risk 1 (Annual Gala), unverifiable 7 (Gatsby, VIG, Upper Bar, Mo's karaoke, aya, Birch, EsterEv), cancelled 0, private 0.
- Source diversity (distinct originating sources for 2026-27): 3 items have 3, 19 have 2, 25 have 1, 3 have 0.
