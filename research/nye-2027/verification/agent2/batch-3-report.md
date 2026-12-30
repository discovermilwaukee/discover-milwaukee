# Agent 2 (Ticketing & Transaction Verification) - Batch 3 Report

Verified: Tuesday, December 29, 2026, approx. 14:00-15:00 CT. 50 items. Output: `batch-3.json` (same directory).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 23 |
| PARTIAL | 19 |
| NOT_CONFIRMED | 8 |
| CONTRADICTED / NOT_HAPPENING / OUT_OF_SCOPE | 0 |

## Method

- Read only `packets/batch-3.json`; no other research folder files consulted.
- For each item, fetched the live ticketing/registration page (Eventbrite, Eventbrite destination API JSON, Ticketmaster, Fevo, ROLLER, Tock, Toast, Bond Sports, Peek, RunSignup, RaceEntry, LibCal JSON feed, MPM ticketapp, Etix, DNR event pages) plus the organizer's official page, then cross-checked date/year, venue, price tiers, availability, refund and age terms.
- Where the primary ticket page was blocked, tried alternate URL forms (API endpoints, embed/mobile/arena/league pages, ESPN schedule pages, county/venue sub-pages). Recorded each attempt in `sources`.
- WebSearch was available for one query only; the shared session budget (200 calls) was exhausted at the start of my second search batch. All subsequent verification used WebFetch on guessed/linked URLs only. No tickets were purchased, no forms submitted, no accounts created.

## Platforms that blocked me

| Platform / host | Response | Items affected |
|---|---|---|
| ticketmaster.com event pages | HTTP 401 | Bucks x2, Admirals, Marquette WBB |
| am.ticketmaster.com/bucks/buy | HTTP 901 | Deer District Prep Showcase |
| am.ticketmaster.com/marquette | Login landing page only | Marquette WBB |
| seatgeek.com | HTTP 403 | Bucks (fallback attempt) |
| site.api.espn.com | HTTP 403 (espn.com HTML pages worked) | Bucks, Marquette |
| tickets.milwaukeezoo.org (webstore) | HTTP 403 | Wild Lights Zoo Year's Eve |
| exploretock.com | HTTP 403 | Swedish New Year (sold-out status taken from Lakefront's own page) |
| toast.app | HTTP 403 | Cafe Hollander Noon Year's Eve |
| kidboogiedown.com | HTTP 403 | Kid Boogie Down Noon Year's Eve |
| threelionspub.com (www and bare) | HTTP 403 | British New Year Countdown |
| ecom.roller.app | JavaScript-only ("Checkout") | Betty Brinn NYE at Noon |
| gofevo.com | JavaScript-only (React spinner); event page did give date/venue/promos | Admirals |
| bondsports.co | JavaScript-only ("Loading...") | The Yard Pajama Party |
| book.peek.com | JavaScript-only | HighWater Polar Plunge |
| gomarquette.com (schedule, tickets, facility pages) | Title only (JS) | Marquette WBB |
| nba.com/bucks (schedule, tickets) | JS-only | Bucks x2 |
| etix.com MAM admission | Empty body | Milwaukee Art Museum |
| menomoneefallslibrary.libcal.com calendar views | JS-only, but `/ajax/calendar/list` JSON feed worked | Menomonee Falls library |
| county.milwaukee.gov Slice-of-Ice (7 URL variants) | HTTP 404 | Slice of Ice |
| northshorelibrary.org event pages | Navigation only / 404 | North Shore Library |
| browndeerpubliclibrary.org calendar | No listings / 404 | Brown Deer Library |
| clubtimbuktu.com, milwaukeepolarbearclub.com, browndeer.librarycalendar.com | DNS not found | Club Timbuktu (venue side), Milwaukee Polar Bear Plunge, Brown Deer |

## Items with no ticketing/registration page found

- Irish NYE with Paddygrass (Explorium): not in the brewpub's ticket store; no cover printed; optional Toast table reservations (parties up to 6).
- Deer District fireworks: free, no registration mentioned.
- New Year's Eve at the Hoan: no tickets; "free" not stated; packet's viewing locations not on the page.
- NYE Sobriety Pow Wow: Wix event page; admission not stated; "2nd Annual" wording absent.
- Cathedral Masses: worship, free.
- Holiday Lights Festival: displays unticketed; Jingle Bus ($8) ended Dec 27.
- Domes: door sales only ("Admission tickets are not available online").
- Pettit: walk-up only; Jan 1, 2027 session 12-10 PM confirmed.
- Pulaski Pool: pay at door; $3 December open-swim special.
- Pewaukee, Delafield, Menomonee Falls libraries: no registration.
- Cool Fool Kite Festival: free (Travel Wisconsin listing; organizer pages have no text).
- Gentlemen of Shorewood plunge: optional commitment form; $5 Chili Passport donation.
- Kenosha plunge: AllEvents only; no fee listed.
- Six DNR First Day Hikes: no registration; vehicle admission applies except Havenwoods (sticker not required). Harrington Beach page explicitly says "Park admission is required." Lapham Peak says hikes free, sticker/day pass required. Sticker prices (DNR): WI daily $13 (65+ $3), out-of-state daily $16.
- Milwaukee Polar Bear Plunge (Bradford Beach): no starting URL, no search available; NOT reached with any source.
- Slice of Ice, North Shore Library, Brown Deer Library, Three Lions, Cafe Hollander, Kid Boogie Down: no readable page.

## Items that looked like last year's (or older) listings

- **Racine Dash and Splash 5K** (`5kevents.raceentry.com/splash-and-dash-5k/race-information`): page is dated **January 1, 2022**; the organizer's RaceEntry list shows only a "Holiday Mile" in Racine on Jan 1, 2027, and the 2027 register URL returns 404. Treat the 2027 edition as unverified.
- **Urban Ecology Center Fairy Door**: event page shows "This date has passed" and a "Sold out" label even though Dec 30, 2026 is tomorrow, while the calendar says free drop-in "Just show up." Flagged as ambiguous, not stale.
- **Discovery World** calendar description reads "Sunday, January 3, 2026 CLOSED" under an "OPEN Holiday Break Dec 26, 2026 - Jan 3, 2027" title (likely a year typo). Banner says open 9-4 Dec 28-Jan 3.
- No 2025-dated listings were found among the Eventbrite, RunSignup, DNR, or library pages; all carried 2026/2027 dates.

## Notable transactional findings

- **Swedish New Year (Lakefront) is SOLD OUT** ($60 adv / $75 door / $25 kids); email waitlist only.
- **MPM preorder tickets Dec 30-Jan 2 are sold out**; walk-up admission still sold ($25 adult; $2 off county residents); last day Sunday Jan 3.
- **Daft Disko** $16.26-$24.97, on sale, sales end Dec 31 23:30, 21+, no refunds. **Argo kids countdown** $10.59-$15.89, sales end Dec 31 16:00, all ages, under 2 free.
- **Betty Brinn NYE at Noon** $15 members / $20 non-members; event ticket required; "This event will sell out."
- **Wehr Winter Walk** registration deadline is effectively today (two days before Dec 31); $12 / $10 resident / $7 member + $5 parking for non-members.
- **RunSignup races**: both price-increase deadlines are tonight (Dec 29, 11:59 pm CST). Noon Year's Eve $40 (Kiddos 1K free, registration required, closes Dec 31 10:30 am); Run Into the New Year $45 (Estabrook Park not printed on the race page).
- **Bucks**: ESPN shows "tickets as low as" $63 (Jan 1 vs PHI, 7 PM CT) and $23 (Jan 3 vs CHA, 4:30 PM CT); Ticketmaster blocked, so no primary tiers.
- **Deer District Prep Showcase**: only the $10 student (18 and under) tier is visible; adult price unknown.
- **Admirals Jan 2**: hat giveaway to first 4,500, Pat McCurdy confirmed; prices not readable (Fevo).
- **Menomonee Falls**: event exists but is titled "Noon Year's Eve Party In-Person" (11:00-12:30, countdown at noon), not "Family New Year's Eve."
- **North Shore Library** site lists its address as 711 Grace Street, Bayside (packet says Glendale).
- **Holiday Lights Festival** start date differs between sources (Nov 19 vs Nov 20); end date Jan 1, 2027 agrees.
