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
const UPDATED = "2026-12-03";
const UPDATED_LABEL = "Dec 3, 2026";

const c = {
  green1: "#2C5235",
  green2: "#547F4B",
  blue2: "#0B77BD",
  cream: "#F7F1E7",
  beige: "#EBDFC1",
  yellow: "#F0A623",
  orange: "#D06828", orangeDark: "#AB5521",
  red: "#7A1E1E",
  tan: "#9E7F4B", tanDark: "#83693E",
  ink: "#20291F",
};

// ---------------------------------------------------------------------------
// DATA — dates, hours, prices and rules below were read on each bar's own
// website or ticket page on Dec 2-3, 2026, in two independent passes. Where a
// bar had not published 2026 details, the card says so and names the source.
// ---------------------------------------------------------------------------

const SECTIONS = [
  {
    id: "downtown",
    kicker: "Third Ward, Downtown & Walker's Point",
    title: "The Big Holiday Pop-Ups Downtown",
    blurb: "Floor-to-ceiling tinsel, movie takeovers, a hotel bar that goes full Santa and a riverside camp with heated domes. All within a short ride of each other, so two or three in a night is realistic.",
    schemaType: "BarOrPub",
    list: [
      { name: "Miracle on 2nd Street at The Tin Widow", where: "Walker's Point", badge: "Nov 27 to Jan 3", dates: "Friday, Nov. 27, 2026 through Sunday, Jan. 3, 2027. Family-friendly until 3 p.m. daily; kids' cocoa bar Saturdays and Sundays in December, 11 a.m. to 3:30 p.m.", hours: "Opens at noon Monday to Friday and 11 a.m. Saturday and Sunday (from Dec. 5), until bar close. Christmas Eve, Christmas Day and New Year's Eve hours were not posted as of Dec. 3.", price: "No cover. Cocktails à la carte from the national Miracle menu; collectible mugs sold separately.", address: "703 S. 2nd St., Milwaukee, WI 53204", url: "https://tinwidow.com/", tip: "Weekday afternoons right at noon are the only reliably line-free window. The mugs sell out before Christmas most years.", description: "Milwaukee's franchise of the national Miracle pop-up, a Walker's Point fixture since 2018 and back again for 2026. The Tin Widow is wrapped in lights and ornaments wall to wall and pours the national Miracle holiday cocktail list in its collectible glassware. This is the one most out-of-towners mean when they ask about 'the Christmas bar.'" },
      { name: "The Jingle Bar at Pearl & Cade", where: "Third Ward", badge: "Ticketed, Dec 3 to 19", dates: "Thursday, Dec. 3 through Saturday, Dec. 19, 2026 on the ticket calendar (two local outlets list it through Dec. 23; the ticket page is the one to trust). Brunch with Santa on Sunday, Dec. 13.", hours: "90-minute ticketed sessions; times vary by date on the ticket calendar, with family sessions on some afternoons. Arrive within 10 minutes of your slot.", price: "Regular ticket $16.50 to $20 including one welcome cocktail or mocktail; add-ons for premium seats, queue jump, Santa hats and mugs. Non-refundable. Regular sessions are strictly 21+; family sessions are all ages.", address: "219 N. Milwaukee St., Milwaukee, WI 53202", url: "https://events.thejinglebars.com/events/jinglebar/2507449", tip: "Book the welcome drink into your plan: the ticket covers the first round, everything after is on your tab, and the queue-jump add-on is not worth it on weeknights.", description: "A touring ticketed pop-up (the same operator ran The Elf Bar in past years) that turns Pearl & Cade in the Third Ward into a Christmas bar for three weeks, with a welcome cocktail built into the ticket. The ticket page says a new team has taken over the Milwaukee edition for 2026." },
      { name: "Santa's Tipsy Flamingo at Blue Bat Kitchen & Tequilaria", where: "Third Ward", badge: "Dec 4 to Jan 10", dates: "Friday, Dec. 4, 2026 through Sunday, Jan. 10, 2027. Closed Dec. 12, Dec. 24 and 25, Jan. 1 and Jan. 4; opens at 3 p.m. on Dec. 14. Holiday toy drive Dec. 4 to 10; festive drag brunch Sunday, Dec. 6.", hours: "Daily 11 a.m. to 9 p.m.", price: "No cover. Five holiday cocktails with spirit-free versions; weekly specials include $5 house margaritas Mondays, $15 margarita flights Wednesdays and $3 'Drunk Uncle' shots Thursdays. Reservations taken through the pop-up page.", address: "249 N. Water St., Milwaukee, WI 53202", url: "https://bluebatkitchen.com/holiday-pop-up", tip: "It runs the latest of the downtown pop-ups, so it is the one to save for the week after New Year's.", description: "The Water Street tequila bar under disco balls, twinkle lights and tropical holiday decor, with a five-drink festive menu that leans tequila and mezcal rather than peppermint schnapps." },
      { name: "Gremlins Holiday Spectacular at Don's TV & Repair", where: "Walker's Point", badge: "Dec 2 to 30", dates: "Wednesday, Dec. 2 through Wednesday, Dec. 30, 2026.", hours: "Wednesday and Thursday 5 to 8:30 p.m.; Friday brunch 11 a.m. to 2 p.m. and dinner 4 to 9:30 p.m.; Saturday brunch 10 a.m. to 2 p.m. and dinner 4 to 9:30 p.m.; Sunday brunch 10 a.m. to 2 p.m. and dinner 4 to 8 p.m.", price: "No cover; a 20% service charge is added to every bill. 'Service appointments' (reservations) recommended; walk-ins seated up to eight; groups of nine or more by email. All ages welcome.", address: "1100 S. 1st St., Milwaukee, WI 53204", url: "https://www.donsmke.com/gremlins-holiday-reservations", tip: "Wednesday is 99-cent burger night and Thursday is 10-cent martini night inside the pop-up, which makes a weeknight visit the cheapest festive night out in the city.", description: "The hidden speakeasy behind a fake TV-repair shop becomes 'Mischief in Milwaukee,' a Gremlins-movie Christmas takeover with boozy holiday shakes and weeknight specials. Kids are welcome, which is unusual for a speakeasy." },
      { name: "A Skywalker Family Sithmas at Movida, Hotel Madrid", where: "Walker's Point", badge: "Dec 2 to 30", dates: "Wednesday, Dec. 2 through Wednesday, Dec. 30, 2026. Closed Mondays and Tuesdays.", hours: "Wednesday to Friday 4 to 9 p.m.; Saturday 11 a.m. to 2 p.m. and 4 to 9 p.m.; Sunday 10 a.m. to 2 p.m. and 4 to 9 p.m.", price: "No cover; a 20% service charge is included. Reservations recommended through the Sithmas booking page. Billed as a family holiday bar.", address: "600 S. 6th St., Milwaukee, WI 53204", url: "https://www.hotelmadridmke.com/sithmas-reservations", tip: "Weekend brunch hours are the family window; evenings skew to the cantina crowd.", description: "Hotel Madrid's tapas bar dressed as a Star Wars holiday cantina, with decor 'honoring the Skywalkers, their allies and their frenemies,' galactic tapas and cantina cocktails. A new theme for 2026 from the team that ran the Bar Far Far Away pop-ups." },
      { name: "Santa's Tavern at The Social American Tavern", where: "Downtown / East Town", badge: "Free, Thu to Sat", dates: "Friday, Nov. 27 through Saturday, Dec. 26, 2026, Thursdays, Fridays and Saturdays only. DJ nights Dec. 5 and Dec. 19.", hours: "6 p.m. to midnight on pop-up nights.", price: "Free admission, no reservations required. Nine holiday cocktails priced on the page: Santa's Little Secret peppermint White Russian $13, Mistletoe Mule $14, Old Saint Nick cinnamon-apple Old Fashioned $16, The Nutcracker pecan espresso martini $16.", address: "611 N. Broadway, Milwaukee, WI 53202 (Hilton Garden Inn)", url: "https://www.thesocialmke.com/santas-tavern", tip: "Hotel-bar pop-ups rarely have a line. This is the backup when the Tin Widow queue is out the door.", description: "The Hilton Garden Inn's restaurant bar decked out for Christmas for a second year, with a full priced holiday cocktail list and the most predictable seating of any pop-up on this page." },
      { name: "Twisted Santa's Ice Camp at Twisted Fisherman", where: "Menomonee Valley", badge: "Opens Nov 28", dates: "Opened Saturday, Nov. 28, 2026. No closing date was published as of Dec. 3; the private heated domes run until mid-March.", hours: "Not published for the pop-up; call 414-384-2722 for dome bookings.", price: "Bar is walk-in. Private heated domes are reserved through the restaurant's dome page.", address: "1200 W. Canal St., Milwaukee, WI 53233", url: "https://www.twistedfisherman.com/twisted-santas-ice-camp", tip: "The domes are the draw here: book one for a group and treat the bar as the warm-up.", description: "The riverside crab shack turned holiday camp again this year, with 'festive drinks, delicious food specials' and holiday decor, plus rentable heated domes along the Menomonee River." },
      { name: "The Mean One: Holiday Pop-Up at Newsroom Pub", where: "Downtown / East Town", badge: "Tue to Sat, dates per local press", dates: "Local press lists the Grinch takeover running Nov. 20, 2026 through Jan. 16, 2027. SafeHouse's own site confirms the pop-up and its hours but does not print the dates; the pub's own site could not be reached.", hours: "Tuesday to Saturday, 4 p.m. to close, per SafeHouse's site.", price: "Not published.", address: "137 E. Wells St., Milwaukee, WI 53202", url: "https://www.safe-house.com/", tip: "It is SafeHouse's 'front' bar, so pair it with the spy bar if you are entertaining visitors; the entrance is the Newsroom Pub door on Wells Street.", description: "SafeHouse describes its connected Newsroom Pub as 'a special Grinch-themed holiday pop-up featuring festive decor, themed drinks and feasts, and holiday movies.' Local coverage calls it Grinch Wonderland and names a white-hot-chocolate-and-pistachio signature drink served in a Grinch mug." },
    ],
  },
  {
    id: "bay-view",
    kicker: "Bay View & the South Side",
    title: "Bay View and South Side Holiday Bars",
    blurb: "Four locally owned bars with their own traditions: the city's best Tom & Jerry, a Buddy-the-Elf takeover, a hot-chocolate pop-up with fire pits, and heated huts in a lit-up backyard.",
    schemaType: "BarOrPub",
    list: [
      { name: "Tom & Jerry Room at Bryant's Cocktail Lounge", where: "South Side", badge: "From Nov 27", dates: "Opens Friday, Nov. 27, 2026. Bryant's posts the December schedule as a calendar image on its holiday-hours page; local press lists the room running every weekend in December, with added weeknights, through Dec. 30. New Year's Eve: $10 cover from 10 p.m. with holiday punch and a midnight toast.", hours: "Within lounge hours: Tuesday to Thursday 5 p.m. to midnight, Friday 5 p.m. to 2 a.m., Saturday 3 p.m. to 2 a.m., Sunday 5 p.m. to midnight.", price: "No cover except New Year's Eve, when reservation packages are sold through the events page. No groups over eight. 21+ with ID. Tom & Jerrys are bought by drink ticket from the bartender; the price is not posted.", address: "1579 S. 9th St., Milwaukee, WI 53204", url: "https://www.bryantscocktaillounge.com/events", tip: "Buy the 2026 collectible mug by Milwaukee artist Pete Klockau on your first visit; past years' mugs were gone by mid-December.", description: "Bryant's upstairs room becomes the Tom & Jerry Room, serving the hot brandy-and-rum holiday classic from house-made batter (Korbel brandy and Diplomático rum) by drink ticket. The oldest holiday bar tradition on this list." },
      { name: "Elf Pop-Up at Lost Whale", where: "Bay View", badge: "2026 dates per local press", dates: "Lost Whale's site says the Elf pop-up 'returns 11/27' and local press lists it through Dec. 31, 2026.", hours: "Bar hours: Monday to Thursday 4 p.m. to midnight; Friday and Saturday 4 p.m. to 2:30 a.m.; Sunday noon to 10 p.m.", price: "No cover; walk-in. 21+.", address: "2151 S. Kinnickinnic Ave., Milwaukee, WI 53207", url: "https://www.lostwhalemke.com/", tip: "Lost Whale is a short walk from At Random's Magic Forest, so the two make an easy Bay View double.", description: "The Bay View cocktail bar's annual Buddy-the-Elf takeover: wall-to-wall Elf decor and a menu of cocktails named after lines from the movie, per local coverage. Lost Whale's own site confirms only the Nov. 27 return." },
      { name: "Just a Little Cocoa with 'Twas the Nite at Busby's", where: "Bay View", badge: "Fri & Sat in December", dates: "Opens Friday, Dec. 4, 2026 and runs every Friday and Saturday in December, plus Sunday, Dec. 13 (Busby's Gingerbread Village Fest, from noon), Saturday, Dec. 19 (holiday trivia at 2 p.m. and a cookie exchange) and Monday, Dec. 21 (a dark-beer flight for the solstice, from 5 p.m.). Last night is Christmas Eve, Thursday, Dec. 24.", hours: "6 p.m. to close on pop-up nights; earlier on the special dates above.", price: "No cover stated. The Cup: $10 hot chocolate made with Valrhona chocolate and oat milk under toasted Italian meringue, French cruller $2.50 extra, spiked with any shot from Busby's bar if you like.", address: "Inside Busby's, 3475 S. Kinnickinnic Ave., Milwaukee, WI 53207", url: "https://twasthenite.com/", tip: "The hot chocolate is dairy-free but the meringue and crullers are not; the site says plans can change and to follow the pop-up's Instagram for updates.", description: "'Twas the Nite, the holiday pop-up that ran on Boone & Crockett's patio in past years, has moved to Busby's on the south end of KK for 2026 as a smaller hot-chocolate pop-up with fire pits on the patio and Busby's 25 taps, wine and classic cocktails alongside." },
      { name: "Magic Forest at At Random", where: "Bay View", badge: "Heated huts, through Dec 31", dates: "Reservations opened Nov. 25 and local press lists it through Dec. 31, 2026; At Random's page gives hours and hut pricing without a year. Closed Mondays; At Random is closed Christmas Day and New Year's Day.", hours: "Tuesday to Thursday 5 to 11 p.m.; Friday 5 p.m. to midnight; Saturday 3 p.m. to midnight; Sunday 3 to 11 p.m. Last seating 90 minutes before close; weather dependent.", price: "Heated cocktail huts: $8 per person Sunday to Thursday, $10 Friday and Saturday and every night Dec. 18 to 31, added to your tab, and every guest must order a drink. Picnic tables and fire pits are first come. Kids with parents until 8 p.m., strictly 21+ after.", address: "2501 S. Delaware Ave., Milwaukee, WI 53207", url: "https://www.atrandommke.com/magicforest", tip: "Reserve a hut for any group of four or more; walk-ins can usually get an outdoor table on a weeknight.", description: "The retro lounge's backyard turned 'winter wonderland adorned with twinkling lights,' with heated cocktail huts, first-come outdoor tables, hot drinks and At Random's famous ice-cream cocktails. Visits are limited to 90 minutes and held for 10 minutes past your reservation." },
    ],
  },
  {
    id: "igloos",
    kicker: "Book a Dome",
    title: "Movie-Themed Igloos and Heated Domes",
    blurb: "Reserved 90-minute sessions in heated igloos at the Tap Yard's three county-park beer gardens, each themed to a different Christmas movie. Thursday to Saturday only, deposits required.",
    schemaType: "BarOrPub",
    list: [
      { name: "Home Alone 2 Winter Igloos at The Tap Yard, Menomonee Falls", where: "Menomonee Falls", badge: "Nov 27 to Jan 30", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays. First bookable session Thursday, Dec. 3.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.", price: "$60 deposit per igloo (up to eight people) through Humanitix; food and drink ordered à la carte with a 20% gratuity added. A Waukesha County park entrance permit is required for vehicles.", address: "Menomonee Park, W220 N7884 Town Line Rd., Menomonee Falls, WI 53051", url: "https://events.humanitix.com/winter-igloos-menomonee-falls", tip: "The deposit language on the ticket page is inconsistent (refunded, credited or non-refundable in different places); assume it comes off your bill and ask when you arrive.", description: "Heated igloos styled after 'Home Alone 2: Lost in New York,' with a Mistletoe Mimosa, a Wet Bandit raspberry mule, beer buckets and hot chocolate in a commemorative Tap Yard mug." },
      { name: "Home Alone Winter Igloos at The Tap Yard, Muskego", where: "Muskego", badge: "Nov 27 to Jan 30", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.", price: "$60 deposit per igloo (up to eight) through Humanitix; à la carte food and drink plus 20% gratuity. County park entrance permit required.", address: "Muskego Park, S83 W20370 Janesville Rd., Muskego, WI 53150", url: "https://events.humanitix.com/winter-igloos-muskego", tip: "Sessions run Thursday to Saturday only, so December weekends go first; weeknight Thursdays are the easiest to book.", description: "The original 'Home Alone' as a heated igloo village at the Muskego Park beer garden, with the same movie-named drinks and beer buckets as the Falls location." },
      { name: "Christmas Vacation Igloos at The Tap Yard, Brookfield", where: "Brookfield", badge: "Nov 27 to Jan 30", dates: "Friday, Nov. 27, 2026 through Saturday, Jan. 30, 2027, Thursdays to Saturdays, with some February evening slots listed.", hours: "Three 90-minute sessions: 5 to 6:30 p.m., 6:45 to 8:15 p.m. and 8:30 to 10 p.m.", price: "$60 deposit per igloo (up to eight) through Humanitix; à la carte food and drink plus 20% gratuity. County park entrance permit required.", address: "Fox Brook Park, Picnic Area One, 2925 N. Barker Rd., Brookfield, WI 53045", url: "https://events.humanitix.com/winter-igloos-brookfield", tip: "If your group is split between movies, this is the Griswold one: Merry Clarkmas Mimosas and Cousin Eddie's Raspberry Mule.", description: "Griswold-inspired 'National Lampoon's Christmas Vacation' igloos with over-the-top decorations and movie-named drinks, a new theme for 2026 at the Fox Brook beer garden." },
    ],
  },
  {
    id: "suburbs",
    kicker: "Worth the Drive",
    title: "Suburban and Day-Trip Holiday Bars",
    blurb: "A historic-house elf bar in Cedarburg, a dive bar gone full holiday in Brown Deer and a Griswold wine bar in Port Washington.",
    schemaType: "BarOrPub",
    list: [
      { name: "The Tipsy Elf at the Historic Kuhefuss House", where: "Cedarburg", badge: "Thu to Sat through Dec 26", dates: "Open Thursdays, Fridays and Saturdays through Saturday, Dec. 26, 2026 (it opened in mid-November; the Nov. 12 start comes from local coverage, not the Center's page). Closed Thursday Dec. 17, Thursday Dec. 24 and Friday Dec. 25.", hours: "Evening hours are not printed on the Cultural Center's page; check it or call before a long drive.", price: "No reservations, walk in. 21+ to enter. A fundraiser for the Cedarburg Cultural Center.", address: "W63 N627 Washington Ave., Cedarburg, WI 53012", url: "https://www.cedarburgculturalcenter.org/tipsy-elf", tip: "Pair it with Cedarburg's Washington Avenue lights and the Festive Friday Eves; the house is a block from the shops.", description: "The Cultural Center's historic Kuhefuss House turned into 'a holiday explosion of twinkling lights, glittering trees and elves everywhere,' with festive cocktails and classic holiday music. Fourth season." },
      { name: "Frosty's Dive Bar at Rollie's Tavern", where: "Brown Deer", badge: "Opens Dec 4", dates: "Opens Friday, Dec. 4, 2026. No closing date was published as of Dec. 3.", hours: "Pop-up hours are not posted; the tavern's regular hours apply.", price: "No cover; walk-in.", address: "7751 N. Teutonia Ave., Brown Deer, WI 53209", url: "https://www.rolliestavern.com/holiday-pop-up-bar", tip: "The drink list is a PDF on the pop-up page; it is a dive bar first, so expect shots and boozy cocoa rather than a mixology program.", description: "A North Shore neighborhood tavern promising 'over-the-top Christmas junk' and boozy holiday cocktails, billed on its own page as new at Rollie's for 2026." },
      { name: "Christmas Vacation at Cavelier Wine Bar", where: "Port Washington", badge: "2026 dates per local press", dates: "Friday, Nov. 27 through Thursday, Dec. 31, 2026 per two local outlets; the bar's own events page lists 'November 27 - 31' without a year.", hours: "Bar hours: Monday to Thursday 4 to 9 p.m.; Friday 3 to 10 p.m.; Saturday 1 to 10 p.m.; Sunday noon to 6 p.m.", price: "No cover; walk-in.", address: "407 E. Jackson St., Port Washington, WI 53074", url: "https://www.cavelierwinebar.com/events-at-cavelier", tip: "About 30 minutes north of downtown; make it the finish to a Cedarburg and Port Washington lights loop.", description: "A wine bar 'going full Griswold' again this year, with National Lampoon's Christmas Vacation decorations and a themed cocktail list." },
    ],
  },
];

const notThisYear = [
  { name: "Sippin' Santa", note: "Milwaukee is not on the official Sippin' Santa 2026 locations list, and PufferFish (its past host) has no Sippin' Santa content. Local press says PufferFish plans a 'Die Hard' holiday pop-up with dates to be announced on Instagram only." },
  { name: "The Elf Bar at Mo's Irish Pub", note: "The ticket pages show no 2026 dates; the same operator is running The Jingle Bar at Pearl & Cade instead." },
  { name: "Santa Camp at Camp Bar", note: "Camp Bar's Santa Camp page carried no 2026 dates as of Dec. 3 and the pop-up appears in only one local roundup this year (Dec. 1 to mid-January, with a pub crawl Dec. 12). The Third Ward location is hosting the Christmas in the Ward after-party on Dec. 4, so expect decor there at minimum." },
  { name: "Who's-Ville at Who's on Third", note: "No 2026 holiday pop-up on the bar's site as of Dec. 3." },
  { name: "Snomad Winter Pub at Nomad World Pub", note: "Nomad's site lists December 'Snow Glow' parties and a '12 Bars of Christmas' crawl on Dec. 12 but no 2026 Snomad transformation." },
  { name: "Home for the Holidays at Hubbard Park Lodge", note: "The lodge's pop-up page lists Thursday to Sunday 4 to 9 p.m. hours and heated domes, but its menu is still the 2025 file and no 2026 dates are posted." },
  { name: "'Twas the Nite at Boone & Crockett", note: "The riverside patio bar's holiday pop-up has moved: the 'Twas the Nite site now points to a hot-chocolate pop-up inside Busby's in Bay View (listed above). Boone & Crockett's own site could not be reached, so whether the Water Street patio runs a holiday bar of its own this year is unconfirmed." },
  { name: "Noël à Paris at Charles E. Fromage", note: "Local press lists the 1950s-Montmartre cheese-bar pop-up through Dec. 31, 2026, but the restaurant's site could not be reached to confirm." },
];

const faqs = [
  { question: "Is Sippin' Santa in Milwaukee in 2026?", answer: "No. Milwaukee does not appear on the official Sippin' Santa 2026 locations page, and PufferFish, which hosted it in past years, has no Sippin' Santa listing. The tiki-holiday niche this year is covered by the Elf pop-up at Lost Whale in Bay View and Santa's Tipsy Flamingo at Blue Bat Kitchen in the Third Ward." },
  { question: "When is Miracle open in Milwaukee this year?", answer: "Miracle on 2nd Street at The Tin Widow runs Nov. 27, 2026 through Jan. 3, 2027, opening at noon Monday to Friday and 11 a.m. Saturday and Sunday from Dec. 5. It is family-friendly until 3 p.m. daily, with a kids' cocoa bar on December weekends. There is no cover." },
  { question: "Which Milwaukee holiday pop-up bars are free to get into?", answer: "Most of them. Miracle at the Tin Widow, Santa's Tavern at The Social, Gremlins at Don's, Sithmas at Movida, Santa's Tipsy Flamingo at Blue Bat, the Elf pop-up at Lost Whale, Bryant's Tom & Jerry Room (except New Year's Eve), the 'Twas the Nite cocoa pop-up at Busby's, The Tipsy Elf, Frosty's Dive Bar at Rollie's and Cavelier have no cover. The Jingle Bar is ticketed ($16.50 to $20 with a welcome drink), At Random charges $8 to $10 per person for a heated hut, and the Tap Yard igloos take a $60 deposit per igloo." },
  { question: "Which holiday pop-ups need reservations or tickets?", answer: "The Jingle Bar at Pearl & Cade sells timed 90-minute tickets. The Tap Yard igloos in Menomonee Falls, Muskego and Brookfield are booked by session on Humanitix. At Random's heated huts and Twisted Fisherman's domes should be reserved. Gremlins at Don's and Sithmas at Movida recommend reservations but take walk-ins. Everything else is walk-in." },
  { question: "Which Christmas pop-up bars in Milwaukee allow kids?", answer: "Miracle at the Tin Widow is family-friendly until 3 p.m. daily and runs a kids' cocoa bar on December weekends. Gremlins at Don's TV & Repair welcomes all ages. Sithmas at Movida is billed as a family holiday bar, with weekend brunch hours. At Random allows children with parents until 8 p.m. The Jingle Bar's family-friendly sessions are all ages. The Tipsy Elf and Bryant's are 21+, and the Jingle Bar's regular sessions are 21+." },
  { question: "Are any of them open on Christmas Eve or Christmas Day?", answer: "Published closures as of Dec. 3: Blue Bat's Santa's Tipsy Flamingo is closed Dec. 24 and 25 and Jan. 1; The Tipsy Elf is closed Dec. 24 and 25; At Random is closed Christmas Day; the Tap Yard igloos only run Thursday to Saturday. The Tin Widow had not posted Christmas Eve or Christmas Day hours yet; it has stayed open on both in recent years. Check the bar's site or socials the day before." },
  { question: "Which pop-ups have heated outdoor seating?", answer: "At Random's Magic Forest has heated cocktail huts in Bay View, and the 'Twas the Nite cocoa pop-up at Busby's keeps fire pits going on the patio. Twisted Fisherman rents private heated domes along the Menomonee River through mid-March, and the Tap Yard's three county-park locations rent movie-themed heated igloos by 90-minute session." },
];

const keyFacts = [
  { label: "Longest run", value: "Tap Yard igloos, Nov. 27 to Jan. 30; Blue Bat's Santa's Tipsy Flamingo to Jan. 10; Miracle at the Tin Widow to Jan. 3" },
  { label: "No cover", value: "Miracle, Santa's Tavern, Gremlins, Sithmas, Blue Bat, Lost Whale, Bryant's, Busby's cocoa pop-up, Tipsy Elf, Rollie's, Cavelier" },
  { label: "Ticketed or deposit", value: "Jingle Bar $16.50 to $20 with a drink; At Random huts $8 to $10 per person; Tap Yard igloos $60 deposit" },
  { label: "Kid-friendly windows", value: "Tin Widow before 3 p.m.; Don's and Movida all day; At Random before 8 p.m.; Jingle Bar family sessions" },
  { label: "Not back in 2026", value: "Sippin' Santa (Milwaukee not on the 2026 list), The Elf Bar at Mo's" },
  { label: "Weeknight bargains", value: "Don's 99-cent burgers Wednesday and 10-cent martinis Thursday; Blue Bat $5 margaritas Monday" },
];

const allItems = SECTIONS.flatMap((s) => s.list.map((item) => ({ ...item, schemaType: s.schemaType, anchor: s.id })));
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const structuredData = {
  article: {
    "@context": "https://schema.org",
    "@type": "Article",
    "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#key-facts", "#faq"] },
    "headline": "Milwaukee Christmas Pop-Up Bars 2026: Dates, Hours & Tickets",
    "description": "Every holiday pop-up bar in Milwaukee for 2026: Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and more, with dates, hours and cover.",
    "image": `${SITE}/images/christmas-pop-up-bars-milwaukee-og.svg`,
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
  const Tag = ({ bg, color, children }) => (
    <span style={{ backgroundColor: bg, color, padding: "4px 12px", borderRadius: "999px", fontSize: "12px", fontWeight: "600", fontFamily: BODY, letterSpacing: "0.3px" }}>{children}</span>
  );

  const ItemCard = ({ item }) => (
    <div id={slug(item.name)} style={{ backgroundColor: "#fff", borderRadius: "18px", padding: "26px", marginBottom: "20px", border: `1px solid ${c.beige}`, boxShadow: "0 1px 2px rgba(32,41,31,0.04)", scrollMarginTop: "80px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "14px" }}>
        <h3 style={{ color: c.green1, fontSize: "24px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", margin: 0, lineHeight: 1.1 }}>{item.name}</h3>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {item.badge && <Tag bg={/per local press/.test(item.badge) ? c.tanDark : c.red} color="#fff">{item.badge}</Tag>}
          <Tag bg={c.green2} color="#fff">{item.where}</Tag>
        </div>
      </div>
      <p style={{ color: "#4a4a4a", fontSize: "15px", lineHeight: 1.75, marginBottom: "14px", fontFamily: BODY }}>{item.description}</p>
      {item.dates || item.hours || item.price ? (
        <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "6px 14px", margin: "0 0 12px", fontSize: "14px", lineHeight: 1.5, fontFamily: BODY }}>
          {item.dates && (<><dt style={{ color: c.green1, fontWeight: 700 }}>When</dt><dd style={{ color: "#444", margin: 0 }}>{item.dates}</dd></>)}
          {item.hours && (<><dt style={{ color: c.green1, fontWeight: 700 }}>Hours</dt><dd style={{ color: "#444", margin: 0 }}>{item.hours}</dd></>)}
          {item.price && (<><dt style={{ color: c.green1, fontWeight: 700 }}>Cost</dt><dd style={{ color: "#444", margin: 0 }}>{item.price}</dd></>)}
        </dl>
      ) : null}
      {item.tip && (
        <div style={{ backgroundColor: c.yellow, padding: "12px 14px", borderRadius: "10px", marginTop: "4px" }}>
          <p style={{ fontSize: "13px", color: c.ink, margin: 0, fontFamily: BODY }}><strong>Local tip:</strong> {item.tip}</p>
        </div>
      )}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", marginTop: "12px" }}>
        {item.address && <span style={{ fontSize: "13px", color: "#6d6d6d", fontFamily: BODY }}>{item.address}</span>}
        {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.name} website (opens in a new tab)`} style={{ color: c.green2, fontSize: "13px", fontWeight: 600, fontFamily: BODY, textDecoration: "none", borderBottom: `1px solid ${c.beige}`, paddingBottom: "1px" }}>Official site <span aria-hidden="true">↗</span></a>}
      </div>
    </div>
  );

  return (
    <>
      <Head>
        <title>Milwaukee Christmas Pop-Up Bars 2026: Dates, Hours &amp; Tickets</title>
        <meta name="description" content="Every holiday pop-up bar in Milwaukee for 2026: Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and more, with dates, hours and cover." />
        <meta name="keywords" content="milwaukee christmas pop up bar, holiday pop up bars milwaukee 2026, miracle pop up milwaukee, tin widow miracle, sippin santa milwaukee, christmas bars milwaukee, holiday bars milwaukee, elf bar milwaukee, lost whale elf pop up, at random magic forest, tap yard igloos" />
        <link rel="canonical" href={`${SITE}${PATH}`} />

        <meta property="og:title" content="Milwaukee Christmas Pop-Up Bars 2026: Dates, Hours & Tickets" key="og:title" />
        <meta property="og:description" content="Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and every other holiday pop-up bar in Milwaukee, verified against each bar's own site." key="og:description" />
        <meta property="og:url" content={`${SITE}${PATH}`} key="og:url" />
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:image" content={`${SITE}/images/christmas-pop-up-bars-milwaukee-og.svg`} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta property="og:image:alt" content="Milwaukee Christmas Pop-Up Bars 2026" key="og:image:alt" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <meta name="twitter:title" content="Milwaukee Christmas Pop-Up Bars 2026" key="twitter:title" />
        <meta name="twitter:description" content="Miracle at the Tin Widow, the Elf bar, Gremlins, Sithmas, heated igloos and every other holiday pop-up bar in Milwaukee, verified against each bar's own site." key="twitter:description" />
        <meta name="twitter:image" content={`${SITE}/images/christmas-pop-up-bars-milwaukee-og.svg`} key="twitter:image" />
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
        <header style={{ background: `linear-gradient(135deg, ${c.red} 0%, ${c.green1} 100%)`, padding: "72px 24px", textAlign: "center" }}>
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <p style={{ color: "#F1AF38", fontSize: "13px", fontWeight: "700", letterSpacing: "4px", marginBottom: "16px", fontFamily: BODY, textTransform: "uppercase" }}>Holiday Season · Updated {UPDATED_LABEL}</p>
            <h1 style={{ color: c.cream, fontSize: "clamp(40px, 7vw, 68px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "18px", lineHeight: 1.05, letterSpacing: "1px" }}>
              Christmas Pop-Up Bars in Milwaukee
            </h1>
            <p style={{ color: c.beige, fontSize: "19px", lineHeight: 1.6, maxWidth: "660px", margin: "0 auto", fontFamily: BODY }}>
              Every holiday pop-up bar in the Milwaukee area for the 2026 season: Miracle, the Elf bar, movie takeovers, heated huts and igloos, hotel bars and the suburban ones worth a drive. {allItems.length} bars with dates, hours, cover charges and age rules, each checked against the bar&apos;s own site.
            </p>
          </div>
        </header>

        <div style={{ backgroundColor: "#fff", borderBottom: `1px solid ${c.beige}`, padding: "20px 24px" }}>
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <p style={{ fontSize: "12px", fontWeight: "700", color: c.green1, marginBottom: "12px", letterSpacing: "1.5px", fontFamily: BODY }}>JUMP TO</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 12px", alignItems: "center" }}>
              {SECTIONS.map((s, i) => (
                <React.Fragment key={s.id}>
                  {i > 0 && <span aria-hidden="true" style={{ color: c.beige }}>|</span>}
                  <a href={`#${s.id}`} style={{ color: c.green2, fontSize: "14px", fontWeight: 600, fontFamily: BODY }}>{s.title}</a>
                </React.Fragment>
              ))}
              <span aria-hidden="true" style={{ color: c.beige }}>|</span>
              <a href="#not-this-year" style={{ color: c.green2, fontSize: "14px", fontWeight: 600, fontFamily: BODY }}>Not Back This Year</a>
              <span aria-hidden="true" style={{ color: c.beige }}>|</span>
              <a href="#faq" style={{ color: c.green2, fontSize: "14px", fontWeight: 600, fontFamily: BODY }}>FAQ</a>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "820px", margin: "0 auto", padding: "48px 24px" }}>
          <section id="key-facts" aria-labelledby="key-facts-heading" style={{ backgroundColor: "#fff", border: `1px solid ${c.beige}`, padding: "24px 26px", borderRadius: "16px", marginBottom: "36px", scrollMarginTop: "80px" }}>
            <h2 id="key-facts-heading" style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 16px", fontFamily: BODY }}>Key Facts</h2>
            <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "10px 18px", margin: 0, fontSize: "14px", lineHeight: 1.5, fontFamily: BODY }}>
              <dt style={{ color: c.green1, fontWeight: "700" }}>Covers</dt>
              <dd style={{ color: "#444", margin: 0 }}>Holiday pop-up bars and bar takeovers running in the Milwaukee area in December 2026 ({allItems.length} bars), plus the ones not returning</dd>
              {keyFacts.map((k, i) => (
                <React.Fragment key={i}>
                  <dt style={{ color: c.green1, fontWeight: "700" }}>{k.label}</dt>
                  <dd style={{ color: "#444", margin: 0 }}>{k.value}</dd>
                </React.Fragment>
              ))}
            </dl>
            <p style={{ fontSize: "11px", color: "#6d6d6d", margin: "16px 0 0", fontFamily: BODY }}>
              Dates, hours, prices and age rules read on each bar&apos;s own website or ticket page on <time dateTime={UPDATED}>{UPDATED_LABEL}</time>, in two independent passes. Bars marked &ldquo;per local press&rdquo; had not posted 2026 details on their own sites; confirm before you go. Holiday-week hours change late.
            </p>
          </section>

          <NewsletterCTA />

          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} style={{ marginBottom: "52px", scrollMarginTop: "80px" }}>
              <p style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>{section.kicker}</p>
              <h2 style={{ color: c.green1, fontSize: "clamp(28px, 4vw, 38px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "10px", letterSpacing: "0.5px", lineHeight: 1.1 }}>{section.title}</h2>
              <p style={{ color: "#666", fontSize: "16px", lineHeight: 1.7, marginBottom: "26px", fontFamily: BODY }}>{section.blurb}</p>
              {section.list.map((item, i) => <ItemCard key={i} item={item} />)}
            </section>
          ))}

          <section id="not-this-year" aria-labelledby="not-this-year-heading" style={{ marginBottom: "52px", scrollMarginTop: "80px" }}>
            <p style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>Before You Drive Over</p>
            <h2 id="not-this-year-heading" style={{ color: c.green1, fontSize: "clamp(28px, 4vw, 38px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "10px", letterSpacing: "0.5px", lineHeight: 1.1 }}>Not Back, or Not Confirmed, for 2026</h2>
            <p style={{ color: "#666", fontSize: "16px", lineHeight: 1.7, marginBottom: "20px", fontFamily: BODY }}>Pop-ups people still search for that are not running this year, or had posted nothing official by {UPDATED_LABEL}.</p>
            <div style={{ backgroundColor: "#fff", border: `1px solid ${c.beige}`, borderRadius: "16px", padding: "8px 26px" }}>
              {notThisYear.map((n, i) => (
                <div key={i} style={{ padding: "16px 0", borderBottom: i < notThisYear.length - 1 ? `1px solid ${c.beige}` : "none" }}>
                  <h3 style={{ color: c.green1, fontSize: "16px", fontWeight: "700", margin: "0 0 4px", fontFamily: BODY }}>{n.name}</h3>
                  <p style={{ color: "#555", fontSize: "14px", lineHeight: 1.6, margin: 0, fontFamily: BODY }}>{n.note}</p>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: "52px" }}>
            <h2 style={{ color: c.green1, fontSize: "28px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "18px", letterSpacing: "0.5px" }}>More Milwaukee Guides</h2>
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

          <section id="faq" style={{ marginBottom: "52px", scrollMarginTop: "80px" }}>
            <h2 style={{ color: c.green1, fontSize: "clamp(28px, 4vw, 38px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "24px", letterSpacing: "0.5px" }}>Frequently Asked Questions</h2>
            {faqs.map((faq, i) => (
              <div key={i} style={{ marginBottom: "16px", backgroundColor: "#fff", padding: "22px", borderRadius: "14px", border: `1px solid ${c.beige}` }}>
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
