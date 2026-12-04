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
    blurb: "Floor-to-ceiling tinsel, movie takeovers, a hotel bar that goes full Santa and a riverside camp with heated domes. All within a short ride of each other, so two or three in a night is realistic.",
    schemaType: "BarOrPub",
    list: [
      { name: "Miracle on 2nd Street at The Tin Widow", where: "Walker's Point", badge: "Nov 27 to Jan 3", dates: "Friday, Nov. 27, 2026 through Sunday, Jan. 3, 2027. Family-friendly until 3 p.m. daily; kids' cocoa bar Saturdays and Sundays in December, 11 a.m. to 3:30 p.m.", hours: "Opens at noon Monday to Friday and 11 a.m. Saturday and Sunday (from Dec. 5), until bar close. Christmas Eve, Christmas Day and New Year's Eve hours were not posted as of Dec. 3.", price: "Walk-in, no tickets; the site does not mention a cover. Cocktails à la carte from the national Miracle menu, served in collectible glassware that is also sold separately.", address: "703 S. 2nd St., Milwaukee, WI 53204", url: "https://tinwidow.com/", tip: "Weekday afternoons right at noon are the only reliably line-free window. The mugs sell out before Christmas most years.", description: "Milwaukee's franchise of the national Miracle pop-up, back again for 2026 in Walker's Point. The Tin Widow is wrapped in lights and ornaments wall to wall and pours the national Miracle holiday cocktail list in its collectible glassware. This is the one most out-of-towners mean when they ask about 'the Christmas bar.'" },
      { name: "The Jingle Bar at Pearl & Cade", where: "Third Ward", badge: "Ticketed, Dec 3 to 19", dates: "Thursday, Dec. 3 through Saturday, Dec. 19, 2026 on the ticket calendar: Wednesdays through Saturdays only, plus a Brunch with Santa on Sunday, Dec. 13, 11:30 a.m. to 1 p.m. (Two local outlets list it through Dec. 23; the ticket calendar is the one to trust.)", hours: "90-minute ticketed sessions at 5 and 7 p.m., with a 9 p.m. session on Fridays and Saturdays. No all-ages afternoon sessions were on the calendar as of Dec. 3.", price: "$17.50 per ticket at most sessions ($17 plus a 50-cent booking fee, before tax), including one welcome cocktail or mocktail; $9.50 on opening night, $16.50 on Dec. 10 and $20.50 for the Wednesday Cocktails & Carols sessions. Santa brunch $65.50 with a main and a drink. Add-ons for premium seats, queue jump, booking insurance, Santa hats and mugs. Non-refundable. Regular sessions are strictly 21+.", address: "219 N. Milwaukee St., Milwaukee, WI 53202", url: "https://events.thejinglebars.com/events/jinglebar/2507449", tip: "Opening night is the cheapest ticket at $9.50 and Wednesdays the dearest at $20.50. The ticket covers your first drink only, and Saturday 7 p.m. slots are already selling out, so book the 5 or 9 p.m. session instead.", description: "A touring ticketed pop-up that turns Pearl & Cade into what its ticket page calls 'a wonderland decked out with tinsel, twinkling trees, and presents galore,' with non-stop Christmas music, hosted holiday games, a craft corner, best-dressed prizes and a welcome cocktail built into the ticket. Wednesdays are Cocktails & Carols singalong nights." },
      { name: "Santa's Tipsy Flamingo at Blue Bat Kitchen & Tequilaria", where: "Third Ward", badge: "Dec 4 to Jan 10", dates: "Friday, Dec. 4, 2026 through Sunday, Jan. 10, 2027. Closed Dec. 12, Dec. 24 and 25, Jan. 1 and Jan. 4; opens at 3 p.m. on Dec. 14. Holiday toy drive Dec. 4 to 10; festive drag brunch Sunday, Dec. 6.", hours: "Daily 11 a.m. to 9 p.m.", price: "Drinks à la carte; no cover is posted. Five holiday cocktails with spirit-free versions, happy hour 2 to 6 p.m. daily, and weekday deals: $5 house margaritas Monday, $15 margarita flights Wednesday, $3 'Drunk Uncle' shots Thursday, $2 off the holiday cocktails Friday. Reservations through the pop-up page.", address: "249 N. Water St., Milwaukee, WI 53202", url: "https://bluebatkitchen.com/holiday-pop-up", tip: "It runs the latest of the downtown pop-ups, so it is the one to save for the week after New Year's.", description: "The Water Street tequila bar under disco balls, twinkle lights and tropical holiday decor, with a five-drink festive menu that leans tequila and mezcal rather than peppermint schnapps." },
      { name: "Gremlins Holiday Spectacular at Don's TV & Repair", where: "Walker's Point", badge: "Dec 2 to 30", dates: "Wednesday, Dec. 2 through Wednesday, Dec. 30, 2026.", hours: "Wednesday and Thursday 5 to 8:30 p.m.; Friday brunch 11 a.m. to 2 p.m. and dinner 4 to 9:30 p.m.; Saturday brunch 10 a.m. to 2 p.m. and dinner 4 to 9:30 p.m.; Sunday brunch 10 a.m. to 2 p.m. and dinner 4 to 8 p.m.", price: "No cover is posted; a 20% service charge is added to every bill. 'Service appointments' (reservations) recommended; walk-ins seated up to eight; groups of nine or more by email. All ages welcome.", address: "1100 S. 1st St., Milwaukee, WI 53204", url: "https://www.donsmke.com/gremlins-holiday-reservations", tip: "Wednesday is 99-cent burger night and Thursday is 10-cent martini night inside the pop-up, which makes a weeknight visit the cheapest festive night out in the city.", description: "The hidden speakeasy behind a fake TV-repair shop becomes 'Mischief in Milwaukee,' a Gremlins-movie Christmas takeover with boozy holiday shakes and weeknight specials. Kids are welcome, which is unusual for a speakeasy." },
      { name: "A Skywalker Family Sithmas at Movida, Hotel Madrid", where: "Walker's Point", badge: "Dec 2 to 30", dates: "Wednesday, Dec. 2 through Wednesday, Dec. 30, 2026. Closed Mondays and Tuesdays.", hours: "Wednesday to Friday 4 to 9 p.m.; Saturday 11 a.m. to 2 p.m. and 4 to 9 p.m.; Sunday 10 a.m. to 2 p.m. and 4 to 9 p.m.", price: "No cover is posted; a 20% service charge is included. Reservations recommended through the Sithmas booking page. The reservation page prints no age policy; there are weekend brunch seatings, so call (414) 488-9146 before bringing kids.", address: "600 S. 6th St., Milwaukee, WI 53204", url: "https://www.hotelmadridmke.com/sithmas-reservations", tip: "Weekend brunch seatings are the daytime window; evenings skew to the cantina crowd.", description: "Hotel Madrid's tapas bar dressed as a Star Wars holiday cantina, with decor 'honoring the Skywalkers, their allies and their frenemies,' galactic tapas and cantina cocktails. A new theme for 2026 from the team that ran the Bar Far Far Away pop-ups." },
      { name: "Santa's Tavern at The Social American Tavern", where: "Downtown / East Town", badge: "Free, Thu to Sat", dates: "Friday, Nov. 27 through Saturday, Dec. 26, 2026, Thursdays, Fridays and Saturdays only. DJ nights Dec. 5 and Dec. 19.", hours: "6 p.m. to midnight on pop-up nights.", price: "Free admission, no reservations required. Nine holiday cocktails priced on the page: Santa's Little Secret peppermint White Russian $13, Mistletoe Mule $14, Old Saint Nick cinnamon-apple Old Fashioned $16, The Nutcracker pecan espresso martini $16.", address: "611 N. Broadway, Milwaukee, WI 53202 (Hilton Garden Inn)", url: "https://www.thesocialmke.com/santas-tavern", tip: "Hotel-bar pop-ups rarely have a line. This is the backup when the Tin Widow queue is out the door. Dec. 24 and 25 fall on pop-up nights and the page posts no closure either way, so call (414) 271-6611 that week.", description: "The Hilton Garden Inn's restaurant bar decked out for Christmas for a second year, with a full priced holiday cocktail list and the most predictable seating of any pop-up on this page." },
      { name: "Santa's Speakeasy at The Brewery", where: "Downtown / Water Street", badge: "Nov 18 to Dec 27, per the bar's Instagram", dates: "Wednesday, Nov. 18 through Sunday, Dec. 27, 2026, per the bar's Nov. 19 Instagram post. The Brewery is closed Mondays and Tuesdays.", hours: "Bar hours: Wednesday and Thursday 4 p.m. to 1:30 a.m., Friday 4 p.m. to 2 a.m., Saturday 11 a.m. to 2 a.m., Sunday 11 a.m. to 1:30 a.m. Pop-up hours are not posted separately.", price: "Holiday cocktails à la carte; no cover is posted. Pop-up cocktails are excluded from the Sunday 6 to 10 p.m. half-off happy hour; the Wednesday to Friday 4 to 6 p.m. happy hour ($5 martinis, $5 drafts, $5 chicken tenders) still runs.", address: "1101 N. Water St., Milwaukee, WI 53202", url: "https://brewerymke.com/", tip: "The bar's own website doesn't describe the pop-up yet; dates come from its Instagram, so check there or call (414) 210-4516 before a special trip. Weekend brunch runs 11 a.m. to 3 p.m. under the decorations.", description: "Water Street's 1987 brewpub building, reopened in 2022 as The Brewery with pool tables, darts, DJs and its own beers, decks its halls for a Santa's Speakeasy pop-up with a holiday cocktail list. The Brewery hosted Miracle on Water Street in 2024; this year's takeover is its own." },
      { name: "Santa Camp at Camp Bar & Deer Camp", where: "Third Ward, Downtown, Tosa, Shorewood & Cedarburg", badge: "Running now, all locations", dates: "Running this holiday season at all four Camp Bar locations and at Deer Camp downtown, per the Santa Camp poster on Camp Bar's site (Cedarburg is new this year). The Santa Camp menu page says \"coming soon\" and no end date is posted; expect it to run through the holidays.", hours: "Camp Bar Third Ward: Mon to Thu 3 p.m. to 2 a.m., Fri 2 p.m. to 2:30 a.m., Sat noon to 2:30 a.m., Sun noon to 2 a.m. Wauwatosa and Shorewood: Mon to Thu 4 p.m. to 2 a.m., Fri 3 p.m. to 2:30 a.m., Sat noon to 2:30 a.m., Sun noon to 2 a.m. Cedarburg: Mon to Wed 3 p.m., Thu and Fri 2 p.m., Sat and Sun noon, to close. Deer Camp: Thu 4 p.m., Fri 3 p.m., Sat and Sun noon, to close.", price: "Santa Camp cocktails à la carte; no cover is posted.", address: "Camp Bar Third Ward, 525 E. Menomonee St., Milwaukee, WI 53202; Deer Camp, 1023 N. Old World Third St., Milwaukee, WI 53203; also 6600 W. North Ave., Wauwatosa; 4044 N. Oakland Ave., Shorewood; W63N664 Washington Ave., Cedarburg", url: "https://www.campbarmke.com/", tip: "The Third Ward location is two blocks from Catalano Square and a short walk from the Jingle Bar and Blue Bat, which makes it the easy add-on to a Third Ward crawl. Deer Camp is the Fiserv Forum option.", description: "The Northwoods-lodge bar group turns every Camp Bar, plus its downtown sibling Deer Camp, into Santa Camp for the season: plaid, taxidermy and cabin decor under holiday lights, with a Santa Camp cocktail list. Five rooms, one theme, so there is a Santa Camp near wherever you already are." },
      { name: "A Die Hard Christmas at PufferFish", where: "East Town (Hotel Metro, 6th floor)", badge: "Dates per the bar", dates: "PufferFish announced the pop-up on Instagram on Nov. 23 (\"a holiday pop-up with our dear friends at Suntory & Bacardi … Drinks, Charity, Vibes\") with details to follow; the Die Hard theme is confirmed. Run dates were not posted as of Dec. 3; check @pufferfishtiki before you go.", hours: "Not posted on the bar's website; PufferFish keeps limited evening hours, so check @pufferfishtiki or Hotel Metro the day of.", price: "Tiki cocktails à la carte; no cover is posted.", address: "411 E. Mason St., 6th floor, Milwaukee, WI 53202", url: "https://www.pufferfishmke.com/", tip: "This is the room that hosted Sippin' Santa in past years, so expect the same tiki-mug energy with a Nakatomi Plaza twist. Small space; go early on weekends.", description: "The rooftop tiki bar atop Hotel Metro swaps Sippin' Santa for its own Die Hard Christmas takeover this year, decking the sixth floor out in action-movie holiday kitsch with a themed cocktail list." },
      { name: "Twisted Santa's Ice Camp at Twisted Fisherman", where: "Menomonee Valley", badge: "Opens Nov 28", dates: "Opened Saturday, Nov. 28, 2026. No closing date was published as of Dec. 3; the private heated domes run until mid-March.", hours: "Not published for the pop-up; call 414-384-2722 for dome bookings.", price: "Bar is walk-in. Private heated domes are reserved through the restaurant's dome page.", address: "1200 W. Canal St., Milwaukee, WI 53233", url: "https://www.twistedfisherman.com/twisted-santas-ice-camp", tip: "The domes are the draw here: book one for a group and treat the bar as the warm-up.", description: "The riverside crab shack turned holiday camp again this year, with 'festive drinks, delicious food specials' and holiday decor, plus rentable heated domes along the Menomonee River." },
      { name: "The Mean One: Holiday Pop-Up at Newsroom Pub", where: "Downtown / East Town", badge: "Nov 20 to mid-January", dates: "Launched Friday, Nov. 20, 2026 and, in the pub's words, \"the mischief runs through mid-January.\" Local press pins the last night as Jan. 16, 2027; the pub has not printed an exact date.", hours: "Tuesday to Saturday, 4 p.m. to close. Closed Sunday and Monday.", price: "No cover is posted. The signature Mean One (vanilla vodka, white hot chocolate, pistachio) is $20 and includes a take-home Grinch mug; other holiday cocktails $14 to $16; Grinch-themed feasts $14 to $19, per the official menu.", address: "137 E. Wells St., Milwaukee, WI 53202", url: "https://www.newsroompub.com/", tip: "The $20 Mean One is the drink to order; it is the only one that comes with the Grinch mug. It is SafeHouse's 'front' bar, so pair it with the spy bar if you are entertaining visitors; the entrance is the Newsroom Pub door on Wells Street.", description: "SafeHouse describes its connected Newsroom Pub as 'a special Grinch-themed holiday pop-up featuring festive decor, themed drinks and feasts, and holiday movies.' Local coverage calls it Grinch Wonderland and names a white-hot-chocolate-and-pistachio signature drink served in a Grinch mug." },
    ],
  },
  {
    id: "bay-view",
    short: "Bay View & South Side",
    kicker: "Bay View & the South Side",
    title: "Bay View and South Side Holiday Bars",
    blurb: "Four locally owned bars with their own traditions: the city's best Tom & Jerry, a Buddy-the-Elf takeover, a hot-chocolate pop-up with fire pits, and heated huts in a lit-up backyard.",
    schemaType: "BarOrPub",
    list: [
      { name: "Tom & Jerry Room at Bryant's Cocktail Lounge", where: "South Side", badge: "Nov 27 to Dec 30", dates: "Tom & Jerrys are poured 5 to 11 p.m. on Nov. 27 and 28; Dec. 3 to 5; Dec. 10 to 12; then every day Dec. 17 to 23 and Dec. 26 to 30, including Mondays Dec. 21 and 28 when the lounge opens specially, per the December calendar on Bryant's site. Not on Sundays Dec. 6 or 13. Closed Christmas Eve and New Year's Day; open Christmas Day 6 to 11 p.m. without Tom & Jerrys. New Year's Eve: $10 cover from 10 p.m. with holiday punch and a midnight toast.", hours: "Tom & Jerry Room 5 to 11 p.m. on the dates above. Lounge hours: Tuesday to Thursday 5 p.m. to midnight, Friday 5 p.m. to 2 a.m., Saturday 3 p.m. to 2 a.m., Sunday 5 p.m. to midnight.", price: "The only cover posted is New Year's Eve, $10 from 10 p.m. with holiday punch and a midnight toast; reservation packages for that night are sold through the events page. Velvet Lounge reservations Friday and Saturday for start times 7 to 10:30 p.m., most tables seating two to four; walk-ins welcome; 20% gratuity on parties of six or more; no groups over eight. 21+ with ID. Tom & Jerrys are bought by drink ticket from your bartender; the price is not posted.", address: "1579 S. 9th St., Milwaukee, WI 53204", url: "https://www.bryantscocktaillounge.com/events", tip: "Skip the first two Sundays: Tom & Jerrys run Thursday to Saturday until Dec. 17, then daily through Dec. 30. Buy the 2026 collectible mug by Milwaukee artist Pete Klockau on your first visit; past years' mugs were gone by mid-December.", description: "Bryant's upstairs Velvet Lounge becomes the Tom & Jerry Room, serving the hot brandy-and-rum holiday classic from house-made batter (Korbel brandy and Diplomático rum) by drink ticket. The oldest holiday bar tradition on this list." },
      { name: "Elf Pop-Up at Lost Whale", where: "Bay View", badge: "2026 dates per local press", dates: "Lost Whale's site says the Elf pop-up 'returns 11/27' and local press lists it through Dec. 31, 2026.", hours: "Bar hours: Monday to Thursday 4 p.m. to midnight; Friday and Saturday 4 p.m. to 2:30 a.m.; Sunday noon to 10 p.m.", price: "Walk-in; no cover is posted. 21+.", address: "2151 S. Kinnickinnic Ave., Milwaukee, WI 53207", url: "https://www.lostwhalemke.com/", tip: "Lost Whale is a short walk from At Random's Magic Forest, so the two make an easy Bay View double.", description: "The Bay View cocktail bar's annual Buddy-the-Elf takeover: wall-to-wall Elf decor and a menu of cocktails named after lines from the movie, per local coverage. Lost Whale's own site confirms only the Nov. 27 return." },
      { name: "Just a Little Cocoa with 'Twas the Nite at Busby's", where: "Bay View", badge: "Fri & Sat in December", dates: "Opens Friday, Dec. 4, 2026 and runs every Friday and Saturday in December, plus Sunday, Dec. 13 (Busby's Gingerbread Village Fest, from noon), Saturday, Dec. 19 (holiday trivia at 2 p.m. and a cookie exchange) and Monday, Dec. 21 (a dark-beer flight for the solstice, from 5 p.m.). Last night is Christmas Eve, Thursday, Dec. 24.", hours: "6 p.m. to close on pop-up nights; earlier on the special dates above.", price: "The Cup: $10 hot chocolate made with Valrhona chocolate and oat milk under toasted Italian meringue, French cruller $2.50 extra, spiked with any shot from Busby's bar if you like.", address: "Inside Busby's, 3475 S. Kinnickinnic Ave., Milwaukee, WI 53207", url: "https://twasthenite.com/", tip: "The hot chocolate and meringue are dairy-free; the meringue has egg, and the crullers have egg, milk and butter. The site says plans can change and to follow the pop-up's Instagram for updates.", description: "'Twas the Nite, the holiday pop-up that ran on Boone & Crockett's patio in past years, has moved to Busby's on the south end of KK for 2026 as a smaller hot-chocolate pop-up with fire pits on the patio and Busby's 25 taps, wine and classic cocktails alongside." },
      { name: "Magic Forest at At Random", where: "Bay View", badge: "Heated huts, through Dec 31", dates: "Reservations opened Nov. 25 and At Random's own page prices the huts through Dec. 31 (the page prints no year). Closed Mondays; At Random is closed Christmas Day and New Year's Day.", hours: "Tuesday to Thursday 5 to 11 p.m.; Friday 5 p.m. to midnight; Saturday 3 p.m. to midnight; Sunday 3 to 11 p.m. Last seating 90 minutes before close; weather dependent.", price: "Heated cocktail huts: $8 per person Sunday to Thursday, $10 Friday and Saturday and every night Dec. 18 to 31, added to your tab, and every guest must order a drink. Picnic tables and fire pits are first come. Kids with parents until 8 p.m., strictly 21+ after.", address: "2501 S. Delaware Ave., Milwaukee, WI 53207", url: "https://www.atrandommke.com/magicforest", tip: "Reserve a hut for any group of four or more; walk-ins can usually get an outdoor table on a weeknight.", description: "The retro lounge's backyard turned 'winter wonderland adorned with twinkling lights,' with heated cocktail huts, first-come outdoor tables, hot drinks and At Random's famous ice-cream cocktails. Visits are limited to 90 minutes and held for 10 minutes past your reservation." },
    ],
  },
  {
    id: "igloos",
    short: "Igloos & Domes",
    kicker: "Book a Dome",
    title: "Movie-Themed Igloos and Heated Domes",
    blurb: "Reserved 90-minute sessions in heated igloos at the Tap Yard's three county-park beer gardens, each themed to a different Christmas movie. Thursday to Saturday only, deposits required.",
    schemaType: "BarOrPub",
    list: [
      { name: "Home Alone 2 Winter Igloos at The Tap Yard, Menomonee Falls", where: "Menomonee Falls", badge: "Nov 27 to Jan 30", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays, plus New Year's Eve, Jan. 1 and Jan. 2 sessions. No sessions Dec. 24 or 25.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.", price: "$60 deposit per igloo (up to eight people) through Humanitix; food and drink ordered à la carte with a 20% gratuity added. A Waukesha County park entrance permit is required for vehicles.", address: "Menomonee Park, W220 N7884 Town Line Rd., Menomonee Falls, WI 53051", url: "https://events.humanitix.com/winter-igloos-menomonee-falls", tip: "The deposit language on the ticket page is inconsistent (refunded, credited or non-refundable in different places); assume it comes off your bill and ask when you arrive.", description: "Heated igloos styled after 'Home Alone 2: Lost in New York,' with a Mistletoe Mimosa, a Wet Bandit raspberry mule, beer buckets and hot chocolate in a commemorative Tap Yard mug." },
      { name: "Home Alone Winter Igloos at The Tap Yard, Muskego", where: "Muskego", badge: "Nov 27 to Jan 30", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays, plus New Year's Eve, Jan. 1 and Jan. 2 sessions. No sessions Dec. 24 or 25.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.", price: "$60 deposit per igloo (up to eight) through Humanitix; à la carte food and drink plus 20% gratuity. County park entrance permit required.", address: "Muskego Park, S83 W20370 Janesville Rd., Muskego, WI 53150", url: "https://events.humanitix.com/winter-igloos-muskego", tip: "Sessions run Thursday to Saturday only, so December weekends go first; weeknight Thursdays are the easiest to book.", description: "The original 'Home Alone' as a heated igloo village at the Muskego Park beer garden, with the same movie-named drinks and beer buckets as the Falls location." },
      { name: "Christmas Vacation Igloos at The Tap Yard, Brookfield", where: "Brookfield", badge: "Nov 27 to Jan 30", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays, plus New Year's Eve, Jan. 1 and Jan. 2 sessions and Thursday-evening slots Feb. 4, 11, 18 and 25. No sessions Dec. 24 or 25.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.", price: "$60 deposit per igloo (up to eight) through Humanitix; à la carte food and drink plus 20% gratuity. County park entrance permit required.", address: "Fox Brook Park, Picnic Area One, 2925 N. Barker Rd., Brookfield, WI 53045", url: "https://events.humanitix.com/winter-igloos-brookfield", tip: "If your group is split between movies, this is the Griswold one: Merry Clarkmas Mimosas and Cousin Eddie's Raspberry Mule.", description: "Griswold-inspired 'National Lampoon's Christmas Vacation' igloos with over-the-top decorations and movie-named drinks, a new theme for 2026 at the Fox Brook beer garden." },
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
      { name: "Noël à Paris at Charles E. Fromage", where: "Washington Heights", badge: "Nov 27 to Dec 31", dates: "The day after Thanksgiving, Friday, Nov. 27, through New Year's Eve, Thursday, Dec. 31, 2026. Confirmed through Dec. 31.", hours: "Tuesday to Saturday, 4 to 10 p.m. Closed Sunday and Monday. The bistro posts any holiday closures on its Google listing rather than its website, so check there before a Christmas-week visit.", price: "Holiday cocktails, wine and cheese boards à la carte; no cover is posted. The bistro seats about 14 inside and last year's edition was first-come, first-served with no reservations; the 2026 page does not say otherwise.", address: "5811 W. Vliet St., Milwaukee, WI 53208", url: "https://charlesefromage.org/", tip: "With roughly 14 seats, arrive at 4 p.m. on a weeknight. The bistro's standing specials are a discounted featured spritz on Tuesdays and half-price bottles of wine on Wednesdays.", description: "The family-owned Vliet Street cheese bistro restyles itself as Montmartre, Paris, in the 1950s, with what its site calls 'a love story suspended in time' and a curated holiday cocktail list served alongside its house-made cheese spreads, jams and boards. The smallest and quietest room on this list, and the only holiday pop-up on the west side." },
      { name: "Merry Mackerel Holiday Village at Holey Mackerel", where: "Greenfield", badge: "Dec 1 to Jan 1, $10", dates: "Tuesday, Dec. 1, 2026 through Friday, Jan. 1, 2027. Santa meet-and-greets inside the clubhouse Dec. 5, 12 and 19, 2 to 6 p.m.", hours: "Holiday Village Tuesday to Sunday, 4 to 10 p.m. Closed Mondays. The clubhouse bar opens at 3 p.m. Tuesday to Sunday and stays open to midnight Friday and Saturday.", price: "$10 per person admission, bought on arrival (no advance timed tickets). Festive cocktails for guests 21 and over with ID; the venue's page invites kids to meet Santa and lists nonalcoholic options \"for the whole family.\"", address: "5401 W. Layton Ave., Greenfield, WI 53220", url: "https://www.holeymackerelmke.com/", tip: "This is the family option on the list: kids walk the lit-up village while adults drink, and the Saturday Santa hours are the busiest. Dress for outdoors.", description: "The Layton Avenue bar and mini-golf spot builds an outdoor holiday village with a $10 gate, decorated displays, a Gumdrop Lane of gingerbread cut-outs and festive cocktails from the clubhouse bar, open six nights a week through New Year's Day." },
      { name: "The Tipsy Elf at the Historic Kuhefuss House", where: "Cedarburg", badge: "Thu to Sat through Dec 26", dates: "Open Thursdays, Fridays and Saturdays through Saturday, Dec. 26, 2026 (it opened in mid-November; the Nov. 12 start comes from local coverage, not the Center's page). Closed Thursday Dec. 17, Thursday Dec. 24 and Friday Dec. 25.", hours: "Evening hours are not printed on the Cultural Center's page; check it or call before a long drive.", price: "No reservations, walk in. 21+ to enter. A fundraiser for the Cedarburg Cultural Center.", address: "W63 N627 Washington Ave., Cedarburg, WI 53012", url: "https://www.cedarburgculturalcenter.org/tipsy-elf", tip: "The house holds 50 people, so Saturday nights can mean a wait; pair it with Cedarburg's Washington Avenue lights a block away.", description: "The Cultural Center's historic Kuhefuss House turned into 'a holiday explosion of twinkling lights, glittering trees and elves everywhere,' with festive cocktails and classic holiday music. Fourth season." },
      { name: "Frosty's Dive Bar at Rollie's Tavern", where: "Brown Deer", badge: "Opens Dec 4", dates: "Opens Friday, Dec. 4, 2026. No closing date was published as of Dec. 3.", hours: "Open daily 11 a.m. to close; kitchen until 9 p.m. (tavern hours; the pop-up page lists none of its own).", price: "Walk-in; no cover is posted.", address: "7751 N. Teutonia Ave., Brown Deer, WI 53209", url: "https://www.rolliestavern.com/holiday-pop-up-bar", tip: "The drink list is a one-page PDF on the pop-up page: six $8 specialty cocktails, three cold (an espresso-gingerbread vodka drink, a tequila-cranberry Christmas on the Beach and a brandy old fashioned for Buddy the Elf) and three hot (Jägermeister cider punch, peanut-butter-whiskey hot chocolate and hot buttered rum). It is a dive bar first; happy hour runs Mon to Thu 3 to 6 p.m.", description: "A North Shore neighborhood tavern promising 'over-the-top Christmas junk' and boozy holiday cocktails, billed on its own page as new at Rollie's for 2026." },
      { name: "Christmas Vacation at Cavelier Wine Bar", where: "Port Washington", badge: "2026 dates per local press", dates: "Friday, Nov. 27 through Thursday, Dec. 31, 2026 per two local outlets; the bar's own events page lists 'November 27 - 31' without a year.", hours: "Bar hours: Monday to Thursday 4 to 9 p.m.; Friday 3 to 10 p.m.; Saturday 1 to 10 p.m.; Sunday noon to 6 p.m.", price: "Walk-in; no cover is posted.", address: "407 E. Jackson St., Port Washington, WI 53074", url: "https://www.cavelierwinebar.com/events-at-cavelier", tip: "About 30 minutes north of downtown; make it the finish to a Cedarburg and Port Washington lights loop. Weekday happy hour is 4 to 6 p.m., and on Sundays bringing a book or a game gets $1 off each drink.", description: "A wine bar 'going full Griswold' again this year, with National Lampoon's Christmas Vacation decorations and a themed cocktail list." },
    ],
  },
];

const faqs = [
  { question: "Is Sippin' Santa in Milwaukee in 2026?", answer: "No. Milwaukee does not appear on the official Sippin' Santa 2026 locations page, and PufferFish, which hosted it in past years, is running its own Die Hard Christmas pop-up instead. The tiki-holiday niche this year is covered by that, the Elf pop-up at Lost Whale in Bay View and Santa's Tipsy Flamingo at Blue Bat Kitchen in the Third Ward." },
  { question: "When is Miracle open in Milwaukee this year?", answer: "Miracle on 2nd Street at The Tin Widow runs Nov. 27, 2026 through Jan. 3, 2027, opening at noon Monday to Friday and 11 a.m. Saturday and Sunday from Dec. 5. It is family-friendly until 3 p.m. daily, with a kids' cocoa bar on December weekends. There is no cover." },
  { question: "Which Milwaukee holiday pop-up bars are free to get into?", answer: "Most are ordinary bars where you pay for drinks rather than to get in, but few pages say so outright, so this guide only states what each venue posts. The Social posts free admission for Santa's Tavern, and Bryant's posts a cover only on New Year's Eve ($10 from 10 p.m.). Every other walk-in bar on the list, including Gremlins at Don's, Sithmas at Movida, Blue Bat, Lost Whale, Miracle at the Tin Widow, Rollie's and Cavelier, has not posted a cover charge either way; Don's and Movida add a 20% service charge to the bill. Six charge to get in or take a deposit: the Jingle Bar is ticketed ($17.50 at most sessions with a welcome drink), Holey Mackerel's village is $10 at the gate, At Random charges $8 to $10 per person for a heated hut, and the Tap Yard's three igloo locations take a $60 deposit per igloo." },
  { question: "Which holiday pop-ups need reservations or tickets?", answer: "The Jingle Bar at Pearl & Cade sells timed 90-minute tickets. The Tap Yard igloos in Menomonee Falls, Muskego and Brookfield are booked by session on Humanitix. At Random's heated huts and Twisted Fisherman's domes should be reserved. Gremlins at Don's and Sithmas at Movida recommend reservations but take walk-ins. Everything else is walk-in, including the roughly 14-seat Noël à Paris at Charles E. Fromage, which did not take reservations last year." },
  { question: "Which Christmas pop-up bars in Milwaukee allow kids?", answer: "Miracle at the Tin Widow is family-friendly until 3 p.m. daily and runs a kids' cocoa bar on December weekends. Gremlins at Don's TV & Repair welcomes all ages. Sithmas at Movida has weekend brunch seatings, but its reservation page prints no age policy, so call ahead. At Random allows children with parents until 8 p.m., and Holey Mackerel's Holiday Village in Greenfield invites kids to its Santa visits with a 21+ bar for the adults. The Tipsy Elf, Bryant's and the Jingle Bar's sessions are 21+; the Jingle Bar had no all-ages sessions on its calendar as of Dec. 3." },
  { question: "Are any of them open on Christmas Eve or Christmas Day?", answer: "Published closures as of Dec. 3: Blue Bat's Santa's Tipsy Flamingo is closed Dec. 24 and 25 and Jan. 1; The Tipsy Elf is closed Dec. 24 and 25; At Random is closed Christmas Day; the Tap Yard igloos only run Thursday to Saturday. The Tin Widow had not posted Christmas Eve or Christmas Day hours yet; it has stayed open on both in recent years. Check the bar's site or socials the day before." },
  { question: "Which pop-ups have heated outdoor seating?", answer: "At Random's Magic Forest has heated cocktail huts in Bay View, and the 'Twas the Nite cocoa pop-up at Busby's keeps fire pits going on the patio. Twisted Fisherman rents private heated domes along the Menomonee River through mid-March, and the Tap Yard's three county-park locations rent movie-themed heated igloos by 90-minute session." },
];

const keyFacts = [
  { label: "Longest run", value: "Tap Yard igloos, Nov. 27 to Jan. 30; Blue Bat's Santa's Tipsy Flamingo to Jan. 10; Miracle at the Tin Widow to Jan. 3" },
  { label: "Cover charges", value: "Only one is posted: Bryant's, $10 on New Year's Eve from 10 p.m. The Social says admission to Santa's Tavern is free. No other bar on this list posts a cover charge either way" },
  { label: "Ticketed or deposit", value: "Jingle Bar $17.50 at most sessions with a drink; Holey Mackerel village $10 at the gate; At Random huts $8 to $10 per person; Tap Yard igloos $60 deposit" },
  { label: "Kid-friendly windows", value: "Tin Widow before 3 p.m.; Don's all day; Holey Mackerel's village (kids invited to meet Santa); At Random before 8 p.m." },
  { label: "Not back in 2026", value: "Sippin' Santa (Milwaukee not on the 2026 list), The Elf Bar at Mo's" },
  { label: "Weeknight bargains", value: "Don's 99-cent burgers Wednesday and 10-cent martinis Thursday; Blue Bat $5 margaritas Monday" },
];

const allItems = SECTIONS.flatMap((s) => s.list.map((item) => ({ ...item, schemaType: s.schemaType, anchor: s.id })));
// Count in the title stays in sync with the list (61 chars at 19 bars).
const TITLE = `Milwaukee Christmas Pop-Up Bars 2026: ${allItems.length} Holiday Bars & Hours`;
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const structuredData = {
  article: {
    "@context": "https://schema.org",
    "@type": "Article",
    "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#key-facts", "#faq"] },
    "headline": TITLE,
    "description": "Every holiday pop-up bar in Milwaukee for 2026: Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and more, with dates, hours and cover.",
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
  const paidEntry = allItems.filter((i) => /per ticket|deposit per igloo|per person/i.test(i.price || "")).length;
  const kidFriendly = allItems.filter((i) => /family|all ages|kids with parents|children/i.test(`${i.dates} ${i.price}`)).length;

  // Each bar is an open editorial entry, not a card: hairline-separated, with
  // the identity column (number, name, neighborhood, run) on the left and the
  // detail column (description, facts, tip, address, link) on the right.
  const ItemCard = ({ item, accent, accentText, index }) => {
    const badgeTone = item.badge ? (/per local press/.test(item.badge) ? c.tanDark : /Ticketed|deposit/i.test(item.badge) ? c.blue2Dark : accentText) : accentText;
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
        <meta name="description" content="Every holiday pop-up bar in Milwaukee for 2026: Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and more, with dates, hours and cover." />
        <meta name="keywords" content="milwaukee christmas pop up bar, holiday pop up bars milwaukee 2026, miracle pop up milwaukee, tin widow miracle, sippin santa milwaukee, christmas bars milwaukee, holiday bars milwaukee, elf bar milwaukee, lost whale elf pop up, at random magic forest, tap yard igloos" />
        <link rel="canonical" href={`${SITE}${PATH}`} />

        <meta property="og:title" content={TITLE} key="og:title" />
        <meta property="og:description" content="Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and every other holiday pop-up bar in Milwaukee, verified against each bar's own site." key="og:description" />
        <meta property="og:url" content={`${SITE}${PATH}`} key="og:url" />
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:image" content={`${SITE}/images/christmas-pop-up-bars-milwaukee-og.png`} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta property="og:image:alt" content="Milwaukee Christmas Pop-Up Bars 2026" key="og:image:alt" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <meta name="twitter:title" content="Milwaukee Christmas Pop-Up Bars 2026" key="twitter:title" />
        <meta name="twitter:description" content="Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and every other holiday pop-up bar in Milwaukee, verified against each bar's own site." key="twitter:description" />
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
              Every holiday pop-up bar in the Milwaukee area this season: Miracle, the Elf bar, movie takeovers, heated huts and igloos, hotel bars and the suburban ones worth a drive. Dates, hours, cover charges and age rules, each checked against the bar&apos;s own site.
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
          {/* At a glance */}
          <section id="key-facts" aria-labelledby="key-facts-heading" style={{ marginBottom: "40px", scrollMarginTop: "90px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "16px" }}>
              <h2 id="key-facts-heading" style={{ color: c.green1, fontSize: "clamp(26px, 4vw, 34px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px" }}>At a Glance</h2>
              <span aria-hidden="true" style={{ fontFamily: SCRIPT, color: c.blue2Dark, fontSize: "26px" }}>the short version</span>
            </div>
            {/* Open editorial rows, no boxes: label column + fact, hairline-separated */}
            <dl style={{ margin: 0, borderTop: `2px solid ${c.green1}` }}>
              {keyFacts.map((k, i) => (
                <div key={i} className="r-gridTemplateColumns" style={{ display: "grid", "--r-gridTemplateColumns-m": "minmax(0, 1fr)", "--r-gridTemplateColumns-t": "220px minmax(0, 1fr)", "--r-gridTemplateColumns-d": "240px minmax(0, 1fr)", gap: "4px 32px", padding: "16px 0", borderBottom: `1px solid ${c.beige}`, alignItems: "start" }}>
                  <dt style={{ color: c.green1, fontFamily: DISPLAY, fontWeight: 400, fontSize: "18px", textTransform: "uppercase", letterSpacing: "0.5px", lineHeight: 1.2, margin: 0 }}>{k.label}</dt>
                  <dd style={{ color: c.ink, fontSize: "15.5px", lineHeight: 1.65, margin: 0, fontFamily: BODY }}>{k.value}</dd>
                </div>
              ))}
            </dl>
            <p style={{ fontSize: "12px", color: "#5b5b5b", margin: "16px 0 0", fontFamily: BODY, lineHeight: 1.6 }}>
              Dates, hours, prices and age rules read on each bar&apos;s own website or ticket page on <time dateTime={UPDATED}>{UPDATED_LABEL}</time>, in three passes (two independent researchers, then a line-by-line editor check). Bars marked &ldquo;per local press&rdquo; had not posted 2026 details on their own sites; confirm before you go. Holiday-week hours change late.
            </p>
          </section>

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
                { name: "Walker's Point", stops: "Miracle at the Tin Widow (2nd St.), Gremlins at Don's TV & Repair (1st St.) and Sithmas at Movida (6th St.) sit within a few blocks of each other. Start at Miracle at noon on a weekday to skip the line, finish at Movida before its 9 p.m. close.", note: "Don's and Movida take reservations; book those two." },
                { name: "Third Ward & Downtown", stops: "Santa's Tipsy Flamingo at Blue Bat (Water St.) and the Jingle Bar at Pearl & Cade (Milwaukee St.) are a short walk apart, with Santa Camp at Camp Bar (Menomonee St.) two blocks from the square, and Santa's Tavern at The Social (Broadway), A Die Hard Christmas at PufferFish (Mason St.), Santa's Speakeasy at The Brewery (Water St. at Highland) and The Mean One at Newsroom Pub (Wells St.) a few blocks north.", note: "Build it around your Jingle Bar ticket time; the rest are walk-in." },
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
