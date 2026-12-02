import React from "react";
import Head from "next/head";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import RelatedGuides from "../components/RelatedGuides";
import NewsletterCTA from "../components/NewsletterCTA";

const SITE = "https://www.discover-milwaukee.com";
const PATH = "/milwaukee-scavenger-hunts";
const DISPLAY = "'Anton', system-ui, -apple-system, sans-serif";
const BODY = "'Jost', system-ui, -apple-system, sans-serif";
const UPDATED = "2026-12-01";
const UPDATED_LABEL = "Dec 1, 2026";

const c = {
  green1: "#2C5235",
  green2: "#547F4B",
  blue2: "#0B77BD",
  cream: "#F7F1E7",
  beige: "#EBDFC1",
  yellow: "#F0A623",
  orange: "#D06828", orangeDark: "#AB5521",
  tan: "#9E7F4B", tanDark: "#83693E",
  ink: "#20291F",
};

// ---------------------------------------------------------------------------
// DATA — every price, time, distance and start point below was read on each
// operator's own website on Dec 1, 2026 (two independent passes). Prices are
// quoted as published that day; sale and promo pricing changes often.
// ---------------------------------------------------------------------------

const SECTIONS = [
  {
    id: "self-guided",
    kicker: "Start Any Time",
    title: "Self-Guided Hunts You Can Play Today",
    blurb: "Buy a ticket, walk to the start point and go. No guide, no reservation, and most routes run through downtown, the Third Ward and the lakefront.",
    schemaType: "Thing",
    list: [
      { name: "Scavenger Hunt Walking Tours: Milwaukee", where: "Third Ward & Downtown", badge: "$49 per team", price: "$49 covers the whole team (2 to 6 people recommended).", hours: "About 2 to 3 hours and about 3 miles of walking. Play any day or time; no reservations required.", address: "Starts and ends near the Milwaukee Public Market parking, 400 N. Water St., Milwaukee, WI 53202", url: "https://www.scavengerhuntwalkingtours.com/scavenger-hunts/milwaukee/", tip: "There is no app to install; you answer the puzzles on the company's website from your phone, so a full battery matters more than a download.", description: "A puzzle-driven walking route that threads the Public Market, the Bronze Fonz on the RiverWalk, the Pabst Theater, the City Hall clock tower and the Cathedral of St. John. At $49 for up to six people it is the best value per head of the paid hunts." },
      { name: "Urban Adventure Quest: Milwaukee Scavenger Hunt Tour", where: "Lakefront to Downtown", badge: "$49 per team", price: "$49 for a team of 2 to 5 people. The quest never expires once purchased.", hours: "Most teams finish in 2 to 2.5 hours over about 2 miles; 17 challenges plus 4 bonuses. Daylight hours recommended.", address: "Starts at 941 E. Wisconsin Ave. and ends at 100 E. Wisconsin Ave.", url: "https://www.urbanadventurequest.com/tours/things-to-do/milwaukee/default.aspx", tip: "The start is a block from the Art Museum and the finish is at the river, so plan dinner downtown rather than back at the lakefront.", description: "Completely self-guided through your phone's browser: clues and challenges lead you west along Wisconsin Avenue from the lakefront. The same product is resold elsewhere as the Amazing Scavenger Hunt Adventure." },
      { name: "Puzzling Adventures: Milwaukee", where: "Old World Third St. & Downtown", badge: "$49.99 per team", price: "$49.99 per team; $94.99 for VIP Access. No limit on team size, though the company suggests smaller groups.", hours: "90 to 180 minutes over about 1.5 miles. Available during daylight hours, any day you choose.", address: "Starts at 1124 N. Old World 3rd St., Milwaukee, WI 53203", url: "https://www.puzzlingadventures.com/locations-usa-wi-milwaukee-milwaukee-70", tip: "The shortest of the $49 tier routes, which makes it the easiest one to finish with kids or in cold weather.", description: "An app-led outdoor hunt that starts on Old World Third Street. Puzzling Adventures also runs Madison, Wisconsin Dells and Green Bay versions if you want a rematch on a day trip." },
      { name: "Escape Tours: Escape Tour Milwaukee", where: "Third Ward", badge: "$32.95 per team", price: "$32.95 per team of 2 to 4 people. Play on your own smartphone.", hours: "Escape within 2 hours. Start whenever you want.", address: "Starts at the parking lot at 500 N. Broadway, Milwaukee, WI 53202", url: "https://www.escapetours.com/en/city/milwaukee", tip: "Cheapest ticketed hunt in the city. Teams of four or more pay less per person here than anywhere else on this list.", description: "An outdoor escape-room story set in 1919: Frederick Bock, head brewmaster of the Pabst family brewery, has to keep brewing in secret as Prohibition arrives and the police close in. You follow codes and clues around the Third Ward to find his way out." },
      { name: "Escapely: Milwaukee RiverWalk (The Relic)", where: "RiverWalk", badge: "$59.99 per box", price: "$59.99 for a physical clue box, shipped the next business day or picked up in person. The company suggests 2 to 6 players per box.", hours: "1.5 to 3 hours depending on how much you stop to eat, drink and explore; about 1.5 miles around the RiverWalk.", address: "Start near the Milwaukee RiverWalk; exact clue locations are inside the box", url: "https://escapely.com/escape-the-city/milwaukee-riverwalk/", tip: "Order it a week ahead: the box ships, and QR codes open a web app, so nothing to download on the day.", description: "A boxed outdoor escape room rather than a pure app. Physical clues come in the mail, QR codes unlock the digital side, and the route hugs the river through downtown and the Third Ward." },
      { name: "Let's Roam: 12 Milwaukee-area hunts", where: "Downtown, Third Ward, Tosa, West Allis", badge: "Priced per group ticket", price: "Group tickets cover up to 2 or up to 6 players and are valid for up to two years. Prices change with frequent sales, so check the current price on the hunt page.", hours: "App-guided; start any time your group is ready. Routes run roughly 0.5 to 2 miles.", address: "Start points vary by hunt (downtown, Third Ward, Westown, Lake Park, Marquette, UWM, Wauwatosa, West Allis)", url: "https://www.letsroam.com/local/wisconsin/milwaukee", tip: "The hub page lists every hunt as one hour while individual pages say 1.5 to 2 hours; budget the longer figure.", description: "The widest menu in town: a downtown art hunt (A Splash of Color), the Ward-Wide Wander in the Third Ward, Westown Town Treasure Trail, a Lake Park hunt, Marquette and UWM campus routes, a mural art walk, a ghost-themed Midnight Masquerade, a short Bay View bar hunt, plus Wauwatosa, West Allis and Menomonee Valley routes." },
      { name: "Questo: outdoor escape games", where: "Downtown, UWM, Juneau Town, Third Ward", badge: "Priced per player", price: "Priced per player in the app; the Milwaukee page displays prices in euros (from €9.99 per quest).", hours: "80 to 100 minutes per quest: Detective Mystery 95 min, Ghost Hunt 95 min, Murder Mystery UWM 80 min, Juneau Town 100 min, Third Ward 95 min, Kid Quest 90 min, Dorothy's Quest 90 min.", url: "https://questoapp.com/milwaukee", tip: "Kid Quest and Dorothy's Quest are the two written for children; the murder mysteries read better after dark.", description: "Seven story-driven quests played in the Questo app: a secret-society detective mystery downtown, three murder mysteries (UWM, Juneau Town, Historic Third Ward), a ghost hunt, a kids' lost-senses case and a Wizard of Oz quest." },
      { name: "Operation City Quest & the City Fun Group hunts", where: "Cathedral Square Park", badge: "Promo pricing only", price: "No base price is published; the sites advertise tickets 'starting at just $10 USD per person' with promo code SAVE50 (not valid on group packages). Ten or more players book a Group Event.", hours: "Operation City Quest, Crazy Dash, Wacky Walks and 3Quest Challenge: about 2 hours and 2 miles. Zombie Scavengers: 1 hour, about 1 mile, teams up to 10. Live support Tuesday to Sunday, 11 a.m. to 4 p.m.", address: "Suggested start: Cathedral Square Park, 520 E. Wells St., Milwaukee, WI 53202", url: "https://www.operationcityquest.com/Locations/milwaukee-wi", tip: "These six brands are one company with the same start point and app; pick by theme (zombies, royalty, holiday) rather than shopping between them.", description: "Photo scavenger hunts played in an app with a remote host chatting hints to you. Operation City Quest is the flagship; Crazy Dash, Wacky Walks, 3Quest Challenge, Zombie Scavengers and the seasonal Holly Jolly Hunt are the same format with different themes." },
    ],
  },
  {
    id: "holiday",
    kicker: "December 2026",
    title: "Holiday Hunts Happening Now",
    blurb: "Two free, locally run options and two holiday-themed app hunts for the lights season.",
    schemaType: "Thing",
    list: [
      { name: "Wild Lights, Wild Finds at the Milwaukee County Zoo", where: "Milwaukee County Zoo", badge: "Free with Wild Lights admission", dates: "Wild Lights runs Nov. 20 to Dec. 31, 2026, 5:30 to 9 p.m. (admission closes 8:15 p.m.); closed Dec. 7-8, 14-15 and 24-25. Santa visits Dec. 9-12 and 16-23.", price: "The hunt is free. Wild Lights tickets online: adults $18, children 3-12 $16, 2 and under free; at the gate $21 and $19. Parking included.", address: "10001 W. Bluemound Rd., Milwaukee, WI 53226", url: "https://milwaukeezoo.org/visit/wild-lights-a-wild-experience", tip: "Download the Eventzee app and create the account before you arrive; the event code is mczwildlights.", description: "The Zoo's own scavenger hunt runs inside the Wild Lights holiday light show: answer questions, submit photos and polls at festive zones across the grounds, earn badges and trade them for prizes. One of only two Milwaukee-made hunts on this list." },
      { name: "Ornament Trail (Milwaukee Downtown, BID #21)", where: "Wisconsin Avenue, Downtown", badge: "Free", dates: "Nov. 19, 2026 through Jan. 17, 2027", price: "Free. The activity guide includes the route and discounts from nearby businesses.", url: "https://www.milwaukeedowntown.com/signature-events/milwaukee-holiday-lights-festival/ornament-trail-2/", tip: "Pair it with the Jingle Bus or the three Holiday Lights Festival parks; the ornaments sit near restaurants, hotels and theaters along the same stretch.", description: "Twenty larger-than-life ornaments, each hand-painted by an artist with Milwaukee ties, installed along Wisconsin Avenue and nearby blocks. Milwaukee Downtown publishes a free activity guide with the route, which turns it into a self-guided find-them-all walk. It is billed as a public art installation rather than a prize hunt." },
      { name: "myCityQuest: Xmas Adventure Milwaukee", where: "Cathedral Square Park", badge: "$12.99 per person", price: "$12.99 per person (listed from $15.99). Tickets are valid for three years.", hours: "About 2.5 hours; 2 to 33 players; play any day, any time.", address: "Starts at Cathedral Square Park, 520 E. Wells St., Milwaukee, WI 53202", url: "https://www.mycityquest.com/cities/milwaukee-us-13982/christmas-treasure-hunt-milwaukee-71596", tip: "It is a generic holiday script localized to Milwaukee by a German company (CityHunters), so expect riddles and mini-games rather than deep local history.", description: "A Christmas-themed riddle hunt played in your phone's browser with a ticket code. The same company sells year-round Milwaukee scavenger hunt, treasure hunt and escape game versions at the same price." },
      { name: "Holly Jolly Hunt: Milwaukee", where: "Cathedral Square Park", badge: "2026 dates and price not published", typical: false, price: "No price is listed on the Milwaukee page as of Dec. 1, 2026. Tickets are sold per team, with up to 10 players per team ticket.", hours: "1 hour, about 2 miles, walking.", address: "Suggested start: Cathedral Square Park, 520 E. Wells St., Milwaukee, WI 53202", url: "https://www.hollyjollyhunt.com/Locations/Milwaukee-WI", tip: "The site's homepage says the hunt is back for 2026 but the Milwaukee page still carries 2024 copy. Confirm tickets are live before you plan an evening around it.", description: "Operation City Quest's holiday-themed photo hunt: your team follows app prompts to find decorated storefronts and seasonal details around downtown. Listed here because it exists, flagged because the 2026 details are not yet published." },
    ],
  },
  {
    id: "groups",
    kicker: "Teams & Private Events",
    title: "Team-Building and Private Hunts",
    blurb: "Hosted hunts for offices, bachelor parties and reunions, including the only way to run a scavenger hunt inside Milwaukee's museums.",
    schemaType: "Thing",
    list: [
      { name: "Watson Adventures (private hunts, including museum hunts)", where: "Downtown, MPM, MAM, Harley-Davidson Museum", badge: "Private only", price: "Private games start at $650 on weekends and $750 on weekdays (company-wide floor, not a Milwaukee quote). Small-group games for up to 12 people are offered.", url: "https://watsonadventures.com/location/milwaukee/", tip: "There are no public weekend games in Milwaukee, so this is a book-the-whole-hunt product. Museum admission arrangements are not spelled out on the page; ask when you book.", description: "Serving Milwaukee groups since 2015 with hosted hunts: the Downtown Milwaukee Dash along the RiverWalk, Public Museum Madness inside the Milwaukee Public Museum, Secrets of the Milwaukee Art Museum, Hog Wild at the Harley-Davidson Museum and the Celebrate Milwaukee hunt, plus murder-mystery and kids' editions." },
      { name: "cityHUNT: Milwaukee Team Building Scavenger Hunt", where: "Third Ward, Bay View, Downtown", badge: "$50 to $150 per person", price: "$50 to $150 per person depending on on-site support and customization.", hours: "Most hunts last 1.5 to 2 hours; custom events from 1 to 48 hours.", url: "https://cityhunt.com/city/milwaukee-scavenger-hunt/", tip: "Ask for the indoor version in winter: they will run it through a museum, the Public Market or your own office.", description: "App-powered corporate hunts routed around wherever your group is staying, with Third Ward, Bay View, Old World Third Street and Milwaukee River options and indoor fallbacks for extreme weather." },
      { name: "Strayboots: Downtown and Walker's Point hunts", where: "Downtown & Walker's Point", badge: "Quote only", price: "Quote on request. Built for 10 to 10,000 participants; the company partners with groups of 30 or more.", hours: "About 120 minutes (usually 90 to 120).", url: "https://www.strayboots.com/usa/milwaukee/downtown-milwaukee-scavenger-hunt/", tip: "The downtown route suggests starting at the Kilbourn Bridge on the RiverWalk, and the Walker's Point route at the Harley-Davidson Museum.", description: "Phone-based team events monitored in real time by Strayboots staff, with two Milwaukee routes and a corporate program for larger companies." },
      { name: "Scavify and TeamBonding", where: "Anywhere in Milwaukee", badge: "Quote only", price: "Both quote per event. Scavify lists 20 to unlimited participants; TeamBonding lists 20 to 1,200.", hours: "Scavify: 1 to 3 hours plus intro and wrap-up. TeamBonding: 1.5 hours and up.", url: "https://scavify.com/scavenger-hunts/milwaukee-scavenger-hunt", tip: "These are software-plus-service vendors; you pick the start and finish and they build the challenge list.", description: "Two national vendors that package an app, an organizer dashboard and Milwaukee challenge sets (Art Museum, Third Ward, RiverWalk, Public Market, Pabst Mansion) for company outings." },
    ],
  },
  {
    id: "diy",
    kicker: "No App Required",
    title: "Books and Do-It-Yourself Hunts",
    blurb: "A locally written hunt book, plus how to build your own route for a birthday or a visiting family.",
    schemaType: "Thing",
    list: [
      { name: "Milwaukee Scavenger: The Ultimate Search for Milwaukee's Hidden Treasures", where: "Shorewood to Bay View to Wauwatosa", badge: "$24 book", price: "$24, spiral-bound softcover, 192 pages, 6 by 9 inches, from Reedy Press.", url: "https://reedypress.com/shop/milwaukee-scavenger-the-ultimate-search-for-milwaukees-hidden-treasures/", tip: "The only Milwaukee-authored option here: Jenna Kashou is a Milwaukee native and Milwaukee Magazine contributor. Good for a season of weekend outings rather than one afternoon.", description: "Neighborhood-by-neighborhood clues starting in Shorewood, heading south to Bay View and west to Wauwatosa, with detours into Lincoln Village, Avenues West and Sherman Park. Self-paced and offline." },
      { name: "Build your own hunt", where: "Any neighborhood", badge: "Free", url: `${SITE}/hidden-gems-milwaukee`, tip: "Keep it to one neighborhood and about 10 stops; two hours is the sweet spot the paid hunts all land on.", description: "Pick a walkable district (Third Ward, Brady Street, Bay View, Walker's Point), write 8 to 12 photo challenges tied to murals, plaques and storefronts, and finish at a bar or custard stand. Our Hidden Gems, Brady Street and Third Ward guides have the stops." },
    ],
  },
];

const timeline = [];
const TIMELINE_COLORS = ["#547F4B", "#AB5521", "#0B77BD", "#83693E", "#6C3483"];

const faqs = [
  { question: "How much does a scavenger hunt in Milwaukee cost?", answer: "Self-guided team hunts run $32.95 (Escape Tours, 2 to 4 people) to $49 or $49.99 per team (Scavenger Hunt Walking Tours, Urban Adventure Quest, Puzzling Adventures), so a group of four pays $8 to $13 each. Per-person app hunts list around $10 to $13 (myCityQuest $12.99; City Fun Group brands from $10 with a promo code). Corporate hunts run $50 to $150 per person at cityHUNT, and Watson Adventures private games start at $650 to $750." },
  { question: "Do I need to book a time slot?", answer: "Not for the self-guided hunts. Scavenger Hunt Walking Tours, Urban Adventure Quest, Puzzling Adventures, Escape Tours, Let's Roam, Questo and myCityQuest all let you start whenever your group is ready, and most recommend daylight hours. Hosted hunts (Watson Adventures, cityHUNT, Strayboots) are booked in advance." },
  { question: "Where do Milwaukee scavenger hunts start?", answer: "Four start points cover most of them: Cathedral Square Park at 520 E. Wells St. (Operation City Quest and its sister brands, myCityQuest), the Milwaukee Public Market parking at 400 N. Water St. (Scavenger Hunt Walking Tours), 1124 N. Old World 3rd St. (Puzzling Adventures) and 941 E. Wisconsin Ave. near the lakefront (Urban Adventure Quest). Escape Tours starts at 500 N. Broadway in the Third Ward." },
  { question: "Are there holiday scavenger hunts in Milwaukee in December 2026?", answer: "Yes. The Milwaukee County Zoo runs the free Wild Lights, Wild Finds hunt in the Eventzee app during Wild Lights (Nov. 20 to Dec. 31, 2026). Milwaukee Downtown's free Ornament Trail runs Nov. 19 through Jan. 17 with a downloadable route guide. myCityQuest sells a Christmas-themed Xmas Adventure Milwaukee year-round, and Holly Jolly Hunt lists Milwaukee but had not published 2026 dates or prices as of Dec. 1." },
  { question: "Can you do a scavenger hunt inside the Milwaukee Public Museum or Art Museum?", answer: "Only as a private booking through Watson Adventures, which runs Public Museum Madness, Secrets of the Milwaukee Art Museum and Hog Wild at the Harley-Davidson Museum. As of Dec. 1, 2026 neither museum publishes an in-house scavenger hunt of its own." },
  { question: "Which Milwaukee scavenger hunts are good for kids?", answer: "The Zoo's Wild Lights hunt and the Ornament Trail are free and built for families. Questo's Kid Quest and Dorothy's Quest are written for children, Puzzling Adventures is the shortest of the $49 routes at 1.5 miles, and Watson Adventures offers kids' editions for private groups. Let's Roam's Bay View bar hunt is the one adults-only route." },
  { question: "Are any of these companies based in Milwaukee?", answer: "None of the commercial operators is. Every app or walking-tour hunt on this list is a national or international brand with a Milwaukee route. The Milwaukee-made options are the Zoo's own hunt, Milwaukee Downtown's Ornament Trail and the Milwaukee Scavenger book by local author Jenna Kashou." },
];

const keyFacts = [
  { label: "Cheapest team hunt", value: "Escape Tours, $32.95 per team of 2 to 4" },
  { label: "The $49 tier", value: "Scavenger Hunt Walking Tours ($49, up to 6), Urban Adventure Quest ($49, 2 to 5), Puzzling Adventures ($49.99)" },
  { label: "Free right now", value: "Wild Lights, Wild Finds at the Zoo (with Wild Lights admission) and the downtown Ornament Trail through Jan. 17" },
  { label: "Typical length", value: "1.5 to 3 hours, 1.5 to 3 miles, almost all on foot downtown" },
  { label: "Museum hunts", value: "Private bookings only, through Watson Adventures (MPM, MAM, Harley-Davidson Museum)" },
  { label: "Locally made", value: "Zoo hunt, Ornament Trail and the Milwaukee Scavenger book; every app operator is national" },
];

const schemaEvents = [];

const allItems = SECTIONS.flatMap((s) => s.list.map((item) => ({ ...item, schemaType: s.schemaType, anchor: s.id })));
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const structuredData = {
  article: {
    "@context": "https://schema.org",
    "@type": "Article",
    "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#key-facts", "#faq"] },
    "headline": "Milwaukee Scavenger Hunts 2026: Prices, Start Points & Holiday Hunts",
    "description": "Every scavenger hunt in Milwaukee compared: $32.95 to $49.99 self-guided team hunts, free holiday hunts at the Zoo and the downtown Ornament Trail, museum hunts for private groups, start points and how long each takes.",
    "image": `${SITE}/images/milwaukee-scavenger-hunts-og.svg`,
    "author": { "@type": "Organization", "name": "Discover Milwaukee" },
    "publisher": { "@type": "Organization", "name": "Discover Milwaukee", "logo": { "@type": "ImageObject", "url": `${SITE}/images/discover-milwaukee-logo.png` } },
    "datePublished": "2026-12-01",
    "dateModified": UPDATED,
    "mainEntityOfPage": `${SITE}${PATH}`,
  },
  itemList: {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Milwaukee Scavenger Hunts 2026",
    "numberOfItems": allItems.length,
    "itemListElement": allItems.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": { "@type": "Thing", "name": item.name, "description": item.description, "url": `${SITE}${PATH}#${slug(item.name)}`, ...(item.url && !item.url.startsWith(SITE) ? { "sameAs": item.url } : {}) },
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
      { "@type": "ListItem", "position": 2, "name": "Milwaukee Scavenger Hunts", "item": `${SITE}${PATH}` },
    ],
  },
};

export default function MilwaukeeScavengerHunts() {
  const Tag = ({ bg, color, children }) => (
    <span style={{ backgroundColor: bg, color, padding: "4px 12px", borderRadius: "999px", fontSize: "12px", fontWeight: "600", fontFamily: BODY, letterSpacing: "0.3px" }}>{children}</span>
  );

  const ItemCard = ({ item }) => (
    <div id={slug(item.name)} style={{ backgroundColor: "#fff", borderRadius: "18px", padding: "26px", marginBottom: "20px", border: `1px solid ${c.beige}`, boxShadow: "0 1px 2px rgba(32,41,31,0.04)", scrollMarginTop: "80px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "14px" }}>
        <h3 style={{ color: c.green1, fontSize: "24px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", margin: 0, lineHeight: 1.1 }}>{item.name}</h3>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {item.badge && <Tag bg={c.orangeDark} color="#fff">{item.badge}</Tag>}
          <Tag bg={c.green2} color="#fff">{item.where}</Tag>
        </div>
      </div>
      <p style={{ color: "#4a4a4a", fontSize: "15px", lineHeight: 1.75, marginBottom: "14px", fontFamily: BODY }}>{item.description}</p>
      {item.dates || item.hours || item.price ? (
        <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "6px 14px", margin: "0 0 12px", fontSize: "14px", lineHeight: 1.5, fontFamily: BODY }}>
          {item.dates && (<><dt style={{ color: c.green1, fontWeight: 700 }}>When</dt><dd style={{ color: "#444", margin: 0 }}>{item.dates}</dd></>)}
          {item.hours && (<><dt style={{ color: c.green1, fontWeight: 700 }}>Time</dt><dd style={{ color: "#444", margin: 0 }}>{item.hours}</dd></>)}
          {item.price && (<><dt style={{ color: c.green1, fontWeight: 700 }}>Price</dt><dd style={{ color: "#444", margin: 0 }}>{item.price}</dd></>)}
        </dl>
      ) : null}
      {item.tip && (
        <div style={{ backgroundColor: c.yellow, padding: "12px 14px", borderRadius: "10px", marginTop: "4px" }}>
          <p style={{ fontSize: "13px", color: c.ink, margin: 0, fontFamily: BODY }}><strong>Local tip:</strong> {item.tip}</p>
        </div>
      )}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", marginTop: "12px" }}>
        {item.address && <span style={{ fontSize: "13px", color: "#6d6d6d", fontFamily: BODY }}>{item.address}</span>}
        {item.url && (item.url.startsWith(SITE)
          ? <a href={item.url.replace(SITE, "")} style={{ color: c.green2, fontSize: "13px", fontWeight: 600, fontFamily: BODY, textDecoration: "none", borderBottom: `1px solid ${c.beige}`, paddingBottom: "1px" }}>Hidden Gems guide</a>
          : <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.name} website (opens in a new tab)`} style={{ color: c.green2, fontSize: "13px", fontWeight: 600, fontFamily: BODY, textDecoration: "none", borderBottom: `1px solid ${c.beige}`, paddingBottom: "1px" }}>Official site <span aria-hidden="true">↗</span></a>)}
      </div>
    </div>
  );

  return (
    <>
      <Head>
        <title>Milwaukee Scavenger Hunts 2026: Prices, Start Points &amp; Holiday Hunts</title>
        <meta name="description" content="Every scavenger hunt in Milwaukee compared: $32.95 to $49.99 self-guided team hunts, free holiday hunts at the Zoo and the downtown Ornament Trail, museum hunts for private groups, start points and how long each takes. Verified Dec 1, 2026." />
        <meta name="keywords" content="milwaukee scavenger hunt, scavenger hunts in milwaukee, scavenger hunt milwaukee wi, milwaukee scavenger hunts, team building scavenger hunt milwaukee, outdoor escape game milwaukee, holiday scavenger hunt milwaukee, things to do in milwaukee with a group" />
        <link rel="canonical" href={`${SITE}${PATH}`} />

        <meta property="og:title" content="Milwaukee Scavenger Hunts 2026: Prices, Start Points & Holiday Hunts" key="og:title" />
        <meta property="og:description" content="Self-guided team hunts from $32.95, free holiday hunts at the Zoo and downtown, and private museum hunts, all verified against the operators' own sites." key="og:description" />
        <meta property="og:url" content={`${SITE}${PATH}`} key="og:url" />
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:image" content={`${SITE}/images/milwaukee-scavenger-hunts-og.svg`} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta property="og:image:alt" content="Milwaukee Scavenger Hunts 2026" key="og:image:alt" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <meta name="twitter:title" content="Milwaukee Scavenger Hunts 2026" key="twitter:title" />
        <meta name="twitter:description" content="Self-guided team hunts from $32.95, free holiday hunts at the Zoo and downtown, and private museum hunts, all verified against the operators' own sites." key="twitter:description" />
        <meta name="twitter:image" content={`${SITE}/images/milwaukee-scavenger-hunts-og.svg`} key="twitter:image" />
        <meta property="article:published_time" content="2026-12-01T00:00:00-06:00" key="article:published_time" />
        <meta property="article:modified_time" content={`${UPDATED}T00:00:00-06:00`} key="article:modified_time" />
        <meta property="article:author" content="Discover Milwaukee" key="article:author" />
        <meta property="article:section" content="Things to Do" key="article:section" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.article) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.itemList) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.faqPage) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.breadcrumb) }} />
      </Head>

      <Nav />
      <Breadcrumbs />
      <div style={{ backgroundColor: c.cream, minHeight: "100vh", fontFamily: BODY }}>
        <main id="main-content" tabIndex={-1}>
        <header style={{ background: `linear-gradient(135deg, #074D7B 0%, ${c.green1} 100%)`, padding: "72px 24px", textAlign: "center" }}>
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <p style={{ color: "#F1AF38", fontSize: "13px", fontWeight: "700", letterSpacing: "4px", marginBottom: "16px", fontFamily: BODY, textTransform: "uppercase" }}>Things to Do · Updated {UPDATED_LABEL}</p>
            <h1 style={{ color: c.cream, fontSize: "clamp(40px, 7vw, 68px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "18px", lineHeight: 1.05, letterSpacing: "1px" }}>
              Milwaukee Scavenger Hunts
            </h1>
            <p style={{ color: c.beige, fontSize: "19px", lineHeight: 1.6, maxWidth: "660px", margin: "0 auto", fontFamily: BODY }}>
              Every scavenger hunt and outdoor escape game you can play in Milwaukee, with prices, start points, how long each takes and which ones are free this holiday season. {allItems.length} options, each checked against the operator&apos;s own site.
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
              <a href="#faq" style={{ color: c.green2, fontSize: "14px", fontWeight: 600, fontFamily: BODY }}>FAQ</a>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "820px", margin: "0 auto", padding: "48px 24px" }}>
          <section id="key-facts" aria-labelledby="key-facts-heading" style={{ backgroundColor: "#fff", border: `1px solid ${c.beige}`, padding: "24px 26px", borderRadius: "16px", marginBottom: "36px", scrollMarginTop: "80px" }}>
            <h2 id="key-facts-heading" style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 16px", fontFamily: BODY }}>Key Facts</h2>
            <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "10px 18px", margin: 0, fontSize: "14px", lineHeight: 1.5, fontFamily: BODY }}>
              <dt style={{ color: c.green1, fontWeight: "700" }}>Covers</dt>
              <dd style={{ color: "#444", margin: 0 }}>Self-guided app and walking hunts, December 2026 holiday hunts, private and team-building hunts, and a local hunt book ({allItems.length} options)</dd>
              {keyFacts.map((k, i) => (
                <React.Fragment key={i}>
                  <dt style={{ color: c.green1, fontWeight: "700" }}>{k.label}</dt>
                  <dd style={{ color: "#444", margin: 0 }}>{k.value}</dd>
                </React.Fragment>
              ))}
            </dl>
            <p style={{ fontSize: "11px", color: "#6d6d6d", margin: "16px 0 0", fontFamily: BODY }}>
              Prices, times, distances and start points read on each operator&apos;s own website on <time dateTime={UPDATED}>{UPDATED_LABEL}</time>, in two independent passes. Sale and promo pricing changes often; confirm on the operator&apos;s site before you buy.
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

          {timeline.length > 0 && (
            <section aria-labelledby="timeline-heading" style={{ marginBottom: "52px" }}>
              <h2 id="timeline-heading" style={{ color: c.green1, fontSize: "clamp(28px, 4vw, 38px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "18px", letterSpacing: "0.5px" }}>Timeline</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
                {timeline.map((t, ti) => (
                  <div key={t.period} style={{ backgroundColor: "#fff", border: `1px solid ${c.beige}`, borderTop: `5px solid ${TIMELINE_COLORS[ti % TIMELINE_COLORS.length]}`, borderRadius: "14px", padding: "22px" }}>
                    <h3 style={{ color: TIMELINE_COLORS[ti % TIMELINE_COLORS.length], fontSize: "22px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 14px", letterSpacing: "0.5px" }}>{t.period}</h3>
                    <ul style={{ margin: 0, paddingLeft: "18px", color: "#4a4a4a", fontSize: "14px", lineHeight: 1.7, fontFamily: BODY }}>
                      {t.items.map((it, i) => <li key={i} style={{ marginBottom: "6px" }}>{it}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section style={{ marginBottom: "52px" }}>
            <h2 style={{ color: c.green1, fontSize: "28px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "18px", letterSpacing: "0.5px" }}>More Milwaukee Guides</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
              <Link href="/things-to-do-milwaukee" style={{ display: "block", backgroundColor: c.green1, color: c.cream, padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Things to Do →</Link>
              <Link href="/christmas-milwaukee" style={{ display: "block", backgroundColor: c.green2, color: "#FFFFFF", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Christmas in Milwaukee →</Link>
              <Link href="/things-to-do-with-kids-milwaukee" style={{ display: "block", backgroundColor: c.orangeDark, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Things to Do with Kids →</Link>
              <Link href="/milwaukee-date-ideas" style={{ display: "block", backgroundColor: c.blue2, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Date Ideas →</Link>
              <Link href="/bachelor-party-milwaukee" style={{ display: "block", backgroundColor: c.green1, color: c.cream, padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Bachelor Party Guide →</Link>
              <Link href="/third-ward-milwaukee" style={{ display: "block", backgroundColor: c.green2, color: "#FFFFFF", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Third Ward Guide →</Link>
              <Link href="/rainy-day-milwaukee" style={{ display: "block", backgroundColor: c.orangeDark, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Indoor Things to Do →</Link>
              <Link href="/free-things-milwaukee" style={{ display: "block", backgroundColor: c.blue2, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Free Things to Do →</Link>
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
            <p style={{ color: c.cream, fontSize: "16px", marginBottom: "22px", fontFamily: BODY }}>New hunts, pop-ups and the events worth your Saturday, in one five-minute email.</p>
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
