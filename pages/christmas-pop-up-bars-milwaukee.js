import React from "react";
import Head from "next/head";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import RelatedGuides from "../components/RelatedGuides";
import NewsletterCTA from "../components/NewsletterCTA";

const SITE = "https://www.discover-milwaukee.com";
const PATH = "/christmas-pop-up-bars-milwaukee";
const DISPLAY = "'Anton', system-ui, -apple-system, sans-serif";
const BODY = "'Jost', system-ui, -apple-system, sans-serif";
const UPDATED = "2026-12-04";
const UPDATED_LABEL = "Dec 4, 2026";

const SCRIPT = "'Damion', 'Brush Script MT', cursive";

// Brand palette (DiscoverMKE brand guide): two greens, three blues, yellow,
// orange, cream, beige, tan. Dark variants are the site's WCAG-safe text tones.
const c = {
  green1: "#2C5235",
  green2: "#547F4B", green2Dark: "#4F7746",
  blue1: "#1E52A1",
  blue2: "#0B77BD", blue2Dark: "#0A71B3",
  blue3: "#58ADC3",
  cream: "#F7F1E7",
  beige: "#EBDFC1",
  yellow: "#F0A623", yellowLight: "#F1AF38", yellowDark: "#94620A",
  orange: "#D06828", orangeDark: "#AB5521",
  tan: "#9E7F4B", tanDark: "#83693E",
  ink: "#20291F",
  white: "#FFFFFF",
};

// One accent color per section, all from the brand palette.
const SECTION_ACCENT = { downtown: "#0B77BD", "bay-view": "#547F4B", igloos: "#1E52A1", suburbs: "#AB5521" };
const SECTION_ACCENT_TEXT = { downtown: "#0A71B3", "bay-view": "#4F7746", igloos: "#1E52A1", suburbs: "#AB5521" };
const SECTION_NUMBER = { downtown: "01", "bay-view": "02", igloos: "03", suburbs: "04" };

// ---------------------------------------------------------------------------
// DATA — dates, hours, prices and rules below were read on each bar's own
// website or ticket page on Dec 2-3, 2026, in two independent passes. Where a
// bar had not published 2026 details, the card says so and names the source.
// ---------------------------------------------------------------------------

const SECTIONS = [
  {
    id: "downtown",
    short: "Downtown & Walker's Point",
    kicker: "Third Ward, Downtown & Walker's Point",
    title: "The Big Holiday Pop-Ups Downtown",
    blurb: "Tinsel and twinkling trees, movie takeovers, a downtown tavern that goes full Santa and a riverside camp with heated domes. All within a short ride of each other, so two or three in a night is realistic.",
    schemaType: "BarOrPub",
    list: [
      { name: "Miracle on 2nd Street at The Tin Widow", where: "Walker's Point", badge: "Nov 27 to Jan 3", dates: "Friday, Nov. 27, 2026 through Sunday, Jan. 3, 2027. Family-friendly until 3 p.m. daily; kids' cocoa bar Saturdays and Sundays in December, 11 a.m. to 3:30 p.m.", hours: "Opens at noon Monday to Friday and 11 a.m. Saturday and Sunday (from Dec. 5), until bar close. Christmas Eve, Christmas Day and New Year's Eve hours had not been announced as of Dec. 4, so call (414) 412-6131 before you go.", price: "Cocktails à la carte from the national Miracle menu, served in collectible glassware; the list also has two non-alcoholic cocktails and hot mulled wine.", address: "703 S. 2nd St., Milwaukee, WI 53204", url: "https://tinwidow.com/", tip: "The bar opens at noon on weekdays; expect a line out the door on busy nights.", description: "Milwaukee's officially licensed Miracle pop-up, back again for 2026 in Walker's Point. The Tin Widow is wrapped in lights and ornaments wall to wall and pours the national Miracle holiday cocktail list in its collectible glassware. Miracle has been lighting up the Tin Widow since 2018." },
      { name: "The Jingle Bar at Pearl & Cade", where: "Third Ward", badge: "Ticketed, Dec 3 to 19", dates: "Thursday, Dec. 3 through Saturday, Dec. 19, 2026: Wednesdays through Saturdays only, plus a Brunch with Santa on Sunday, Dec. 13, 11:30 a.m. to 1 p.m.", hours: "90-minute ticketed sessions at 5 and 7 p.m., with a 9 p.m. session on Fridays and Saturdays. The Sunday, Dec. 13 Santa brunch is the one session built for kids, with Christmas karaoke, mocktails and hot cocoa; every other session is strictly 21+.", price: "$17.50 per ticket Fridays and Saturdays ($17 plus a 50-cent booking fee; sales tax is added at checkout), including one welcome drink; $16.50 on Thursdays and $20.50 for the Wednesday Cocktails & Carols sessions. Santa brunch $65.50 with a main and a drink. Add-ons for premium seats, skip-the-line entry, booking insurance, Santa hats and mugs. Non-refundable. Regular sessions are strictly 21+.", address: "219 N. Milwaukee St., Milwaukee, WI 53202", url: "https://events.thejinglebars.com/events/jinglebar/2507449", tip: "Thursdays are the cheapest ticket at $16.50 and the Wednesday Cocktails & Carols sessions the most expensive evening ticket at $20.50; the Santa brunch is $65.50. The ticket covers your first drink only. The 7 p.m. sessions go first: Dec. 4 and Dec. 12 at 7 were already sold out on Dec. 4, so book the 5 or 9 p.m. session instead.", description: "A touring ticketed pop-up that turns Pearl & Cade into 'a wonderland decked out with tinsel, twinkling trees, and presents galore,' with non-stop Christmas music, hosted holiday games, a craft corner, best-dressed prizes and a welcome drink included in the ticket. Wednesdays are Cocktails & Carols singalong nights." },
      { name: "Santa's Tipsy Flamingo at Blue Bat Kitchen & Tequilaria", where: "Third Ward", badge: "Dec 4 to Jan 10", dates: "Friday, Dec. 4, 2026 through Sunday, Jan. 10, 2027. Closed Dec. 12, Dec. 24 and 25, Jan. 1 and Jan. 4; opens at 3 p.m. on Dec. 14. Holiday toy drive Dec. 4 to 10 (a new, unwrapped toy earns a house margarita or dessert); holiday drag brunch Sunday, Dec. 6, show noon to 2 p.m. with a $15 prepaid show ticket; food and drinks are separate.", hours: "Daily 11 a.m. to 9 p.m.", price: "Five holiday cocktails ($12 to $16), two with spirit-free versions; happy hour 2 to 6 p.m. daily, and daily deals: $5 house margaritas Monday, buy-one-get-one handhelds Tuesday, $15 margarita flights Wednesday, $3 'Drunk Uncle' shots Thursday, $2 off the holiday cocktails Friday, a free house margarita with a brunch entrée Saturday and $25 bottomless mimosas Sunday. Reservations available online.", address: "249 N. Water St., Milwaukee, WI 53202", url: "https://bluebatkitchen.com/holiday-pop-up", tip: "It runs into the second week of January, so it is one to save for after New Year's.", description: "The Water Street tequila bar in tropical holiday decor, with a five-drink festive menu built on tequila rather than peppermint schnapps." },
      { name: "Gremlins Holiday Spectacular at Don's TV & Repair", where: "Walker's Point", badge: "Dec 2 to 30", dates: "Wednesday, Dec. 2 through Wednesday, Dec. 30, 2026.", hours: "Wednesday and Thursday 5 to 8:30 p.m.; Friday brunch 11 a.m. to 2 p.m. and dinner 4 to 9:30 p.m.; Saturday brunch 10 a.m. to 2 p.m. and dinner 4 to 9:30 p.m.; Sunday brunch 10 a.m. to 2 p.m. and dinner 4 to 8 p.m.", price: "A 20% service charge is added to every bill. A 'service appointment' (reservation) is strongly recommended since walk-in space is not guaranteed; tables are held for 75 minutes; parties are capped at eight and groups of nine or more go by email. All ages welcome, with a kids' menu.", address: "1100 S. 1st St., Milwaukee, WI 53204", url: "https://www.donsmke.com/gremlins-holiday-reservations", tip: "Wednesday is 99-cent burger night and Thursday is 10-cent martini night inside the pop-up, so a weeknight visit is the budget option.", description: "The hidden speakeasy behind a fake TV-repair shop becomes 'Mischief in Milwaukee,' a Gremlins-movie Christmas takeover with boozy holiday shakes and weeknight specials. Kids are welcome, and there is a kids' menu." },
      { name: "A Skywalker Family Sithmas at Movida, Hotel Madrid", where: "Walker's Point", badge: "Dec 2 to 30", dates: "Wednesday, Dec. 2 through Wednesday, Dec. 30, 2026. Closed Mondays and Tuesdays.", hours: "Wednesday to Friday 4 to 9 p.m.; Saturday brunch 10 or 11 a.m. to 2 p.m. (the venue posts both start times), then 4 to 9 p.m.; Sunday 10 a.m. to 2 p.m. and 4 to 9 p.m.", price: "A 20% service charge is included. Reservations recommended. No age policy has been announced; there are weekend brunch seatings, so call (414) 488-9146 before bringing kids.", address: "600 S. 6th St., Milwaukee, WI 53204", url: "https://www.hotelmadridmke.com/sithmas-reservations", tip: "Weekend brunch seatings are the daytime window.", description: "Hotel Madrid's tapas bar dressed as a Skywalker-family holiday cantina, with decor 'honoring the Skywalkers, their allies, and their frenemies,' galactic tapas and cantina cocktails." },
      { name: "Santa's Tavern at The Social American Tavern", where: "Downtown / East Town", badge: "Free, Thu to Sat", dates: "Friday, Nov. 27 through Saturday, Dec. 26, 2026, Thursdays, Fridays and Saturdays only. DJ nights Dec. 5 and Dec. 19.", hours: "6 p.m. to midnight on pop-up nights.", price: "Free admission, no reservations required. Nine holiday cocktails, including Santa's Little Secret peppermint White Russian $13, Mistletoe Mule $14, Old Saint Nick cinnamon-apple Old Fashioned $16, The Nutcracker pecan espresso martini $16.", address: "611 N. Broadway, Milwaukee, WI 53202", url: "https://www.thesocialmke.com/santas-tavern", tip: "No tickets and no reservations; just stop by. Dec. 24 and 25 fall on pop-up nights and no holiday closure has been announced, so call (414) 271-6611 that week.", description: "The Social's downtown restaurant bar becomes Santa's Tavern, 'our festive Christmas pop-up bar,' with nine priced holiday cocktails, free admission and DJ nights Dec. 5 and 19." },
      { name: "Santa's Speakeasy at The Brewery", where: "Downtown / Water Street", badge: "Nov 18 to Dec 27", dates: "Wednesday, Nov. 18 through Sunday, Dec. 27, 2026. The Brewery is closed Mondays and Tuesdays.", hours: "Bar hours: Wednesday and Thursday 4 p.m. to 1:30 a.m., Friday 4 p.m. to 2 a.m., Saturday 11 a.m. to 2 a.m., Sunday 11 a.m. to 1:30 a.m.", price: "Pop-up cocktails à la carte; they are excluded from the Sunday 6 to 10 p.m. half-off happy hour; the Wednesday to Friday 4 to 6 p.m. happy hour ($5 martinis, $5 drafts, $5 chicken tenders) still runs.", address: "1101 N. Water St., Milwaukee, WI 53202", url: "https://brewerymke.com/", tip: "Call (414) 210-4516 before a special trip. Weekend brunch runs 11 a.m. to 3 p.m.", description: "Water Street's 1987 brewpub building, reopened in 2022 as The Brewery with pool tables, darts, DJs and its own beers, decks its halls for a Santa's Speakeasy pop-up with its own pop-up cocktails." },
      { name: "Santa Camp at Camp Bar & Deer Camp", where: "Third Ward, Downtown, Tosa, Shorewood & Cedarburg", badge: "Running now, all locations", dates: "Running now at all four Camp Bar locations and at Deer Camp downtown. No end date has been announced.", hours: "Camp Bar Third Ward: Mon to Thu 3 p.m. to 2 a.m., Fri 2 p.m. to 2:30 a.m., Sat noon to 2:30 a.m., Sun noon to 2 a.m. Wauwatosa and Shorewood: Mon to Thu 4 p.m. to 2 a.m., Fri 3 p.m. to 2:30 a.m., Sat noon to 2:30 a.m., Sun noon to 2 a.m. Cedarburg: Mon to Wed 3 p.m., Thu and Fri 2 p.m., Sat and Sun noon, to close. Deer Camp: Thu 4 p.m., Fri 3 p.m., Sat and Sun noon, to close.", price: "Santa Camp cocktails à la carte.", address: "Camp Bar Third Ward, 525 E. Menomonee St., Milwaukee, WI 53202; Deer Camp, 1023 N. Old World Third St., Milwaukee, WI 53203; also 6600 W. North Ave., Wauwatosa; 4044 N. Oakland Ave., Shorewood; W63N664 Washington Ave., Cedarburg", url: "https://www.campbarmke.com/", tip: "The Third Ward location is two blocks from Catalano Square and a short walk from the Jingle Bar and Blue Bat, which makes it the easy add-on to a Third Ward crawl. Deer Camp is the downtown one, at 1023 N. Old World Third St.", description: "The Northwoods-lodge bar group turns every Camp Bar, plus its downtown sibling Deer Camp, into Santa Camp for the season, with a Santa Camp cocktail list (Angry Elf, Gin & Tidings, Mistletoe Sour, Coco Claus) and a Santa Camp beer list. Five rooms, one theme, so there is a Santa Camp near wherever you already are." },
      { name: "A Die Hard Christmas at PufferFish", where: "East Town (Hotel Metro, 6th floor)", badge: "Running now", dates: "Open now; an end date has not been announced. Billed as \"a holiday pop-up with our dear friends at Suntory & Bacardi … Drinks, Charity, Vibes,\" with a Die Hard theme.", hours: "Wednesday and Thursday 5 p.m. to midnight, Friday and Saturday 5 p.m. to 1 a.m.; closed Sunday through Tuesday. Check @pufferfishtiki the day of before making the trip.", price: "Tiki cocktails à la carte.", address: "411 E. Mason St., 6th floor, Milwaukee, WI 53202", url: "https://www.pufferfishmke.com/", tip: "Milwaukee's only rooftop tropical bar, on the 6th floor of Hotel Metro.", description: "The rooftop tiki bar atop Hotel Metro runs its own Die Hard Christmas pop-up this year with Suntory and Bacardi, billed as 'Drinks, Charity, Vibes.'" },
      { name: "Twisted Santa's Ice Camp at Twisted Fisherman", where: "Menomonee Valley", badge: "Running now", dates: "Opened Saturday, Nov. 28, 2026. No closing date has been announced; the private heated domes run through mid-March.", hours: "Open daily from 11 a.m.; Sunday to Thursday until 11 p.m., Friday and Saturday until midnight. Kitchen closes at 9 p.m. Sunday to Thursday and 10 p.m. Friday and Saturday. Domes are booked online; (414) 384-2722 for tables.", price: "Drinks and food specials à la carte. Private heated domes are reserved online in advance; table reservations are also available.", address: "1200 W. Canal St., Milwaukee, WI 53233", url: "https://www.twistedfisherman.com/twisted-santas-ice-camp", tip: "The domes are the draw here: book one for a group and treat the bar as the warm-up.", description: "The riverside crab shack turned holiday camp, with 'festive drinks, delicious food specials' and holiday decor, plus rentable heated domes along the Menomonee River." },
      { name: "The Mean One: Holiday Pop-Up at Newsroom Pub", where: "Downtown / East Town", badge: "Nov 20 to mid-January", dates: "Launched Friday, Nov. 20, 2026 and runs through mid-January 2027; an exact last night has not been announced.", hours: "Tuesday to Saturday, 4 p.m. to close. Closed Sunday and Monday.", price: "The signature Mean One (vanilla vodka, white hot chocolate, pistachio) is $20 and includes a take-home Grinch mug; other holiday cocktails $14 to $16; Grinch-themed feasts $14 to $19.", address: "137 E. Wells St., Milwaukee, WI 53202", url: "https://www.newsroompub.com/", tip: "The $20 Mean One is the drink to order; it is the only one that comes with the Grinch mug. It is SafeHouse's 'front' bar, so pair it with the spy bar if you are entertaining visitors; the entrance is the Newsroom Pub door on Wells Street.", description: "SafeHouse's connected Newsroom Pub goes full Grinch: festive decor, themed drinks and feasts, holiday movies on the screens, and a white-hot-chocolate-and-pistachio signature drink that comes with a take-home Grinch mug." },
    ],
  },
  {
    id: "bay-view",
    short: "Bay View & South Side",
    kicker: "Bay View & the South Side",
    title: "Bay View and South Side Holiday Bars",
    blurb: "Four locally owned bars with their own traditions: Tom & Jerrys upstairs at a cocktail lounge open since 1938, an Elf pop-up, a hot-chocolate pop-up with fire pits, and heated huts on a lit-up patio.",
    schemaType: "BarOrPub",
    list: [
      { name: "Tom & Jerrys at Bryant's Cocktail Lounge", where: "South Side", badge: "Nov 27 to Dec 30", dates: "Tom & Jerrys are poured 5 to 11 p.m. on Nov. 27 and 28; Dec. 3 to 5; Dec. 10 to 12; then every day Dec. 17 to 23 and Dec. 26 to 30, including Mondays Dec. 21 and 28 when the lounge opens specially. Not on Sundays Dec. 6 or 13. Closed Christmas Eve and New Year's Day; open Christmas Day 6 to 11 p.m. without Tom & Jerrys. New Year's Eve: $10 cover from 10 p.m. with holiday punch and a midnight toast.", hours: "Tom & Jerrys 5 to 11 p.m. on the dates above. Lounge hours: Tuesday to Thursday 5 p.m. to midnight, Friday 5 p.m. to 2 a.m., Saturday 3 p.m. to 2 a.m., Sunday 5 p.m. to midnight; Mondays Dec. 21 and 28 open 5 p.m. to 12:30 a.m.", price: "New Year's Eve has a $10 cover from 10 p.m. with holiday punch and a midnight toast, and reservation packages for that night are sold in advance. Velvet Lounge reservations Friday and Saturday for start times 7 to 10:30 p.m., most tables seating two to four; walk-ins welcome; 20% gratuity on parties of six or more; no groups over eight. 21+ with ID. Tom & Jerrys are bought by drink ticket from your bartender.", address: "1579 S. 9th St., Milwaukee, WI 53204", url: "https://www.bryantscocktaillounge.com/events", tip: "Skip the first two Sundays: Tom & Jerrys run Thursday to Saturday through Dec. 12, then every day Dec. 17 to 30 except Christmas Eve (closed) and Christmas Day (open, no Tom & Jerrys). Order yours in this year's collectible mug, made for Bryant's by local artist Pete Klockau.", description: "Bryant's pours the hot brandy-and-rum holiday classic in 'our special room upstairs,' from a from-scratch house mix with Korbel brandy and Diplomático rum, by drink ticket, in a lounge that has been open since 1938." },
      { name: "Elf Pop-Up at Lost Whale", where: "Bay View", badge: "Running now", dates: "Returns Friday, Nov. 27, 2026; a last night has not been announced.", hours: "Bar hours: Monday to Thursday 4 p.m. to midnight; Friday and Saturday 4 p.m. to 2:30 a.m.; Sunday noon to 10 p.m.", price: "Cocktails à la carte.", address: "2151 S. Kinnickinnic Ave., Milwaukee, WI 53207", url: "https://www.lostwhalemke.com/", tip: "Lost Whale and At Random's Magic Forest are a few minutes apart by car, so the two make an easy Bay View double.", description: "The Bay View cocktail bar's returning Elf pop-up." },
      { name: "Just a Little Cocoa with 'Twas the Nite at Busby's", where: "Bay View", badge: "Through Christmas Eve", dates: "Opens Friday, Dec. 4, 2026 and runs Fridays and Saturdays through Dec. 19, plus Sunday, Dec. 13 (Busby's Gingerbread Village Fest, from noon), Saturday, Dec. 19 (holiday trivia at 2 p.m. and a cookie exchange) and Monday, Dec. 21 (a dark-beer flight for the solstice). Last night is Christmas Eve, Thursday, Dec. 24.", hours: "6 p.m. to close on pop-up nights; earlier on Dec. 13 and Dec. 19, and the Dec. 21 start time is still to be announced.", price: "The Cup: $10 hot chocolate made with Valrhona chocolate and oat milk under toasted Italian meringue, French cruller $2.50 extra, spiked with any shot from Busby's bar if you like.", address: "Inside Busby's, 3475 S. Kinnickinnic Ave., Milwaukee, WI 53207", url: "https://twasthenite.com/", tip: "The hot chocolate and meringue are dairy-free; the meringue has egg, and the crullers have egg, milk and butter. Plans can change week to week, so follow 'Twas the Nite on Instagram for updates.", description: "'Twas the Nite, the outdoor holiday pop-up previously held at Boone & Crockett, is inside Busby's on the south end of KK for 2026 as a hot-chocolate pop-up with fire pits on the patio and Busby's 25 taps, wine and classic cocktails alongside." },
      { name: "Magic Forest at At Random", where: "Bay View", badge: "Heated huts, closed Mondays", dates: "Reservations opened Nov. 25. Closed Mondays; At Random is closed Christmas Day and New Year's Day. New Year's Eve is a separate ticketed package night, and the Magic Forest closes at midnight that night.", hours: "Tuesday to Thursday 5 to 11 p.m.; Friday 5 p.m. to midnight; Saturday 3 p.m. to midnight; Sunday 3 to 11 p.m. Last seating 90 minutes before close; weather dependent.", price: "Heated cocktail huts: $8 per person Sunday to Thursday, $10 Friday and Saturday and every night Dec. 18 to 31, added to your tab, and every guest must order a drink. Outdoor tables are first come, first served. Kids with parents until 8 p.m., strictly 21+ after.", address: "2501 S. Delaware Ave., Milwaukee, WI 53207", url: "https://www.atrandommke.com/magicforest", tip: "Reservations are strongly recommended for a heated hut; outdoor tables are first come, first served.", description: "The retro lounge's patio turned 'winter wonderland adorned with twinkling lights,' with heated cocktail huts, first-come outdoor tables, hot drinks and At Random's famous ice-cream cocktails. Visits are limited to 90 minutes and held for 10 minutes past your reservation." },
    ],
  },
  {
    id: "igloos",
    short: "Igloos & Domes",
    kicker: "Book a Dome",
    title: "Movie-Themed Igloos and Heated Domes",
    blurb: "Reserved 90-minute sessions in igloos at the Tap Yard's three county-park beer gardens, each themed to a different Christmas movie. Thursday to Saturday only, deposits required, and December was sold out at all three as of Dec. 4.",
    schemaType: "BarOrPub",
    list: [
      { name: "Home Alone 2 Winter Igloos at The Tap Yard, Menomonee Falls", where: "Menomonee Falls", badge: "December sold out; January open", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays, plus New Year's Eve, Jan. 1 and Jan. 2 sessions. No sessions Dec. 24 or 25. Every December session, including New Year's Eve, was sold out as of Dec. 4; most January nights still had openings.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.", price: "$60 deposit per igloo (up to eight people) plus sales tax and a $4.66 booking fee through Humanitix; food and drink ordered à la carte with a 20% gratuity added. A Waukesha County park entrance permit is required for vehicles.", address: "Menomonee Park, W220 N7884 Town Line Rd., Menomonee Falls, WI 53051", url: "https://events.humanitix.com/winter-igloos-menomonee-falls", tip: "The $60 deposit is described as non-refundable but refunded after your visit, while the listed refund policy is no refunds, so ask when you arrive.", description: "Heated igloos styled after 'Home Alone 2: Lost in New York,' with a Mistletoe Mimosa, a Wet Bandit raspberry mule, beer buckets and hot chocolate in a commemorative Tap Yard mug." },
      { name: "Home Alone Winter Igloos at The Tap Yard, Muskego", where: "Muskego", badge: "Sold out through Jan 2", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays, plus New Year's Eve, Jan. 1 and Jan. 2 sessions. No sessions Dec. 24 or 25. Every session through Jan. 2 was sold out as of Dec. 4; in January, Jan. 8 and Jan. 16 were sold out and most other Friday and Saturday nights had only the 8:30 p.m. session left.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.", price: "$60 deposit per igloo (up to eight) plus sales tax and a $4.66 booking fee through Humanitix; à la carte food and drink plus 20% gratuity. County park entrance permit required.", address: "Muskego Park, S83 W20370 Janesville Rd., Muskego, WI 53150", url: "https://events.humanitix.com/winter-igloos-muskego", tip: "As of Dec. 4 the open sessions were all three on Jan. 7, 21, 28 and 29, the 5 and 8:30 p.m. slots on Thursday, Jan. 14, and the 8:30 p.m. slot on Jan. 9, 15, 22, 23 and 30. The deposit is described as non-refundable but refunded after your visit, while the listed refund policy is no refunds, so ask when you arrive.", description: "The original 'Home Alone' as a heated igloo village at the Muskego Park beer garden, with the same movie-named drinks and beer buckets as the Falls location." },
      { name: "Christmas Vacation Igloos at The Tap Yard, Brookfield", where: "Brookfield", badge: "December sold out; Jan to Feb open", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays, plus New Year's Eve, Jan. 1 and Jan. 2 sessions and single Thursday-evening slots Feb. 4, 11, 18 and 25. No sessions Dec. 24 or 25. Every December session, including New Year's Eve, was sold out as of Dec. 4. From Jan. 1 on, the 8:30 p.m. session was open most nights, nearly every session from Jan. 14 on was open, and all four February Thursdays were open. Online booking closes at midnight going into Jan. 29, so Jan. 28 is the last day to reserve, including the February dates.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.; February Thursdays have the 6:45 p.m. session only.", price: "$60 deposit per igloo (up to eight) plus sales tax and a $4.66 booking fee through Humanitix; à la carte food and drink plus 20% gratuity. County park entrance permit required.", address: "Fox Brook Park, Picnic Area One, 2925 N. Barker Rd., Brookfield, WI 53045", url: "https://events.humanitix.com/winter-igloos-brookfield", tip: "If your group is split between movies, this is the Griswold one: Merry Clarkmas Mimosas and Cousin Eddie's Raspberry Mule. The deposit is described as non-refundable but refunded after your visit, while the listed refund policy is no refunds, so ask when you arrive.", description: "Griswold-inspired 'National Lampoon's Christmas Vacation' igloos with over-the-top decorations and movie-named drinks at the Fox Brook beer garden." },
    ],
  },
  {
    id: "suburbs",
    short: "West Side, Suburbs & Day Trips",
    kicker: "Worth the Drive",
    title: "West Side, Suburban and Day-Trip Holiday Bars",
    blurb: "A 1950s-Paris cheese bistro in Washington Heights, a $10 outdoor holiday village in Greenfield, a historic-house elf bar in Cedarburg, a dive bar gone full holiday in Brown Deer and a Griswold wine bar in Port Washington.",
    schemaType: "BarOrPub",
    list: [
      { name: "Noël à Paris at Charles E. Fromage", where: "Washington Heights", badge: "Nov 27 to Dec 31", dates: "The day after Thanksgiving, Friday, Nov. 27, through New Year's Eve, Thursday, Dec. 31, 2026.", hours: "Tuesday to Saturday, 4 to 10 p.m. Closed Sunday and Monday. Check the bistro's Google listing for holiday closures before a Christmas-week visit.", price: "Holiday cocktails, wine and cheese à la carte. The bistro seats about 14 inside.", address: "5811 W. Vliet St., Milwaukee, WI 53208", url: "https://charlesefromage.org/", tip: "With roughly 14 seats, arrive at 4 p.m. on a weeknight. The bistro's standing specials are a discounted featured spritz on Tuesdays and half-price bottles of wine on Wednesdays.", description: "The Vliet Street cheese bistro restyles itself as Montmartre, Paris, in the 1950s, with 'a love story suspended in time' and a curated holiday cocktail list served alongside the cheese spreads and jams it makes in-house. The only west-side pop-up on this list, with about 14 seats inside." },
      { name: "Merry Mackerel Holiday Village at Holey Mackerel", where: "Greenfield", badge: "Dec 1 to Jan 1, $10", dates: "Tuesday, Dec. 1, 2026 through Friday, Jan. 1, 2027. Santa meet-and-greets inside the clubhouse Dec. 5, 12 and 19, 2 to 6 p.m.; Friday night holiday markets Dec. 4, 11 and 18, 4 to 9 p.m.", hours: "Holiday Village Tuesday to Sunday, 4 to 10 p.m. Closed Mondays. The clubhouse bar opens at 3 p.m. Tuesday to Sunday and stays open to midnight Friday and Saturday.", price: "$10 general admission, $20 for a couples pass and $35 for a family pass of four (regularly $40), sold online in advance or at the gate. Festive cocktails for guests 21 and over with ID; kids are invited to meet Santa, and there are nonalcoholic options \"for the whole family.\" Outside food and drink are not allowed.", address: "5401 W. Layton Ave., Greenfield, WI 53220", url: "https://www.holeymackerelmke.com/", tip: "This is the family option on the list: kids walk the lit-up village while adults drink. Santa is in the clubhouse Saturdays Dec. 5, 12 and 19 from 2 to 6 p.m., so buy tickets online before those afternoons. Dress for outdoors.", description: "The Layton Avenue bar and mini-golf spot builds an outdoor holiday village with a $10 gate: North Pole Post & Parcel, Santa's Sleigh Dispatch, an Enchanted Tree Farm selling real trees, a Grand Square and a Warming Hut, with festive cocktails from the clubhouse bar, open six nights a week through New Year's Day." },
      { name: "The Tipsy Elf at the Historic Kuhefuss House", where: "Cedarburg", badge: "Thu to Sat through Dec 26", dates: "Open Thursdays, Fridays and Saturdays through Saturday, Dec. 26, 2026. Closed Thursday Dec. 17, Thursday Dec. 24 and Friday Dec. 25.", hours: "Thursdays 4 to 10 p.m.; Fridays and Saturdays 4 to 11 p.m.", price: "No reservations, walk in. 21+ to enter.", address: "W63 N627 Washington Ave., Cedarburg, WI 53012", url: "https://www.cedarburgculturalcenter.org/tipsy-elf", tip: "No reservations, so go early on a Saturday. The house sits right on Cedarburg's Washington Avenue, so build in a walk through downtown.", description: "The Cultural Center's historic Kuhefuss House turned into 'a holiday explosion of twinkling lights, glittering trees, and (of course) elves everywhere you look,' with festive cocktails. Fourth season." },
      { name: "Frosty's Dive Bar at Rollie's Tavern", where: "Brown Deer", badge: "Now open", dates: "Opened Friday, Dec. 4, 2026. No closing date has been announced.", hours: "Open daily 11 a.m. to close; kitchen until 9 p.m.", price: "Holiday cocktails $8 each, à la carte.", address: "7751 N. Teutonia Ave., Brown Deer, WI 53209", url: "https://www.rolliestavern.com/holiday-pop-up-bar", tip: "The drink list is six $8 specialty cocktails, three cold (an espresso-gingerbread vodka drink, a tequila-cranberry Christmas on the Beach and a brandy old fashioned for Buddy the Elf) and three hot (Jägermeister cider punch, peanut-butter-whiskey hot chocolate and hot buttered rum). It is a dive bar first; happy hour runs Monday to Thursday 3 to 6 p.m.", description: "A North Shore neighborhood tavern promising 'over-the-top Christmas junk' and boozy holiday cocktails, new at Rollie's for 2026." },
      { name: "Christmas Vacation at Cavelier Wine Bar", where: "Port Washington", badge: "Nov 27 to Dec 31", dates: "Friday, Nov. 27 through Thursday, Dec. 31, 2026.", hours: "Bar hours: Monday to Thursday 4 to 9 p.m.; Friday 3 to 10 p.m.; Saturday 1 to 10 p.m.; Sunday noon to 6 p.m.", price: "Wine and cocktails à la carte.", address: "407 E. Jackson St., Port Washington, WI 53074", url: "https://www.cavelierwinebar.com/events-at-cavelier", tip: "About 30 minutes north of downtown; make it the finish to a Cedarburg and Port Washington lights loop. Happy hour is $3 off cocktails and glass pours, 4 to 6 p.m. weekdays and Sundays, and bringing a book or a game on Sunday gets $1 off each drink.", description: "A wine bar 'going full Griswold,' with National Lampoon's Christmas Vacation decorations and a themed cocktail list." },
    ],
  },
];

const faqs = [
  { question: "Is Sippin' Santa in Milwaukee in 2026?", answer: "No. Sippin' Santa has no Milwaukee location for 2026. PufferFish, the rooftop tiki bar at Hotel Metro, is running its own Die Hard Christmas pop-up with Suntory and Bacardi instead, and Santa's Tipsy Flamingo at Blue Bat Kitchen in the Third Ward covers the tropical-holiday angle downtown. Lost Whale in Bay View runs its returning Elf pop-up." },
  { question: "When is Miracle open in Milwaukee this year?", answer: "Miracle on 2nd Street at The Tin Widow runs Nov. 27, 2026 through Jan. 3, 2027, opening at noon Monday to Friday and 11 a.m. Saturday and Sunday from Dec. 5. It is family-friendly until 3 p.m. daily, with a kids' cocoa bar on December weekends." },
  { question: "Which Milwaukee holiday pop-up bars are free to get into?", answer: "Most of these are regular bars rather than ticketed events. Santa's Tavern at The Social is free to get into, and Bryant's charges a $10 cover on New Year's Eve from 10 p.m., which includes holiday punch and a midnight toast. Six charge admission or take a deposit: the Jingle Bar is ticketed ($17.50 at most sessions with a welcome drink), Holey Mackerel's village is $10 a person, At Random charges $8 to $10 per person for a heated hut, and the Tap Yard's three igloo locations take a $60 deposit per igloo. The only other tickets are for one-off nights: Blue Bat's Dec. 6 drag brunch show and the New Year's Eve packages at Bryant's and At Random. Don's and Movida add a 20% service charge to the bill." },
  { question: "Which holiday pop-ups need reservations or tickets?", answer: "The Jingle Bar at Pearl & Cade sells timed 90-minute tickets. The Tap Yard igloos in Menomonee Falls, Muskego and Brookfield are booked by session on Humanitix, and every December session was sold out as of Dec. 4, so look at January. At Random's heated huts and Twisted Fisherman's domes should be reserved. Gremlins at Don's recommends reservations but takes walk-ins for parties up to eight; Sithmas at Movida books tables online. Beyond the New Year's Eve packages at Bryant's and At Random and Blue Bat's Dec. 6 drag brunch show, the others sell no tickets; Noël à Paris at Charles E. Fromage seats about 14, so arrive early." },
  { question: "Which Christmas pop-up bars in Milwaukee allow kids?", answer: "Miracle at the Tin Widow is family-friendly until 3 p.m. daily and runs a kids' cocoa bar on December weekends. Gremlins at Don's TV & Repair welcomes all ages. Sithmas at Movida has weekend brunch seatings but no announced age policy, so call ahead. At Random allows children with parents until 8 p.m., and Holey Mackerel's Holiday Village in Greenfield invites kids to its Santa visits with a 21+ bar for the adults. The Tipsy Elf and Bryant's are 21+. The Jingle Bar's regular sessions are strictly 21+, but its Sunday, Dec. 13 Santa brunch is built for kids." },
  { question: "Are any of them open on Christmas Eve or Christmas Day?", answer: "Known closures as of Dec. 4: Blue Bat's Santa's Tipsy Flamingo is closed Dec. 24 and 25 and Jan. 1; Bryant's is closed Christmas Eve and New Year's Day but open Christmas Day 6 to 11 p.m. without Tom & Jerrys; The Tipsy Elf is closed Dec. 24 and 25; At Random is closed Christmas Day and New Year's Day; the Tap Yard igloos have no sessions either day. 'Twas the Nite at Busby's makes Christmas Eve its last night. Don's, Movida, The Social, PufferFish and Newsroom Pub all have regular pop-up nights that land on Dec. 24 or 25 and have not said either way, so call first. The Tin Widow had not announced Christmas Eve or Christmas Day hours yet. Call the day before." },
  { question: "Which pop-ups have heated outdoor seating?", answer: "At Random's Magic Forest has heated cocktail huts in Bay View, and the 'Twas the Nite cocoa pop-up at Busby's keeps fire pits going on the patio. Twisted Fisherman rents private heated domes in the Menomonee Valley through mid-March, and the Tap Yard's three county-park locations rent movie-themed igloos by 90-minute session; the Menomonee Falls igloos come with two heaters." },
];

const allItems = SECTIONS.flatMap((s) => s.list.map((item) => ({ ...item, schemaType: s.schemaType, anchor: s.id })));
// Count in the title stays in sync with the list (61 chars at 19 bars).
const TITLE = `Milwaukee Christmas Pop-Up Bars 2026: ${allItems.length} Holiday Bars & Hours`;
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const structuredData = {
  article: {
    "@context": "https://schema.org",
    "@type": "Article",
    "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#faq"] },
    "headline": TITLE,
    "description": "Every holiday pop-up bar in Milwaukee for 2026: Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and more, with dates, hours and tickets.",
    "image": `${SITE}/images/christmas-pop-up-bars-milwaukee-og.png`,
    "author": { "@type": "Organization", "name": "Discover Milwaukee" },
    "publisher": { "@type": "Organization", "name": "Discover Milwaukee", "logo": { "@type": "ImageObject", "url": `${SITE}/images/discover-milwaukee-logo.png` } },
    "datePublished": "2026-12-03",
    "dateModified": UPDATED,
    "mainEntityOfPage": `${SITE}${PATH}`,
  },
  itemList: {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Milwaukee Christmas Pop-Up Bars 2026",
    "numberOfItems": allItems.length,
    "itemListElement": allItems.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": { "@type": "BarOrPub", "name": item.name, "description": item.description, "url": `${SITE}${PATH}#${slug(item.name)}`, ...(item.address ? { "address": item.address } : {}), ...(item.url ? { "sameAs": item.url } : {}) },
    })),
  },
  faqPage: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })),
  },
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
      { "@type": "ListItem", "position": 2, "name": "Christmas Pop-Up Bars", "item": `${SITE}${PATH}` },
    ],
  },
};

export default function ChristmasPopUpBarsMilwaukee() {
  const paidEntry = allItems.filter((i) => /per ticket|deposit per igloo|per person|general admission/i.test(i.price || "")).length;
  const kidFriendly = allItems.filter((i) => /family|all ages|kids with parents|children/i.test(`${i.dates} ${i.price}`)).length;

  // Each bar is an open editorial entry, not a card: hairline-separated, with
  // the identity column (number, name, neighborhood, run) on the left and the
  // detail column (description, facts, tip, address, link) on the right.
  const ItemCard = ({ item, accent, accentText, index }) => {
    const badgeTone = item.badge ? (/sold out/i.test(item.badge) ? c.orangeDark : /TBA|Running now|Now open/.test(item.badge) ? c.tanDark : /Ticketed|deposit/i.test(item.badge) ? c.blue2Dark : accentText) : accentText;
    const label = { color: c.green1, fontWeight: 700, textTransform: "uppercase", fontSize: "11px", letterSpacing: "1.5px", paddingTop: "3px", fontFamily: BODY };
    return (
      <article id={slug(item.name)} className="r-padding" style={{ borderTop: index === 0 ? "none" : `1px solid ${c.beige}`, "--r-padding-m": index === 0 ? "0 0 28px" : "28px 0", "--r-padding-t": index === 0 ? "0 0 36px" : "36px 0", "--r-padding-d": index === 0 ? "0 0 36px" : "36px 0", scrollMarginTop: "80px" }}>
        <div className="r-gridTemplateColumns" style={{ display: "grid", "--r-gridTemplateColumns-m": "minmax(0, 1fr)", "--r-gridTemplateColumns-t": "220px minmax(0, 1fr)", "--r-gridTemplateColumns-d": "250px minmax(0, 1fr)", gap: "14px 44px", alignItems: "start" }}>
          <div>
            <span aria-hidden="true" style={{ display: "block", fontFamily: DISPLAY, color: accent, fontSize: "clamp(40px, 5vw, 56px)", lineHeight: 0.85, marginBottom: "10px" }}>{String(index + 1).padStart(2, "0")}</span>
            <h3 style={{ color: c.green1, fontSize: "clamp(22px, 3vw, 26px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 10px", lineHeight: 1.08 }}>{item.name}</h3>
            <p style={{ color: c.tanDark, fontSize: "12px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>{item.where}</p>
            {item.badge && (
              <p style={{ display: "flex", alignItems: "center", gap: "8px", color: badgeTone, fontSize: "13px", fontWeight: 700, margin: 0, fontFamily: BODY, lineHeight: 1.4 }}>
                <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: badgeTone, flexShrink: 0 }} />
                {item.badge}
              </p>
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ color: "#3f4a3e", fontSize: "16px", lineHeight: 1.75, margin: "0 0 16px", fontFamily: BODY }}>{item.description}</p>
            {item.dates || item.hours || item.price ? (
              <dl style={{ display: "grid", gridTemplateColumns: "max-content minmax(0, 1fr)", gap: "8px 18px", margin: 0, padding: "16px 0 0", borderTop: `1px dashed ${c.beige}`, fontSize: "14.5px", lineHeight: 1.6, fontFamily: BODY }}>
                {item.dates && (<><dt style={label}>When</dt><dd style={{ color: c.ink, margin: 0 }}>{item.dates}</dd></>)}
                {item.hours && (<><dt style={label}>Hours</dt><dd style={{ color: c.ink, margin: 0 }}>{item.hours}</dd></>)}
                {item.price && (<><dt style={label}>Cost</dt><dd style={{ color: c.ink, margin: 0 }}>{item.price}</dd></>)}
              </dl>
            ) : null}
            {item.tip && (
              <p style={{ margin: "18px 0 0", padding: "2px 0 2px 16px", borderLeft: `3px solid ${accent}`, color: "#3f4a3e", fontSize: "15px", lineHeight: 1.65, fontFamily: BODY, fontStyle: "italic" }}>
                <span aria-hidden="true" style={{ fontFamily: SCRIPT, fontStyle: "normal", color: accentText, fontSize: "23px", lineHeight: 1, marginRight: "10px", verticalAlign: "-3px" }}>Tip</span>{" "}
                {item.tip}
              </p>
            )}
            {(item.address || item.url) && (
              <p style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", alignItems: "baseline", margin: "18px 0 0", fontSize: "13.5px", fontFamily: BODY, color: "#5b5b5b" }}>
                {item.address && <span>{item.address}</span>}
                {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.name} official site (opens in a new tab)`} style={{ color: c.green1, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px", textDecorationThickness: "1.5px", whiteSpace: "nowrap" }}>Official site <span aria-hidden="true">↗</span></a>}
              </p>
            )}
          </div>
        </div>
      </article>
    );
  };

  const SectionHeader = ({ number, kicker, title, blurb, accent }) => (
    <div style={{ borderBottom: `1px solid ${c.beige}`, paddingBottom: "22px", marginBottom: "30px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "18px" }}>
        <span aria-hidden="true" style={{ fontFamily: DISPLAY, color: accent, fontSize: "clamp(44px, 7vw, 64px)", lineHeight: 0.9 }}>{number}</span>
        <div>
          <p style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>{kicker}</p>
          <h2 style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px", lineHeight: 1 }}>{title}</h2>
        </div>
      </div>
      <p style={{ color: "#4f5a4e", fontSize: "16px", lineHeight: 1.7, margin: "14px 0 0", maxWidth: "700px", fontFamily: BODY }}>{blurb}</p>
    </div>
  );

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content="Every holiday pop-up bar in Milwaukee for 2026: Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and more, with dates, hours and tickets." />
        <meta name="keywords" content="milwaukee christmas pop up bar, holiday pop up bars milwaukee 2026, miracle pop up milwaukee, tin widow miracle, sippin santa milwaukee, christmas bars milwaukee, holiday bars milwaukee, elf bar milwaukee, lost whale elf pop up, at random magic forest, tap yard igloos" />
        <link rel="canonical" href={`${SITE}${PATH}`} />

        <meta property="og:title" content={TITLE} key="og:title" />
        <meta property="og:description" content="Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and every other holiday pop-up bar in Milwaukee, with dates, hours and tickets." key="og:description" />
        <meta property="og:url" content={`${SITE}${PATH}`} key="og:url" />
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:image" content={`${SITE}/images/christmas-pop-up-bars-milwaukee-og.png`} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta property="og:image:alt" content="Milwaukee Christmas Pop-Up Bars 2026" key="og:image:alt" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <meta name="twitter:title" content="Milwaukee Christmas Pop-Up Bars 2026" key="twitter:title" />
        <meta name="twitter:description" content="Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and every other holiday pop-up bar in Milwaukee, with dates, hours and tickets." key="twitter:description" />
        <meta name="twitter:image" content={`${SITE}/images/christmas-pop-up-bars-milwaukee-og.png`} key="twitter:image" />
        <meta property="article:published_time" content="2026-12-03T00:00:00-06:00" key="article:published_time" />
        <meta property="article:modified_time" content={`${UPDATED}T00:00:00-06:00`} key="article:modified_time" />
        <meta property="article:author" content="Discover Milwaukee" key="article:author" />
        <meta property="article:section" content="Events & Seasonal" key="article:section" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.article) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.itemList) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.faqPage) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.breadcrumb) }} />
      </Head>

      <Nav />
      <Breadcrumbs />
      <div style={{ backgroundColor: c.cream, minHeight: "100vh", fontFamily: BODY }}>
        <main id="main-content" tabIndex={-1}>
        {/* Masthead: brand green to brand blue, Anton headline with the Damion accent, like the home page */}
        <header style={{ background: `linear-gradient(135deg, ${c.green1} 0%, #1F4A72 100%)`, padding: "72px 24px 0", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 12% 18%, rgba(240,166,35,0.18) 0 2px, transparent 3px), radial-gradient(circle at 88% 28%, rgba(247,241,231,0.16) 0 2px, transparent 3px), radial-gradient(circle at 70% 78%, rgba(240,166,35,0.14) 0 2px, transparent 3px), radial-gradient(circle at 30% 70%, rgba(88,173,195,0.18) 0 2px, transparent 3px)`, backgroundSize: "260px 260px, 340px 340px, 300px 300px, 380px 380px" }} />
          <div style={{ maxWidth: "860px", margin: "0 auto", position: "relative" }}>
            <p style={{ color: c.yellowLight, fontSize: "13px", fontWeight: "700", letterSpacing: "4px", marginBottom: "18px", fontFamily: BODY, textTransform: "uppercase" }}>The Holiday 2026 Guide · Updated {UPDATED_LABEL}</p>
            <h1 style={{ color: c.cream, fontSize: "clamp(40px, 7.5vw, 76px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 10px", lineHeight: 1.0, letterSpacing: "1px" }}>
              Milwaukee&apos;s Christmas <span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "clamp(44px, 9vw, 96px)", display: "inline-block", transform: "rotate(-2deg)", padding: "0 8px" }}>pop-up</span> Bars
            </h1>
            <p style={{ color: c.beige, fontSize: "19px", lineHeight: 1.6, maxWidth: "680px", margin: "14px auto 0", fontFamily: BODY }}>
              Every holiday pop-up bar in the Milwaukee area this season: Miracle, the Elf bar, movie takeovers, heated huts and igloos, hotel bars and the suburban ones worth a drive. Dates, hours and tickets for every one of them, and which ones let kids in.
            </p>
            {/* Stat strip */}
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0", margin: "36px auto 0", maxWidth: "720px", borderTop: `2px solid ${c.yellow}`, borderBottom: `2px solid ${c.yellow}` }}>
              {[
                { n: String(allItems.length), l: "pop-up bars" },
                { n: String(paidEntry), l: "ticketed or deposit" },
                { n: String(kidFriendly), l: "with kid-friendly hours" },
                { n: "9", l: "movie-themed takeovers" },
              ].map((s, i) => (
                <div key={i} style={{ flex: "1 1 150px", padding: "18px 12px", textAlign: "center", borderLeft: i > 0 ? `1px solid rgba(235,223,193,0.25)` : "none" }}>
                  <span style={{ display: "block", fontFamily: DISPLAY, color: c.yellow, fontSize: "clamp(30px, 4vw, 44px)", lineHeight: 1 }}>{s.n}</span>
                  <span style={{ display: "block", color: c.beige, fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "8px", fontFamily: BODY }}>{s.l}</span>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden="true" style={{ height: "40px" }} />
        </header>

        <nav aria-label="On this page" style={{ backgroundColor: c.white, borderBottom: `1px solid ${c.beige}`, padding: "18px 24px", position: "sticky", top: 0, zIndex: 5 }}>
          <div style={{ maxWidth: "860px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px 10px", alignItems: "center" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", color: c.yellowDark, letterSpacing: "2px", fontFamily: BODY, marginRight: "6px" }}>JUMP TO</span>
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} style={{ color: c.green1, backgroundColor: c.cream, border: `1px solid ${c.beige}`, padding: "7px 14px", borderRadius: "999px", fontSize: "13px", fontWeight: 600, fontFamily: BODY, textDecoration: "none" }}><span aria-hidden="true" style={{ color: c.yellowDark, fontWeight: 800, marginRight: "6px" }}>{SECTION_NUMBER[s.id]}</span>{" "}{s.short}</a>
            ))}
            <a href="#faq" style={{ color: c.green1, backgroundColor: c.cream, border: `1px solid ${c.beige}`, padding: "7px 14px", borderRadius: "999px", fontSize: "13px", fontWeight: 600, fontFamily: BODY, textDecoration: "none" }}>FAQ</a>
          </div>
        </nav>

        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "48px 24px" }}>
          <p style={{ fontSize: "12px", color: "#5b5b5b", margin: "0 0 32px", fontFamily: BODY, lineHeight: 1.6 }}>
              Hours and prices shift around the holidays, Christmas week most of all. Last updated <time dateTime={UPDATED}>{UPDATED_LABEL}</time>; call ahead on a holiday.
          </p>

          <NewsletterCTA />

          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} style={{ marginBottom: "60px", scrollMarginTop: "90px" }}>
              <SectionHeader number={SECTION_NUMBER[section.id]} kicker={section.kicker} title={section.title} blurb={section.blurb} accent={SECTION_ACCENT[section.id]} />
              {section.list.map((item, i) => <ItemCard key={i} item={item} accent={SECTION_ACCENT[section.id]} accentText={SECTION_ACCENT_TEXT[section.id]} index={i} />)}
            </section>
          ))}

          {/* A night out, mapped */}
          <section aria-labelledby="crawl-heading" style={{ background: `linear-gradient(135deg, ${c.green1} 0%, #3F6A3A 100%)`, borderRadius: "20px", padding: "36px 32px", marginBottom: "60px", color: c.cream }}>
            <p style={{ color: c.yellowLight, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>Plan a Night</p>
            <h2 id="crawl-heading" style={{ color: c.cream, fontSize: "clamp(26px, 4vw, 36px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 18px", letterSpacing: "0.5px" }}>Three Walkable <span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "1.25em" }}>crawls</span></h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
              {[
                { name: "Walker's Point", stops: "Miracle at the Tin Widow (2nd St.), Gremlins at Don's TV & Repair (1st St.) and Sithmas at Movida (6th St.) sit within a few blocks of each other. Start at Miracle when it opens at noon Wednesday to Friday, finish at Movida before its 9 p.m. close.", note: "Don's and Movida take reservations; book those two." },
                { name: "Third Ward & Downtown", stops: "Santa's Tipsy Flamingo at Blue Bat (Water St.) and the Jingle Bar at Pearl & Cade (Milwaukee St.) are a short walk apart, with Santa Camp at Camp Bar (Menomonee St.) two blocks from Catalano Square, Santa's Tavern at The Social (Broadway), A Die Hard Christmas at PufferFish (Mason St.) and The Mean One at Newsroom Pub (Wells St.) a few blocks north, and Santa's Speakeasy at The Brewery about a mile up Water Street at Highland Avenue.", note: "Build it around your Jingle Bar ticket time; the rest need no ticket." },
                { name: "Bay View", stops: "The Elf pop-up at Lost Whale and At Random's Magic Forest are a few minutes apart on the north end of Bay View; the 'Twas the Nite cocoa pop-up at Busby's is a short ride south on KK.", note: "Reserve a Magic Forest hut; At Random is strictly 21+ after 8 p.m." },
              ].map((r, i) => (
                <div key={i} style={{ backgroundColor: "rgba(247,241,231,0.08)", border: `1px solid rgba(235,223,193,0.25)`, borderRadius: "14px", padding: "18px" }}>
                  <h3 style={{ color: c.yellow, fontSize: "20px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 10px", letterSpacing: "0.5px" }}>{r.name}</h3>
                  <p style={{ color: c.cream, fontSize: "14px", lineHeight: 1.65, margin: "0 0 10px", fontFamily: BODY }}>{r.stops}</p>
                  <p style={{ color: c.beige, fontSize: "13px", lineHeight: 1.5, margin: 0, fontFamily: BODY, fontStyle: "italic" }}>{r.note}</p>
                </div>
              ))}
            </div>
          </section>


          <section style={{ marginBottom: "60px" }}>
            <h2 style={{ color: c.green1, fontSize: "clamp(26px, 4vw, 34px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "18px", letterSpacing: "0.5px" }}>More Milwaukee Guides</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
              <Link href="/christmas-milwaukee" style={{ display: "block", backgroundColor: c.green1, color: c.cream, padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Christmas in Milwaukee →</Link>
              <Link href="/new-years-eve-milwaukee" style={{ display: "block", backgroundColor: c.green2, color: "#FFFFFF", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>New Year&apos;s Eve →</Link>
              <Link href="/best-cocktail-bars-milwaukee" style={{ display: "block", backgroundColor: c.orangeDark, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Best Cocktail Bars →</Link>
              <Link href="/milwaukee-speakeasies" style={{ display: "block", backgroundColor: c.blue2, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Speakeasies →</Link>
              <Link href="/this-weekend-milwaukee" style={{ display: "block", backgroundColor: c.green1, color: c.cream, padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>This Weekend →</Link>
              <Link href="/walkers-point-milwaukee" style={{ display: "block", backgroundColor: c.green2, color: "#FFFFFF", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Walker&apos;s Point Guide →</Link>
              <Link href="/bay-view-milwaukee" style={{ display: "block", backgroundColor: c.orangeDark, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Bay View Guide →</Link>
              <Link href="/milwaukee-date-ideas" style={{ display: "block", backgroundColor: c.blue2, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Date Ideas →</Link>
            </div>
          </section>

          <section id="faq" style={{ marginBottom: "60px", scrollMarginTop: "90px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "22px" }}>
              <h2 style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px" }}>Questions</h2>
              <span aria-hidden="true" style={{ fontFamily: SCRIPT, color: c.blue2Dark, fontSize: "28px" }}>answered</span>
            </div>
            {faqs.map((faq, i) => (
              <div key={i} style={{ marginBottom: "14px", backgroundColor: c.white, padding: "22px 24px", borderRadius: "14px", border: `1px solid ${c.beige}`, borderLeft: `5px solid ${[c.blue2, c.green2, c.orangeDark, c.blue1, c.tanDark, c.green1, c.blue3][i % 7]}` }}>
                <h3 style={{ color: c.green1, fontSize: "18px", fontWeight: "700", marginBottom: "8px", fontFamily: BODY }}>{faq.question}</h3>
                <p style={{ color: "#555", fontSize: "15px", lineHeight: 1.7, margin: 0, fontFamily: BODY }}>{faq.answer}</p>
              </div>
            ))}
          </section>

          <section style={{ background: `linear-gradient(135deg, ${c.green1} 0%, #44673D 100%)`, padding: "40px 32px", borderRadius: "18px", textAlign: "center" }}>
            <h2 style={{ color: c.yellow, fontSize: "clamp(24px, 3.5vw, 32px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "12px", letterSpacing: "0.5px" }}>Get Weekend Ideas Every Wednesday</h2>
            <p style={{ color: c.cream, fontSize: "16px", marginBottom: "22px", fontFamily: BODY }}>Pop-up openings, holiday-week hours and the events worth your Saturday, in one five-minute email.</p>
            <Link href="/newsletter" style={{ display: "inline-block", backgroundColor: c.yellow, color: c.ink, padding: "15px 36px", borderRadius: "999px", fontWeight: "700", textDecoration: "none", fontFamily: BODY, fontSize: "16px" }}>Subscribe Free →</Link>
          </section>
        </div>
        </main>

        <RelatedGuides />
        <Footer />
      </div>
    </>
  );
}
