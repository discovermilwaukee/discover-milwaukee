# Agent 1 (Official Source Verification) - Batch 2 Report

Verified: 2026-12-29, approx. 22:15-22:50 CST. Output: `verification/agent1/batch-2.json` (50 items).

## Results

| Result | Count |
|---|---|
| CONFIRMED | 31 |
| PARTIAL | 8 |
| NOT_CONFIRMED | 11 |
| CONTRADICTED / NOT_HAPPENING / OUT_OF_SCOPE | 0 |

## Method

- Read only `packets/batch-2.json`. For each item, fetched the supplied starting URLs with WebFetch, then navigated the official site myself (home, events/happenings, menu or menu PDF, hours/location, holiday-hours and reservation pages) to confirm or correct the pointers.
- Primary sources only for confirmation: venue/organizer/team/arena/restaurant sites. Ticketing pages (Tock, Tempo, TicketWeb, Etix, Eventbrite, OpenTable, Resy) were used only as a secondary check and are labeled as such in each item's `sources[].note`. Where the ticketing page is *run by the organizer/venue itself* (The Cooperage's and Freight 38's Eventbrite listings, Chef Pam's own booking site, ComedySportz's Tempo pages), I treated it as the organizer's official listing and said so.
- Year confirmation recorded exactly as shown: printed year, URL slug, image filename, weekday-date match, or asset-upload timestamp. Nothing was inferred from silence (no "free", "family-friendly", end times or holiday hours unless stated).
- Cassis menu PDF: WebFetch could not read it; I saved the bytes and decompressed the content streams locally (zlib + text operators) to recover course names. The PDF contains no date or price; the $110 price is from the web page.
- No purchases, registrations, reservations or personal data entered.

## Tool limitations encountered

- **WebSearch: unavailable for the entire run.** The session-wide search budget was already exhausted when I started (all 4 of my search attempts returned the budget notice). Everything below was done with WebFetch alone. Items with no usable starting URL (MOXIE) could therefore not be located.
- WebFetch summarizes pages through a small model and does not execute JavaScript, so client-rendered sites (Braise events, Resy, Laughing Tap show detail buttons, Rep performance instances, Wave schedule widget) returned shells.
- Binary PDF handled manually (see Method); `pdftotext`/`pypdf` not installed locally.

## Blocked / unreachable sites

| Site | Symptom | Affected item |
|---|---|---|
| avlimke.com (root, /events, www) | Served only a tracking pixel + privacy link | Avli buffet |
| themiramartheatre.com | HTTP 503 (3 attempts) | Miramar NYE |
| eventbrite.com/e/...2008130527465 | HTTP 404 | Miramar NYE (possible removal) |
| exploretock.com (Diplomat, Nadi Plates) | HTTP 403 | Diplomat, Nadi Plates |
| axs.com (Spafford Dec 31) | HTTP 403 | Spafford prices/age |
| opentable.com (Il Cervo availability, Amilinda) | Timeout (60s) x3 | Il Cervo price/availability |
| www.edisonmke.com | TLS handshake failure (non-www worked) | Edison |
| resy.com (Braise, Tofte's event) | JS shell, no content | Braise; Tofte's availability |
| uwmpantherarena.com | Connection refused | Admirals/Wave arena address (taken from Wave's event page) |
| freight38.com / www | DNS not found | Noche Latina venue site |
| backalleywarehouse.com | DNS not found | Back Alley Warehouse |
| moxiewfb.com, moxiefoodanddrink.com (guesses) | DNS not found | MOXIE (no starting URLs given) |
| milwaukeerep.com/events/ | 404; /instances and /tickets/calendar rendered empty | Rep Dec 31 performance |

## Items not confirmed and why

1. **Sanford five-course prix fixe** - official site only says "open on New Year's Eve", reservations open Nov 29 (undated); no NYE menu/price anywhere on the site.
2. **Saffron three-course prix fixe** - no NYE content on saffronmke.com.
3. **Braise four-course prix fixe** - events page is a JS shell; reservations page has no NYE text.
4. **MOXIE four-course** - no starting URLs, no search; domain guesses failed. Marked "not reached".
5. **Avli buffet** - site unreadable (bot gate).
6. **Bridgewater, Edison, Onesto, Smoke Shack specials** - Bensons-group sites have no NYE text at all (only Jan 2027 dinners and regular hours). Smoke Shack's "$25 smoked turkey dinner" is not on the site; the only $25 item is the regular two-meat combo.
7. **Nadi Plates** - no NYE on site/calendar; Tock 403.
8. **Miramar NYE** - venue 503, Eventbrite 404.

PARTIAL items: Il Cervo (no price; year only via slug), Amilinda (undated IG embed), Diplomat (Tock blocked), Pasta Tree (open 4-9 PM confirmed, no "specials" posted), Cassis (undated page; menu posted Dec 2026 per asset timestamp), Laughing Tap (no time/price/link rendered), Rep (run dates only), Back Alley Warehouse (aggregator only).

## Things that looked like last year's event or stale

- **Mason Street Grill** specials page footer reads (c) 2025 although the NYE block says "Thursday, December 31" (matches 2026). Treat as current but flag.
- **Il Cervo** NYE page prints "December 31" with no year; only the slug says 2026. Content could be recycled.
- **Mad Planet** Brew City Boogie Bash URL slug contains `2023/12/30` while the page displays Saturday, January 2, 2027 (recycled listing; displayed date is current).
- **Amilinda** - the Instagram post embedded on the homepage is undated; could be a prior year.
- **Greg Warren (Improv)** - the official improv.com pages print no year; TicketWeb prints 2026. improv.com's banner reads "NYE - Jan 2" (label/date mismatch).

## Notable corrections / contradictions worth the editor's attention

- **Five O'Clock Steakhouse**: posted NYE hours 3:00-8:00 PM, but the events page lists J Ryan Trio live jazz 8:30-10:30 pm on Thu Dec 31, 2026 - after the posted close. One is stale.
- **ComedySportz**: official events page dates both shows Dec 31, 2026. Tempo listing marks only the 8 PM Early Bird sold out ($50 + $2.25); the direct 10:30 PM event page also displayed a "Sold out" label in one fetch. Ticketing agent should re-check 10:30 PM availability before publishing "available".
- **Harlem Globetrotters**: two games on Dec 31, 2026 (12:00 PM and 5:00 PM), not only noon.
- **Holiday Face-Off**: Dec 30 doors 3 PM, third-place game 4:00 PM, championship follows (Wisconsin always in the second game); the embedded Ticketmaster widget shows semifinal matchups on the wrong day.
- **Joey Gerard's** page title says "Greenfield"; address is Greendale. Bartolotta pages print no ZIP for Greendale, Brookfield or Mequon locations.
- **Relish Supper Club**: confirmed Thursday Dec 31, 2026, open 3 PM, hours 3-9 PM, live music Greg Rogalinski 5-8 PM; no price or menu published.
- **MOVIDA**: "NYE 2026 Unlimited Tapas Dinner" 6-10 PM confirmed, plus a Dollar Tapas happy hour 3-6 PM; the NYE price is not stated (regular unlimited tapas is $49 with a 75-minute limit - do not assume it applies).
- **Tofte's Table**: $175 pp includes dinner, pairings and gratuity; arrival 5:45, dinner 6:00-9:30; 21+; nonrefundable; address 331 Riverfront Street, Waukesha 53189.
- **Chef Pam's**: $85 + $5.10 fee; doors 6:30, show 7:00, ends ~9:30; 18+; complimentary champagne toast; cash bar.
- **La Gozadera**: the s.gy link is just a redirect to the Cooperage-run Eventbrite page; $15/$20, 8 PM-2:30 AM, 21+.
- **Admirals**: Dec 30 vs Chicago 6:30 pm; cowbells to first 5,000 (Potawatomi); Princess Night confirmed on promotions page. The Dec 31 Admirals game is away (Grand Rapids).
