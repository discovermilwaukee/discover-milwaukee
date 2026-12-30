# NYE 2026 / NYD 2027 discovery notes: bars, breweries, cocktail/speakeasy, LGBTQ+, dance/DJ, unique experiences

Research date: Tuesday, December 29, 2026. Target: Thursday, Dec 31, 2026 (and Fri, Jan 1, 2027).
Output: `nye-bars-nightlife-unique.json` (43 candidates: 21 high / 13 medium / 9 low confidence).

## Tooling constraints hit
- WebSearch and WebFetch were live and used. The session-wide WebSearch budget (shared with sibling agents) ran out after ~16 searches; the remainder of the work was done with direct WebFetch of known venue/ticket URLs. Searches I could not run are listed under "Not searched" below.
- WebFetch returned 403 for: milwaukeerecord.com (recommended events Dec 28-Jan 3), onmilwaukee.com (NY guide), hamburgermarys.com, jacksamericanpub.com, threelionspub.com, redrocksaloon.com (both pages), ra.co, exploretock.com (Lakefront + Bryant's), tickets.lineleap.com, Eventbrite Bay View category page (blank). 503 for themiramartheatre.com (twice).
- Visit Milwaukee individual event pages (visitmilwaukee.org/event/...) render only the site template to a fetcher; I used the Visit Milwaukee Dec 17, 2026 blog roundup plus venunite/oazis mirrors of those listings instead.

## Searches run (WebSearch)
1. Milwaukee New Year's Eve 2026 bars parties guide (extended)
2. OnMilwaukee New Year's Eve 2026 parties Milwaukee
3. Milwaukee Record New Year's Eve 2026 shows parties
4. Shepherd Express New Year's Eve 2026 Milwaukee
5. eventbrite Milwaukee New Year's Eve 2026 December 31
6. Journal Sentinel New Year's Eve 2026 things to do Milwaukee
7. Milwaukee LGBTQ bar NYE 2026 (This Is It / La Cage / Hamburger Mary's / Walker's Pint / DIX / Fluid) (extended)
8. Milwaukee brewery taproom NYE 2026 (Third Space / Good City / Eagle Park / Component / 1840 / Broken Bat / City Lights / Gathering Place) (extended)
9. Milwaukee NYE 2026 axe throwing / bowling / arcade / escape room / Punch Bowl / Bowlero / AXE MKE / Up-Down / Landmark Lanes (extended)
10. Milwaukee NYE 2026 Water Street bars (Red Rock / Brothers / Jack's / Fire on Water / Trinity / Duke's / Rockabilly's / Drink Wisconsinbly / Old German Beer Hall) (extended)
11. "Red Rock'n NYE 2027" / Red Rock Saloon NYE 2026 tickets
12. Bryant's Cocktail Lounge NYE 2026 cover holiday punch
13. Bay View NYE 2026 (Cactus Club / Burnhearts / Boone & Crockett / Lost Whale / LuLu / Tigernite / Hi Hat / Mothership) (extended)
14-19. Riverwest bars; Walker's Point bars; drag/burlesque/silent disco/murder mystery/roller/sauna; suburbs (Tosa/West Allis/Shorewood/Cedarburg/Waukesha/Oak Creek/Franklin); milwaukeerecord.com NYE; Punch Bowl/Up-Down/Bowlero/Landmark/Kettle Range/North Ave Grill/Escape MKE/D&B -- all returned "budget used up" and were NOT performed.

## Discovery sources consulted (roundups/aggregators)
- Milwaukee Magazine "Close Out 2026 at These New Year's Eve Events" (pub. Dec 28, 2026) -- 12 events
- Milwaukee Journal Sentinel "Ready to ring in 2027? ..." (Cathy Kozlowicz, Dec 17, 2026, via Yahoo mirror) -- 24 events incl. suburbs
- Visit Milwaukee blog "2026 New Year's Eve and 2027 New Year's Day in Milwaukee" (Dec 17, 2026) -- large list
- WPR events calendar for 2026-12-31 (8 events statewide; 3 Milwaukee-area)
- allevents.in/milwaukee/new-year (25 listed events)
- venunite.com Milwaukee NYE (38 events)
- oazis.app Milwaukee New Year (102 events, partially truncated) -- yielded Brass Monkey, Thelma Carol, Back Alley Warehouse, Miramar lineup, POP Glitter Ball details, Theme Queens
- Eventbrite "nye bar" Milwaukee search page (20 events, page 1 of 49)
- Radio Milwaukee (88Nine) community calendar -- no NYE nightlife items surfaced
- Shepherd Express events RSS -- only a "Brew City Buzz Dec 26-30" item; the Dec 31 calendar is JS-rendered (City Spark) and not fetchable
- discover-milwaukee.com/new-years-eve-milwaukee (our own page, verified Nov 2, 2026) -- used only to cross-check; several of its "TBA" items are now confirmed (Lakefront, Outsider, Leather & Lace, bar crawls)
- Milwaukee Downtown BID "Celebrate NYE 2026" page -- content truncated; no usable listings
- Milwaukee Magazine "Milwaukee New Year's Eve: Where to Eat and What to Do" -- is the Dec 22, 2025 guide (covers NYE 2025); used only to know which venues to re-check

## Official pages that confirmed Dec 31, 2026 (year explicitly on page or ticket)
lakefrontbrewery.com (sold out), exploriumbrew.com, xrayarcade.com, Eventbrite SafeHouse, Eventbrite Oak Barrel, theironhorsehotel.com (12.31.26), cooperagemke.com/upcoming-events + Eventbrite La Gozadera, freight38.space (Noche Latina + Boiler Room), popwalkerspoint.com (Glitter Ball), lacage.club/events, woodysmke.com, cactusclubmilwaukee.com + venuepilot, Humanitix (Brass Monkey, Thelma Carol), barsandrecreation.com/nye2027.html (Amped, Slingshot, New Fashioned), bowlero.com NYE page, pubcrawls.com, mosirishpub.com/wauwatosa, mcgillycuddysmilwaukee.com/-events, dixmke.com (teaser), Eventbrite 5 Points, Eventbrite Outsider.

## Venue sites checked with NO NYE 2026 event found (as of Dec 29)
Third Space (homepage + /events 404; regular Thu 4-9pm), Eagle Park (only "Kooler Cantina" pop-up Dec 11-31), Good City (redirects to exploriumhospitality.com; nothing), Broken Bat ("No event found"), Gathering Place (holiday-hours image only), Component (see Dec 30 Polish New Year below), Black Husky (/events: next item Jan 5), Vennture (blank Square site), Enlightened (nothing), Indeed Milwaukee (nothing), Supermoon (nothing), Pilot Project MKE (nothing), Great Lakes Distillery (/events: Copper Still Society, Dry January Jan 2), Central Standard / Crafthouse & Kitchen (nothing), Twisted Path (nothing), Boone & Crockett (/upcoming-events shows only a 2025 'Twas the Nite pop-up), At Random (homepage has an "NYE" nav link but /nye is 404; closed New Year's Day), Landmark Lanes (homepage nothing; /moon-room-events 404), Up-Down MKE (nothing; 21+ regular hours 3pm-2am), AXE MKE (now inside NorthSouth Club, 230 Pittsburgh Ave; no NYE page -- and NorthSouth is NOT on the Bars & Rec NYE 2027 page this year), Nine Below (only a Jan 2, 2027 special 8pm session), Old German Beer Hall (/events: Jan 1 Jazz In Vivo 5:30-8:30pm; nothing Dec 31), Fluid (nothing on site; defers to Facebook), Walker's Pint (nothing), Agency cocktail lounge (/experiences "No results"; 2025's murder-mystery NYE not repeated as of now), The Lynq (no upcoming events; 30+ lounge), Upper Bar homepage (nothing; listing exists only via Visit Milwaukee), Star Bar (defers to Facebook), Mad Planet (empty), Escape MKE (empty page), Kettle Range (hours only, (c)2024 footer), Dave & Buster's Wauwatosa location page (links to national NYE site).

### Hours-only / adjacent items (not events)
- Lion's Tail Brewing Wauwatosa: "NYE Taproom Hours: 3-9PM" Dec 31, 2026 + Double Dub's food truck 3-8pm (lionstailbrewing.com). Not a party; could be a "where to pregame" mention.
- Component Brewing: "Countdown to the POLISH NEW YEAR!" listed Dec 30, 2026, 1-10pm, "Multiple Dates" (componentbrewing.com). Date is Dec 30 on the page; could not confirm whether it also runs Dec 31. Worth a call (Polish midnight = 5pm CT).
- Old German Beer Hall homepage has a "tickets going fast" link tied to a 21st-anniversary banner; unrelated to NYE as far as visible.

## Dead ends / broken domains
- thisisitbar.com -> 301 to otskyofficial.com (unrelated). This Is It! NYE 2026 unverified.
- highdivemke.com -> 301 to dinannonse.no (unrelated). High Dive NYE confirmed only via allevents/oazis/RA.
- popmke.com -> janespopcorn.com (wrong business; POP's real site is popwalkerspoint.com).
- citylightsbrewing.com -> redirects to an unrelated music blog (domain appears lost).
- Domains not resolving: vivariummke.com, 1840brewing.com, drinkwisconsinblypub.com, dukesonwater.com, bugsysmke.com, site1a.com, thenomadworldpub.com, thelostwhalemke.com, thelmacarol.com, heathavenmke.com (real domain is heathaven.co), kruzbar.com (cert mismatch).
- fireonwater.com and escapemke.com returned empty bodies. brothersbar.com/location/milwaukee 522.
- Facebook-only venues (not fetchable): Burnhearts, Mothership, Lost Whale, Fluid events, Star Bar events, Mad Planet events, Mo's Tosa events.

## Wrong-year / wrong-place / cancelled items found (do NOT publish)
- "Red Rock'n NYE 2026" -- https://happeningnext.com/event/red-rockn-nye-2026-eid1ef0kparnema -- dated Wed Dec 31, 2025 (Garrett Speer, $36.52-$105.61). No 2026 Red Rock listing located; McGillycuddy's 2026 ticket includes Red Rock access after midnight.
- "Tigernite w/ NO/NO" at LuLu Cafe & Bar -- https://shepherdexpress.com/events/tigernite-w-no-no/ -- dated Dec 26, 2017.
- "NYE Party!" Water Street Social Club -- https://www.waterstreetsocialclub.com/events/nye-party-kc58y -- Prairie du Sac, WI and Dec 31, 2025 (surfaced in a "Water Street" search).
- Bars & Recreation nye2026.html -- https://www.barsandrecreation.com/nye2026.html -- all booking links date=12/31/2025 (Amped $199/$299, NorthSouth axe $199/lane, Slingshot $199/bay, New Fashioned $10). Superseded by nye2027.html. The Journal Sentinel article links the old URL with a #TNF2026 anchor; use nye2027.html.
- Urban Milwaukee press release "Bars & Recreation Launches New (and NOON!) Year's Eve Packages" -- published Dec 2, 2025 (covers 2025).
- Milwaukee Magazine "milwaukee-new-years-eve-2026" -- published Dec 22, 2025; covers NYE 2025 (Agency murder mystery $155, Outsider $134.40, Lynq R&B NYE, Engine Co. No. 3/La Merenda $90, Bradley Symphony Center $108). None of these 2025 items were re-confirmed for 2026 except The Outsider (new free-GA format).
- OnMilwaukee "milwaukee-new-years-eve-events-2025" -- Dec 18, 2024 guide.
- Shepherd Express "Fluid NYE countdown w/ free champagne toast from 4pm" -- search snippet flagged ~364 days old (2025); not on fluidmke.com.
- Fox6 "New Year's Eve celebrations in Wisconsin welcome 2026 early" -- 2025 story.
- Radio Milwaukee "Celebrate New Year's Eve in Monarch" -- dated 2025 (a 2026 Monarch Lounge listing exists separately via Visit Milwaukee).
- Dave & Buster's Fever page feverup.com/m/503342 -- is "Breakfast with Santa" Dec 5, 2026, not NYE.
- Cruisin Karaoke Tour at Station 1846 (oazis, Dec 31 12-9:30pm, $41) -- a regular tour product, not a NYE event; excluded.
- Shaker's Cigar Bar ghost tours (oazis) -- regular tours, not NYE; excluded.
- Eventbrite "Artifakts at Miramar Theatre" 2008130527465 -- 404 (likely replaced by the venue's own ticketing).

## Items deliberately left to other slices (seen, not recorded here)
Potawatomi Casino Hotel (DJs at Rock & Brews/Bar 360/ElevenHundred/Sportsbook 9pm-1am; Royal Slush; Dream Dance), Saint Kate "NYE at The Bar" (3pm-2am, free, balloon drop), Blu at The Pfister, Gatsby MKE at Bradley Symphony Center ($157.24), Hyatt was kept because it is a DJ dance party; Vivarium Spafford NYE and Seven Lions/Stellar Spark at The Rave (concerts); Engine Co. No. 3/La Merenda, Transfer Pizzeria Martini Jazz Lounge, Five O'Clock Steakhouse, Brookfield American Legion Post 449 gala ($75), Clifford's Supper Club NYE Rock-N-Roll Dance Party Hales Corners ($44), Let It Be Waukesha ($15/$20, Scott Currier duo), 120 on Wisconsin Oconomowoc (Superfly), Blondiepop West Bend (Random Riot), Awesome Audrey's "Old People's NYE" at American Legion Bar 382 Menomonee Falls 4-9pm (restaurants/suburban/galas slices); The New Fashioned Noon Year's Eve + Family Night, Bavarian Bierhaus Kid Boogie Down, Argo "Countdown with Greece" 2-4:30pm, WhirlyBall Brookfield, Betty Brinn, Zoo Year's Eve (family slice); Sheraton Brookfield 45+ party (singles/45+ -- note for the singles category: $85-$95, 7pm-12:15am, Epic Events by Holly); Four Points North Shore gala; Seafood Shack Southside ($220-$265); Delaware House "Sacred Compass" ($127.76).

## Not searched (budget) -- recommended follow-ups for whoever has search left
- Riverwest: Company Brewing (site 404), Art Bar (403), Nomad, Falcon Bowl, Riverwest Public House, Bremen Cafe, Linneman's.
- Walker's Point: Site 1A, Bugsy's Back Alley Speakeasy, Blind Tiger, Hamburger Mary's (403), This Is It!, Kruz, Walker's Pint, Fluid -- check Instagram/Facebook for Dec 31 posts.
- Bay View: Burnhearts, Boone & Crockett, Lost Whale, Hi Hat/Garage, Mothership, Foundation Tiki, Bittercube Bar, Tonic/Bay View Bowl, Lulu.
- East Side/Brady: Nomad, Landmark Lanes Moon Room, Up-Down, Hooligan's, Jamo's, Von Trier, Wolski's.
- Water St/Old World 3rd: Brothers, Jack's, Fire on Water, Duke's, Rockabilly's, Drink Wisconsinbly, Old German Beer Hall, Who's on Third, Uncle Buck's (crawl check-in only), The Harp.
- Unique: Punch Bowl Social (page 404 -- may be closed), Escape MKE, Incredible Escape Room, Twisted Axes Waukesha, roller rinks, silent disco, burlesque (Brew City Bombshells etc.), murder-mystery dinners, Edelweiss/boat cruises (likely none in winter), pickleball/golf sims (Nine Below only Jan 2), Topgolf Brookfield.
- Suburbs: Cedarburg, Mequon/Thiensville, Oak Creek (Drexel Town Square), Franklin (Ballpark Commons), Shorewood, Whitefish Bay (only The Argo found), Glendale (Bavarian Bierhaus), Waukesha downtown bars, Brookfield (Topgolf, WhirlyBall found).
- Singles-specific NYE events: none found beyond the 45+ Sheraton Brookfield party.
