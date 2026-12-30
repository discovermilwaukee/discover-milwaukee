# NYE 2026 / NYD 2027 discovery notes - parties & upscale slice

Research run: Tuesday, December 29, 2026 (approx. 17:00-18:00 CT). All `retrieved_at` timestamps in the JSON are approximated to 2026-12-29T17:30:00-06:00 (single session).

## Tooling caveats
- WebSearch budget for the session ran out after ~20 queries (shared 200-call limit). Remaining discovery was done via direct WebFetch of known URLs and aggregator pages.
- Blocked / unreachable: Tock (exploretock.com, 403 on every event page), OnMilwaukee (403), Marriott offer page (403, Retry-After 8h), MSO.org events (403), Discovery World events (403), Milwaukee Record search (404), Hilton Milwaukee site (DNS), The VIG site (DNS), The Trade "thetrademke.com" (DNS; thetradehotel.com loads but has no NYE content), Facebook/Instagram (not fetched).
- VISIT Milwaukee `/event/<slug>/<id>/` pages are JS-rendered and return only navigation; venunite.com mirrors their content and was used as a stand-in, with lower confidence.
- A curl attempt to Tock was blocked by the sandbox permission classifier; not retried.

## Searches run (WebSearch, before budget exhaustion)
1. Milwaukee New Year's Eve 2026 parties guide (extended)
2. "New Year's Eve" 2026 Milwaukee party tickets eventbrite
3. OnMilwaukee New Year's Eve 2026 parties Milwaukee
4. Pfister Hotel New Year's Eve 2026 Blu
5. Potawatomi Casino Hotel New Year's Eve 2026 Milwaukee
6. Iron Horse Hotel Leather & Lace New Year's Eve 2026
7. Saint Kate hotel New Year's Eve 2026 Milwaukee
8. Trade Hotel Milwaukee Gatsby New Year's Eve 2026
9. "Gatsby MKE" New Year's Eve 2026 Bradley Symphony Center tickets
10. Trade Hotel Milwaukee "New Year's Eve" 2026 Gatsby tickets eventbrite OR tock
11. "Let's Go Dancing" NYE Hyatt Regency Milwaukee 2026 City Lights tickets
12. The VIG Milwaukee New Year's Eve 2026 tickets drink package
13. Upper Bar Milwaukee New Year's Eve party 2026
14. Hilton Milwaukee City Center New Year's Eve 2026 Monarch Lounge OR ChopHouse
15. Milwaukee "New Year's Eve" 2026 Water Street party (Red Rock / Brothers / Who's on Third / Lucky Clover)
16. Milwaukee Third Ward OR Bay View OR Walker's Point New Year's Eve 2026 party
17. Shepherd Express New Year's Eve 2026 Milwaukee guide parties
18. Milwaukee Record OR Urban Milwaukee "New Year's Eve" 2026 party
19. Dave & Buster's Wauwatosa New Year's Eve 2026 21+ party 9pm
Searches that failed on budget (not run): Glitter Ball/POP, Star Bar, On Tap, Landing at Hoyt Park, The Lynq / NYE Xperience, Hotel Madrid (fetched directly instead), Dubbel Dutch/Agency/Kinn/Drury/Ambassador, MAC/Wisconsin Club/Discovery World/Turner Hall/Best Place, Nomad/Hi Hat/Boone & Crockett/Drink Wisconsinbly/Red Lion/Site 1A/Bryant's, Bavarian Bierhaus (fetched directly), Daft Disko/The Argo, masquerade/gala/black-tie generic.

## Publications and aggregators consulted
- Milwaukee Magazine - "Close Out 2026 at These New Year's Eve Events" (Dec 28, 2026) - primary 2026 roundup; also "Milwaukee New Year's Eve: Where to Eat and What to Do" (Dec 22, 2025 - PRIOR YEAR, used only for context) and "Milwaukee's Best NYE Parties" (2016 - ignored).
- VISIT Milwaukee blog "New Year's Eve and New Year's Day Events" (Dec 17, 2026) - the richest 2026 list (32 NYE items + NYD).
- Milwaukee Downtown "Celebrate NYE 2026 in Downtown Milwaukee" - page body truncated/empty via fetch (1,178 chars of nav); could not extract.
- Urban Milwaukee events calendar for 2026-12-31 (4 items; Countdown Crawl confirmed).
- WPR events calendar 2026-12-31 (Cooperage, Freight 38, X-Ray Arcade).
- Radio Milwaukee community calendar (featured only; nothing new for parties).
- Shepherd Express: event calendar is City Spark JS; only stale 2017/2018 listings surfaced (Brew Year's Eve at MAC, Suits & Sequins at Revel) - NOT current.
- OnMilwaukee: 2026 guide not found (search returned the Dec 2024 guide); direct fetch 403.
- Eventbrite Milwaukee NYE search pages 1-3 (page 3 is almost entirely Chicago); Eventbrite "gatsby" Milwaukee search (Chicago results only).
- allevents.in Milwaukee, Brookfield, Wauwatosa, West Allis "new-year" pages.
- venunite.com Milwaukee NYE page (38 items) and individual event pages.
- discotech.me, feverup.com (Fever page was a Dave & Buster's Santa breakfast - irrelevant).
- Our own discover-milwaukee.com/new-years-eve-milwaukee page (verified Nov 2, 2026) - used to recover the Pfister official URL and Eventbrite IDs; several of its "Typical; 2026 TBA" rows are now confirmed (Potawatomi, Outsider, Swedish New Year, Epic Events at new venue) and one is likely wrong (Trade Hotel Gatsby - see below).

## Official / primary pages opened
Pfister (new-years-eve-in-blu, happenings index, Donna Woodall page), Saint Kate (events index, NYE at the Bar, Omakase), Potawatomi NYE page, Iron Horse (Eventbrite; hotel pages 404), Eventbrite pages for Outsider Studio '87, Oak Barrel, Epic Events, Four Points gala, 5 Points, Mana Tap, Wine Down, Mo's Midnight Kiss, Noche Latina, La Gozadera, Kinky Link, NYE Xperience (2025); spkeasy Hyatt page; SafeHouse events page; Lakefront Brewery event page; Mad Planet events page; Epic Events by Holly event-signup page; Mason Street Grill specials page; Hotel Madrid/MOVIDA; Agency experiences page; Bavarian Bierhaus events page; Dave & Buster's corporate NYE page; Pabst Theater Group events; The Lynq site; Outsider site + special-events page; Trade Hotel site; Engine Company No. 3 and La Merenda sites.

## Key findings / surprises
- Gatsby NYE has apparently MOVED from The Trade Hotel to the Bradley Symphony Center ("third annual Gatsby NYE ... new venue", Milwaukee Jazz Orchestra, casino gaming, speakeasy, charity Children's Wisconsin). VISIT Milwaukee's blog still carries a "Gatsby MKE ... 4 p.m.-1:30 a.m. | The Trade Hotel" line that is probably stale. No ticket page or price found for the Bradley version.
- Epic Events by Holly's 45+ party moved from Embassy Suites Brookfield to the Sheraton Milwaukee Brookfield ($85 on organizer site vs $95 Eventbrite; Eventbrite sales ended, Square link live).
- Potawatomi has no ticketed Event Center party in 2026 - it is a casino-wide DJ night (free shows) plus Dream Dance dinner ($125/$150) and a Veuve x Nosotros "Bubbles & Blanco" pop-up in The Annex.
- The Outsider replaced its $134 "Champagne Supernova" with a free-GA / $65-VIP "Studio '87" 1980s night (Eventbrite "Almost full").
- Already SOLD OUT as of Dec 29: Pfister Blu packages, Lakefront Swedish New Year (waitlist), Iron Horse Leather & Lace free GA registrations, Hyatt "Let's Go Dancing" GA, all SafeHouse VIP tables, Oak Barrel preview tier.
- Saint Kate runs an unusual Jan 1, 2027 "NYE Encore" 3 p.m.-2 a.m. at The Bar.
- Milwaukee Mag reported a 2025-only Lynq "Ultimate R&B NYE" and 2025 NYE Xperience at Bradley Symphony Center - neither has a 2026 listing (NYE Xperience Eventbrite says Dec 31, 2025, "Event ended"; Lynq site shows no upcoming events).

## Wrong-year, cancelled, private, or out-of-scope items (do NOT publish)
| Item | URL | Reason |
|---|---|---|
| The NYE Xperience (Jammin 98.3) at Bradley Symphony Center | https://www.eventbrite.com/e/the-nye-xperience-tickets-1769356897109 ; https://jammin983.com/events/the-nye-xperience | Dated Wednesday Dec 31, 2025; Eventbrite "Event ended". No 2026 edition found. |
| Ultimate R&B New Year's Eve at The Lynq | https://www.eventbrite.com/e/ultimate-rb-new-years-eve-tickets-1849421913729 | From Dec 2025 Milwaukee Mag article; thelynqmke.com lists no upcoming events for 2026. |
| "Ignite" NYE at The Iron Horse Hotel | Eventbrite (via eventbrite.de Hales Corners listing) | Listed "Wednesday, December 31" = 2025. 2026 event is Leather & Lace. |
| Uncle Buck's Midnight Mardi Gras NYE | Eventbrite (via eventbrite.de listing) | "Wednesday, December 31" = 2025. 2026 Uncle Buck's role is Nasstive crawl check-in. |
| Epic Events NYE at Embassy Suites Brookfield ($75) | https://www.epiceventsbyholly.com/store/p12/_New_Years_Eve_Party%2C_Brookfield_WI.html | Page says Dec 31, 2025, "Ring in 2026", SOLD OUT. 2026 party is at Sheraton Brookfield. |
| Pfister "Your Window to the World on New Year's Eve" | https://www.thepfisterhotel.com/happenings/your-window-to-the-world-on-new-years-eve | 2025 edition (Wednesday Dec 31, from $350, sold out); page now 404. 2026 page is /happenings/new-years-eve-in-blu/. |
| Potawatomi Event Center MKENYEVE party ($49/$59) | https://shepherdexpress.com/events/in-the-event-center-mkenyeve/ ; https://urbanmilwaukee.com/pressrelease/potawatomi-throwing-milwaukees-biggest-new-years-eve-party/ | "Monday, December 31" = 2018; not on the 2026 Potawatomi NYE page. |
| Red Rock'n NYE 2026 | https://happeningnext.com/event/red-rockn-nye-2026-eid1ef0kparnema | 2025 dates. |
| Gatsby MKE at The Trade Hotel press/Urban Milwaukee listings | https://urbanmilwaukee.com/pressrelease/ring-in-2025-with-gatsby-mke-a-glamorous-new-years-eve-celebration-at-the-trade-hotel/ | 2024 edition. 2026 Gatsby NYE appears to be at Bradley Symphony Center. Trade listing kept in JSON only as low-confidence verification item. |
| The Outsider "Champagne Supernova" ($134.40) | https://www.eventbrite.com/e/champagne-supernova-nye-in-the-sky-at-the-outsider-tickets-1972849954321 | 2025 edition; replaced by Studio '87. |
| Agency Cocktail Lounge "Ashford Legacy" murder mystery ($155) | https://www.exploretock.com/agency-cocktail-lounge-novel-tea-room-milwaukee/event/583532 | Dec 31, 2025; welcometo.agency/experiences shows "No results" for 2026. |
| Brew Year's Eve at Milwaukee Athletic Club | https://shepherdexpress.com/events/brew-years-eve/ | 2017 listing. |
| Suits & Sequins at Revel Bar | https://shepherdexpress.com/events/suits-sequins-a-new-year-s-celebration/ | 2018 listing. |
| Milwaukee Mag "Milwaukee's Best NYE Parties" | https://www.milwaukeemag.com/milwaukees-best-new-years-eve-parties/ | Dec 28, 2016 article. |
| Sheraton Brookfield "New Year's Eve Celebration" (New Milwaukee Cats listing) | https://allevents.in/brookfield/new-years-eve-celebration/200031237335819 | Duplicate of Epic Events 45+ party, not a separate event. |
| Atico Lounge Tock events Dec 31, 2026 | https://www.exploretock.com/atico-lounge/event/633214 | Madison, WI - out of area. |
| Hartford New Year's Eve | https://www.visitmilwaukee.org/event/hartford-new-years-eve/22917/ | Hartford, WI - outside metro scope. |
| Casino Royale NYE Gala (Racine), Lehmann Mansion (Lake Villa IL), Marianne (Kenosha), K-Tap (Kenosha), Slinger party, Random Lake casino night | various allevents/Eventbrite | Outside Milwaukee metro scope. |
| Tyrone Love Presents a Kinky Link NYE Party, Muse 33 West Allis | https://www.eventbrite.com/e/tyrone-love-presents-a-kinky-link-new-years-eve-party-tickets-2004999400179 | Dec 31, 2026 but adult/kink-themed, no price/time detail (12 AM-11 PM placeholder); excluded from JSON. |
| New Year's Sacred Compass, Delaware House ($127.76) | Eventbrite 2005031870298 | Wellness/ceremony, not a party. |

## Handoffs to other slices (found but not in this JSON)
- Family/early: Betty Brinn NYE at Noon; The New Fashioned Noon Year's Eve + Family Night (Ticket Tailor); Kid Boogie Down at Bavarian Bierhaus 11-2; WhirlyBall Brookfield; Zoo Year's Eve; Harlem Globetrotters at Fiserv (noon & 5 p.m., fireworks after); Deer District fireworks 7:30 p.m. (VISIT Milwaukee); The Argo kids' "Countdown with Greece" 2 p.m.; Kids Empire / Bucket Drop Brookfield; Big Backyard New Berlin.
- Dining: Dream Dance $125/$150; Mason Street Grill prix fixe (price not posted) 4-10 p.m., bar to 1 a.m.; Milwaukee ChopHouse a la carte (Surf & Turf $90); Lupi & Iris; all Bartolotta rooms; The Studio at Saint Kate 5-10 p.m.; MOVIDA Dollar Tapas 3-6 p.m. + Unlimited Tapas 6-10 p.m. (price not posted); Five O'Clock Steakhouse 8:30 p.m. w/ J Ryan Trio; Melting Pot Brookfield; Transfer Pizzeria jazz lounge 6:30-9.
- Music/concerts: Seven Lions / 24th Stellar Spark at The Rave (7 p.m.); Spafford 3 sets at Vivarium; Heated Rivalrave at The Rave; Artifakts at Miramar 9 p.m.; X-Ray Arcade Blacklight Glow Party ($10, Cudahy); Explorium Irish New Year 5-8 p.m.; Summer of '85 (in JSON); Landing at Hoyt Park blues countdown 9 p.m. (VISIT Milwaukee, unverified); Monarch Lounge live music (in JSON).
- NYD: Oak Barrel "Morning After" brunch ($42.26); Canal Street Cafe brunch $32; Polar Plunge breakfast at Who's on Layton; Heat Haven Sweat the Regret; Saint Kate NYE Encore (in JSON); Club Timbuktu Jan 1 party ($12.51-$17.85).

## Dead ends / still unverified
- Gatsby NYE (Bradley Symphony Center) price and ticket URL.
- The VIG address, price, ticket link.
- Hyatt "Let's Go Dancing" ticket prices (spkeasy hides them).
- Engine Company No. 3 / La Merenda 2026 - nothing found; probably not running or not yet posted.
- Bavarian Bierhaus adult evening / Munich toast 2026 - events page lists nothing after Dec 19.
- Upper Bar, POP Glitter Ball, Star Bar, On Tap, Daft Disko at The Argo - names/times only via VISIT Milwaukee mirror.
- Hilton Milwaukee NYE package; Saint Kate NYE staycation package; Kimpton Journeyman package - not found on fetched pages.
- Water Street / Third Ward / Brady St individual bar parties (Red Rock, Brothers, Who's on Third, Lucky Clover, Swig, Milwaukee Ale House, Nomad, Hi Hat, Boone & Crockett, Drink Wisconsinbly, Red Lion, Site 1A, Bryant's, At Random, Rocket Baby) - no searchable 2026 listings before budget ran out; these venues typically post only on Instagram/Facebook.
