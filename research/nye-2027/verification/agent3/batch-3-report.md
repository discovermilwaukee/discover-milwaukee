# Agent 3 - Batch 3 verification report (social/recency/contradiction)

Verified: Tuesday 2026-12-29, roughly 14:40-15:30 CT. Output: `batch-3.json` (50 items).

## Method
- Opened every starting URL with WebFetch, then hunted for the most recent official communication and for contradicting evidence: venue/organizer pages, Dec 2026 roundups (Milwaukee Magazine "Close Out 2026" published 2026-12-28; VISIT Milwaukee "2026 NYE / 2027 NYD" blog published 2026-12-17; North Shore Family Adventures plunge guide updated 2026-12-29), Fox6, Urban Milwaukee, Milwaukee NNS, WUWM, Kenosha.com, Shepherd Express, allevents, ESPN/Fiserv Forum schedules.
- Only page content counts; search snippets were not used as evidence. Syndicated press releases were counted as one originating source.
- No purchases, registrations, logins or form entries were made.

## Tooling limits
- WebSearch: the session-wide 200-call budget was exhausted after my 14th search (items 1-14 of the search plan). Everything after that is WebFetch-only; the four library items and some price checks suffered most.
- Blocked / unrenderable for WebFetch (403, 401, 404, JS-only or DNS): Facebook, Instagram, Ticketmaster (401), Tock (403), Toast (403), Roller checkout (JS), Peek booking (JS), zoo ticket store (403), kidboogiedown.com (403), threelionspub.com (403; /events 404), mkewithkids.com (403), milwaukeerecord.com (403), nba.com/bucks/schedule (empty), gomarquette.com and shupirates.com schedules (empty), bigeast.com (500), county.milwaukee.gov Slice of Ice page (404 at every variant), DNR First Day Hikes landing page (404), Menomonee Falls LibCal (JS), North Shore Library event pages (404/empty), clubtimbuktu.com (no DNS), splashanddashracine.com (refused), dashandsplash5k.run (no DNS), racineyachtclub.com (parked/for sale), deerdistrict.com/events (did not load).

## Counts
- result: CONFIRMED 32, PARTIAL 13, NOT_CONFIRMED 5, CONTRADICTED 0, NOT_HAPPENING 0, OUT_OF_SCOPE 0
- status: happening_as_described 42, sold_out 1 (Lakefront Swedish New Year), changed 1 (Sobriety Pow Wow venue/hours), unverifiable 6 (Club Timbuktu, Three Lions 6 pm countdown, North Shore Library, Brown Deer Library, Menomonee Falls Library, Racine Dash and Splash)

## Material contradictions
1. Lakefront Brewery Swedish New Year is SOLD OUT (venue page; waitlist by email). Press release (12/7) and roundups still read as on sale.
2. Deer District NYE fireworks time: 2026 presenter page and VISIT Milwaukee say 7:30 p.m. Fiserv Forum's fireworks page is a 2023 page (8:30 p.m.); Fox6 2023 (8:30) and Fox6/Urban Milwaukee 2024 (8:00) are stale. Launch site for 2026 unconfirmed.
3. NYE Sobriety Pow Wow moved: 2026 edition is at Indian Community School, 10405 W. St. Martins Rd, Franklin, 5:00 PM-12:30 AM (feast 5, Grand Entry 7). Every news article found (MJS 12/22/25, NNS 12/29/25, WUWM 1/8/26, TMJ4) describes the 2025 edition at Tthigwe Gym, 3232 W. Kilbourn, 4 PM-1 AM. 2026 admission not stated (2025 was free).
4. Milwaukee Public Museum: online presale tickets for Dec 30-Jan 2 are sold out; walk-up only with waits. Last day Jan 3 2027 confirmed.
5. Three Lions Pub "British New Year countdown at 6 p.m.": no 2026 evidence anywhere. The only Three Lions NYE listing found (Shepherd Express "NYE Dance Party w/Mixtape") was posted in 2018. Not in Milwaukee Mag, VISIT MKE or allevents 2026 lists. A 6 pm Irish/British countdown listing exists for Pub Thirty-Two, a different venue.
6. North Shore Library is at 711 Grace St, Suite 112, Bayside (not Glendale as the packet says). Program on 12-30 is promoted on the homepage but time/age not retrievable.
7. Racine Dash and Splash: no 2027 edition found; registration page still shows the 2022 race; all official domains are dead; the Dec 29 2026 plunge guide says 2027 unconfirmed. Recommend dropping.
8. Kenosha Polar Bear Swim: Jan 1 2027 11 am listing exists (allevents + plunge guide) but the event was canceled 4 of 5 years through 2022 for conditions; publish with a day-of caveat. Note diverdans.com is an unrelated California shop.

## Wrong-year traps found
- Fiserv Forum "New Year's Eve Fireworks Show" page = Dec 31 2023 (8:30 p.m.).
- Fox6 cheer-district fireworks article = Dec 6 2023; Fox6 and Urban Milwaukee release = Dec 27 2024 (8 p.m.).
- Shepherd Express Three Lions "NYE Dance Party w/Mixtape" = posted Dec 7 2018.
- UWM Celtic Studies Paddygrass/Explorium listing = Dec 31 2025 (5-10:30 PM; 2026 is 5-8 PM).
- Pow Wow coverage (MJS/Yahoo, NNS, WUWM, TMJ4) = 2025 edition at a different venue.
- Milwaukee Magazine "Things to Do on NYE" = Dec 30 2024 (placed Run Into the New Year at Estabrook 7-9 a.m.; 2026 pages say 9 a.m., Shorewood 53211 only).
- raceentry Dash and Splash page = Jan 1 2022; Patch Racine article = Dec 2017.
- City of Milwaukee holidays page has stale 2025-26 Kwanzaa dates beside 2026-27 festival dates.
- Discovery World calendar typo "Sunday, January 3, 2026 CLOSED" inside a 2026-27 holiday listing.
- Zoo ZYE page prints no year (but the events index dates it Dec 31 2026).

## Other notable findings
- Bucks: Jan 1 vs PHI 7:00 PM CT and Jan 3 vs CHA 4:30 PM CT (Fiserv Forum + ESPN). Marquette WBB vs Seton Hall Jan 3 shows 3:00 PM on ESPN (likely ET = 2:00 PM CT); gomarquette.com would not render, confirm before publishing.
- Admirals Jan 2 6:00 pm vs Grand Rapids with winter hats (first 4,500) and Pat McCurdy confirmed on the team promotions page; January schedule page did not load.
- Betty Brinn: museum page credits Kid Boogie Down, Milwaukee Mag credits DJ Shawna; page also calls the event "Bubble Bash" in one place. Live inventory unknown; "will sell out" warning.
- Slice of Ice holiday hours 10 a.m.-11 p.m. Dec 26-Jan 2 (Fox6, "pending confirmation") vs Dec 26-Jan 6 (Urban Milwaukee); Dec 31/Jan 1 inside both. County page 404.
- Pettit: Jan 1 2027 public skate 12-10 PM confirmed on schedule list. Domes: Dec 31 and Jan 1 9-4. MAM: Dec 31 10-3, Jan 1 closed. Pulaski pool: Dec 30 2-4:45, Dec 31 1-3, Jan 1 closed.
- Frosty Free Week ends Dec 30 (not Dec 31). Bonus: Zoo Family Free Day Sat Jan 2 2027.
- Wehr Winter Walk requires registration two days ahead (deadline today). Noon Year's Eve Run (Oconomowoc) and Run Into the New Year both raise prices after tonight.
- Milwaukee Holiday Lights Festival runs through Jan 1 2027; Jingle Bus ended Dec 27.
- HighWater plunge prices ($15 kids / $30 adults, no day-of registration) come only from the Dec 29 2026 secondary guide; venue page confirms times/registration but not price.
- Club Timbuktu Jan 1 party exists only on allevents (user "Tim", 18+, $12.51/$17.85); no venue site or reachable social.
