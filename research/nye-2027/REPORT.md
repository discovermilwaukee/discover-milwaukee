# New Year's Eve 2026 / New Year's Day 2027 guide: final report

Prepared Tuesday, Dec. 29, 2026 (evening, Central). Page: `/new-years-eve-milwaukee` (existing URL kept; the Nov. 2 page was rebuilt in place). Built on branch `nye-2027-guide`; **not deployed to production**. Preview via the pull request's Vercel deployment.

## 1. Inventory summary

| Measure | Count |
|---|---|
| Raw candidate records from 8 discovery agents | 415 |
| Candidates after de-duplication | 345 (329 events, 16 practical topics) |
| Cut at editorial triage (out of window, out of radius, regular-hours-only, ended, no primary source, duplicate) | 92, with reasons in `excluded-at-triage.json` |
| Proposed for verification | 197, each reviewed by all three agents (591 independent reviews) |
| Matrix after reconciliation and documented editor resolutions | GREEN 148 · YELLOW 45 · RED 4 |
| Published listings on the page | **135** (GREEN rows that are events; practical GREEN rows feed the Getting Home section and FAQ) |
| New Year's Eve listings (Dec. 30-31) | 93 tagged `nye` |
| New Year's Day listings | 42 tagged `nyd` |
| Weekend (Jan. 2-3) listings | 24 tagged `weekend` |
| Free listings | 24 |
| Family-friendly (organizer-stated all ages / kids) | 56 |
| Restaurant offerings (NYE dinners + NYD brunch) | 37 |
| Sold-out listings kept and labelled | 3 (Pfister Blu, Lakefront Swedish New Year, Iron Horse registration) plus partial sell-outs noted on Gatsby, Hyatt Vue, Oak Barrel preview tier |
| Distinct source URLs recorded across discovery and verification | 814 on 306 distinct hosts |
| Event structured-data blocks emitted | 82 (only listings with confirmed date, start time, street address and URL) |

Discovery seeds included the Nov. 2 page's 51 items and the site calendar's 32 Dec 30-Jan 3 records; both were re-verified, not carried over. The calendar's "Marquette men vs. Providence, Dec. 31" record is wrong (Marquette is at Creighton that day; Providence is Jan. 5) and should be corrected in `lib/events.js` separately.

## 2. Three independent verification reports

- `verification/agent1/batch-{1..4}.json` + `-report.md`: official-source verification (venue, organizer, restaurant, hotel, team, park and municipal pages).
- `verification/agent2/batch-{1..4}.json` + `-report.md`: ticketing and reservation pages (Eventbrite, Ticketmaster, Etix, AXS, Humanitix, Fever, OpenTable, Resy, Tock, SevenRooms, Toast). No purchases, reservations, accounts or personal data.
- `verification/agent3/batch-{1..4}.json` + `-report.md`: social, recency and contradiction search (December 2026 posts and reporting, cancellations, sold-outs, wrong-year traps).

Each agent received only `packets/batch-N.json` (id, name, venue, city, intended date, starting URLs), was forbidden from reading the discovery files or the other agents' output, and recorded per-item sources with retrieval timestamps, confirmed facts and gaps. All 12 runs completed with 197/197 items each. Limitations the agents reported honestly: the shared web-search budget was exhausted early in every run, so most verification was direct fetching of official and ticketing pages; Instagram and Facebook returned no readable captions; Ticketmaster, AXS, Tock, Toast, LineLeap and several venue sites block automated reads. Where that blocked a material fact, the editor opened the page in a real browser (documented in `overrides.json`): Gatsby MKE's ticket page, Hyatt's ticket page, aya's menu tab, Avli's events page, Laughing Tap's show times, the Rep's performance list, Marquette's schedule, the Menomonee Falls LibCal page, VISIT Milwaukee's plunge paragraph, and Tock's Lupi & Iris and Dark Room listings.

## 3. Consolidated verification matrix

`matrix.md` (and `matrix.json`): event, Agent 1/2/3 result, primary source, count of additional sources, discrepancies, resolution, final status, verification timestamp. `overrides.json` holds every editor resolution with its reasoning. Three agents reading the same page counts as one source; source diversity is tracked in `source_count` per row.

## 4. Excluded events and reasons

- **RED (4):** Four Points North Shore "Annual New Year's Gala 2026" (copy says "hello to 2026"; year unresolved); Five O'Clock Steakhouse (posted NYE hours 3-8 p.m. contradict its own 8:30-10:30 p.m. jazz listing); ComedySportz NYE (both shows sold out); Waukesha Elks "Masquerade Ball" (the lodge's own site lists Dec. 31 as a members-and-guests fundraiser dinner).
- **Triage exclusions (92):** see `excluded-at-triage.json`. Main reasons: Dec. 29 events (today), outside the ~45-minute radius (Lake Geneva, Delavan, Fontana, Sheboygan, Kohler-Andrae, Mauthe Lake, Horicon, Sunburst), restaurants with only regular hours and no holiday statement (Real Chili, Pizza Shuttle, Vanguard, Wicked Hop, Sobelman's, Blue's Egg, Beerline, Jackson's, Riley's, Mader's, Uncle Wolfie's, Honeypie, DanDan, Movida brunch, Indeed, Public Market), attractions that ended before the window (Candy Cane Lane, Enchantment in the Park, Christmas in the Ward), unconfirmed or stale (La Merenda, Harley-Davidson Museum hours, Pabst Mansion, Miller/Pabst tours, malls, Yoga Fest, Everyday Bliss, AWELL, Racine Holiday Mile, Boerner), non-events (TV bowl games, "no home game" records, closures used only in the FAQ), and listings that could not describe what a ticket buys (Countdown Crawl with all venues TBA, the NewYearsWow cover-waiver resale at Mo's).
- **YELLOW not published (45, see section 5):** events the agents could not confirm from a primary source, or with a material conflict.

## 5. Events requiring manual confirmation (with public contacts where found)

| Event | Issue | Contact |
|---|---|---|
| The VIG, NYE | Only VISIT Milwaukee lists it; no venue site, price or ticket link | VISIT listing only |
| Seafood Shack Southside NYE | Single Eventbrite source; per-table pricing; 4 a.m. end time | Eventbrite organizer Ray Calloway |
| Mana Tap, Wauwatosa | Listing ends 11:30 p.m. yet promises a midnight toast | Eventbrite organizer |
| American Legion Post 449 gala, Brookfield | $75/$135 per the band's site, "advance tickets required" but no way to buy posted | 22ndstreethornband.com |
| High Dive NYE (3ManyDJs) | Aggregator only; venue domain lapsed | Venue Instagram |
| Bryant's Cocktail Lounge NYE | Venue pages conflict (open 5 vs 7 p.m.; cover from 8 vs 10 p.m.; $100 package) | (414) 383-2620 |
| Upper Bar NYE | Venue lists Dec. 31 4 p.m.-close with no details | (414) 522-6115 |
| Mo's Irish Pub downtown karaoke | Eventbrite shows no date; Mo's calendar shows nothing Dec. 31 | Mo's |
| PubCrawls.com and Nasstive bar crawls | Participating bars not published; "10+ venues" claim is "6+" on the listing | Organizers |
| Birch; EsterEv; Saffron; MOXIE; Nadi Plates; Bridgewater; The Edison; Onesto; Smoke Shack | No NYE menu or holiday statement on the restaurant's own site; several trace to 2023/2025 coverage | Birch (414) 323-7372; EsterEv (414) 312-8606; Saffron (414) 539-4980; Bridgewater (414) 299-6556; Edison (414) 279-7022; Onesto (414) 308-1600; Smoke Shack (414) 431-1119 |
| Amilinda NYE menu | The only descriptions are from Dec. 2025 | amilinda.com / OpenTable |
| Braise four-course NYE | Found only in the venue's calendar feed (Dec. 30-31, 5-9 p.m.); no price | (414) 212-8843 |
| Miramar Theatre NYE | Ticket link 404; venue site down | Venue |
| Back Alley Warehouse five-band bill | Aggregator only | Venue Instagram |
| Club Timbuktu Jan. 1 party | User-posted aggregator listing only | Venue |
| Marquette women vs. Seton Hall, Jan. 3 | Game confirmed; tip time (2 or 3 p.m. CT) not readable | gomarquette.com |
| Kid Boogie Down at Bavarian Bierhaus | Organizer site blocked; Betty Brinn lists Kid Boogie Down at its own event the same day | kidboogiedown.com |
| The Yard, Oak Creek pajama party | No date, hours or price on the page | the-yard.com |
| Three Lions Pub 6 p.m. countdown | No 2026 evidence; only a 2018 listing | (414) 763-6992 |
| Wehr Winter Walk | Registration closed Dec. 29 | (414) 425-8550 |
| UEC Washington Park fairy-door drop-in | Calendar says free drop-in; event page says sold out / past | (414) 344-5460 |
| North Shore Library and Brown Deer Library "Noon Year's Eve Eve" (Dec. 30) | Times not readable; North Shore is in Bayside, not Glendale | (414) 351-3461; (414) 357-0106 |
| Cool Fool Kite Festival, Jan. 1 | Single Travel Wisconsin listing; organizer site stale | Gift of Wings (414) 273-5483 |
| Kenosha polar bear swim; Racine Dash and Splash | Third-party only / 2022 page; Kenosha often cancels | Day-of only |
| Riveredge OWBC excursion | Members' club outing, meets in Port Washington, RSVP was due Dec. 28 | Not a public walk-up |
| LuLu Café NYD brunch | Undated banner | (414) 294-5858 |
| La Cage NYD brunch and crawl | No times or price | lacage.club |
| Waxed Vinyl, Maddy's (Waukesha); 3 Acres Casino Royale (Racine); The Marianne masquerade (Kenosha) | CVB/aggregator listings only; venue sites unreachable; Kenosha tiers conflict | Venues |
| Hotel NYE overnight packages | None found with a price; Blu sold out | Hotels |

## 6. Technical QA

- `npx next build` passes (CI guard OK). Page bundle 67 kB first-load JS for the route; rendered HTML about 1 MB because 82 Event JSON-LD blocks and 135 listings are server-rendered (crawlable).
- Rendered HTML checks: one `<h1>`, one `<main>`, canonical correct, OG image 1200x630 PNG present, Article + ItemList + FAQPage + BreadcrumbList + 82 Event JSON-LD blocks all parse; every Event has name, startDate and a street address.
- Filters tested in a real browser: date tabs, chips and neighborhood combine with AND logic (e.g., New Year's Day 42 → + Free 11 → + Family-friendly 10), the live count updates, Reset returns to 135 with only "All dates" pressed. No console errors.
- Jump links target section ids with scroll margin under the sticky nav; sections hide when filters empty them.
- Sold-out listings sort to the bottom of their section and carry a "Sold out" status.
- Outbound links: `node scripts/check-nye-links.mjs` checked 314 URLs; 234 clean, 5 hard failures all from bot-blocking (Ticketmaster 901 on the Prep Showcase buy page, Toast/LineLeap/zoo webstore 403, Pettit non-www 403, now pointed at www), and 75 keyword flags that are ticket-tier labels or generic page text, reviewed and left. Report: `qa/link-check-2026-12-29.txt`.
- Accessibility: axe-core 4.10 (WCAG 2.0/2.1 A+AA) in the browser found one violation type, contrast on the two sold-out cards caused by a 0.82 opacity; removed. Remaining "incomplete" items are text on gradients, which axe cannot evaluate and which use the site's established tokens. All controls are native buttons, links and a labelled select; `aria-pressed`, `aria-live` and `role="status"` are set.
- Screenshots at 375, 390, 430, 768, 1024 and 1440 px for both this page and the Christmas pop-up guide: `qa/screenshots/`. Layout, type, numerals, section headers, FAQ and CTA blocks match the pop-up guide; no horizontal overflow at 375.
- Timezones: all times are Central as posted by organizers; ISO times in schema carry `-06:00`; overnight events carry `endDate` of Jan. 1.
- Existing site: only `pages/new-years-eve-milwaukee.js` (rewritten at the same URL), new `lib/nye2027.js`, `public/images/new-years-eve-milwaukee-og.png`, the sitemap `lastmod`, and the new `scripts/check-nye-links.mjs` changed. The Christmas pop-up guide is untouched.
- No images are used in listings, matching the pop-up guide's text-first format; see section 10.

## 7. SEO summary

- URL kept at `/new-years-eve-milwaukee` (indexed since Nov. 2); `datePublished` 2026-11-02, `dateModified` 2026-12-29; sitemap `lastmod` updated.
- Title: "New Year's Eve Milwaukee 2026: 135 Verified Parties, Dinners & Jan. 1 Plans" (count stays in sync with the data). Meta description, OG and Twitter tags, canonical, breadcrumb (Home › Events & Seasonal › New Year's Eve) all set; H1 is the requested headline with the Damion "Milwaukee" accent; H2 per section, H3 per listing, no skipped levels.
- Structured data: Article (speakable FAQ), ItemList (135), FAQPage (12 Q&As drawn only from verified facts), BreadcrumbList, and Event markup for 82 listings with confirmed date/time/address/URL, `eventStatus` scheduled, offers only where a price is confirmed, `SoldOut` availability where applicable. Restaurants and attractions with hours but no event time deliberately carry no Event markup.
- Keywords covered in H1/H2/intro/FAQ: New Year's Eve Milwaukee 2026, Milwaukee NYE parties, free NYE Milwaukee, family-friendly, fireworks, rooftop, dinner, New Year's Day Milwaukee 2027, Polar Bear Plunge 2027, Noon Year's Eve, brunch, what is open New Year's Day.
- Internal links: Christmas pop-up bars, winter guide, brunch, rooftop bars, nightlife, ice skating, late-night food, hotels, plus RelatedGuides taxonomy block and footer.

## 8. Analytics

Existing `trackEvent` fan-out (Vercel Analytics, Clarity, GA4 when configured). New event names: `nye_tickets_click`, `nye_reservation_click`, `nye_details_click`, `nye_directions_click`, `nye_menu_click`, `nye_learn_click`, `nye_waitlist_click`, `nye_filter_change`, `nye_date_tab`, `nye_filter_reset`, `nye_section_nav`, `nye_top_pick_click`, `nye_practical_click`, `nye_share`, `nye_newsletter_cta`. No new providers.

## 9. Update process (Dec. 30 a.m., Dec. 31 a.m. and p.m., Jan. 1 a.m.)

1. `node scripts/check-nye-links.mjs` and read any new flags.
2. Re-open the ticket pages of items tagged `tickets-available`; update `tags` (`sold-out`), `price`, `statusLabel`, `UPDATED`/`UPDATED_LABEL`/`VERIFIED_AT_LABEL` in `lib/nye2027.js`.
3. Refresh the NWS line in `PRACTICAL`.
4. After midnight Jan. 1: set the default `tab` state to `"nyd"` in the page (one-line change) so New Year's Day listings lead; NYE listings remain.
No automated monitor is configured; these are manual passes.

## 10. Images

The pop-up guide, used as the design reference, has no listing images and no hero photo; this page follows it (masthead gradient, numerals, type). No copyrighted venue or publication imagery was downloaded. If the owner wants photos later, the listings that would benefit most are the Deer District fireworks, Bradford Beach, the Pettit oval and the Domes, all of which Discover Milwaukee has shot before; the OG image is an on-brand render.

## 11. Files created or modified

- `pages/new-years-eve-milwaukee.js` (rewritten), `lib/nye2027.js` (new), `public/images/new-years-eve-milwaukee-og.png` (new), `public/sitemap.xml` (lastmod), `scripts/check-nye-links.mjs` (new).
- `research/nye-2027/`: README, this report, discovery files and notes, candidates and triage outputs, packets, the 12 verification reports, matrix, overrides, QA screenshots and link report, tools.

## 12. Dec. 30 morning recheck (before publishing)
- Link checker re-run (`qa/link-check-2026-12-30.txt`): no listing-level failures beyond bot blocking; one data error found and fixed (the Oak Barrel New Year's Day brunch pointed at a mistyped Eventbrite id; corrected to the live listing 2005478996665), and the two Cactus Club Jan. 2-3 VenuePilot links were missing their hash suffixes (fixed from the venue's own page).
- Real-browser availability recheck: SafeHouse, Oak Barrel open bar, Outsider, Brass Monkey, Clifford's, 5 Points, Argo kids' countdown, Chef Pam's and Betty Brinn (240 left at 9 a.m.) all still on sale; Gatsby GA still open; Hyatt GA still sold out with tickets from $59.55; Iron Horse still sold out; Deer District page still says 7:30 p.m.; Spafford on sale.
- `UPDATED` bumped to 2026-12-30.
