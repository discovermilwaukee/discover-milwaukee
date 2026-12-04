import React from "react";
import Head from "next/head";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import RelatedGuides from "../components/RelatedGuides";

import NewsletterCTA from "../components/NewsletterCTA";
// Brand palette and type system (DiscoverMKE brand guide), matching the guide pages.
const DISPLAY = "'Anton', system-ui, -apple-system, sans-serif";
const BODY = "'Jost', system-ui, -apple-system, sans-serif";
const SCRIPT = "'Damion', 'Brush Script MT', cursive";
const c = {
  green1: "#2C5235", green2: "#547F4B", green2Dark: "#4F7746",
  blue1: "#1E52A1", blue2: "#0B77BD", blue2Dark: "#0A71B3", blue3: "#58ADC3",
  cream: "#F7F1E7", beige: "#EBDFC1",
  yellow: "#F0A623", yellowLight: "#F1AF38", yellowDark: "#94620A",
  orange: "#D06828", orangeDark: "#AB5521", tan: "#9E7F4B", tanDark: "#83693E",
  ink: "#20291F", white: "#FFFFFF",
};
const TONES = [c.green1, c.blue1, c.orangeDark, c.green2Dark, c.blue2Dark, c.tanDark];
const GRADIENT = `linear-gradient(135deg, ${c.green1} 0%, #1F4A72 100%)`;
const DOTS = "radial-gradient(circle at 12% 18%, rgba(240,166,35,0.18) 0 2px, transparent 3px), radial-gradient(circle at 88% 28%, rgba(247,241,231,0.16) 0 2px, transparent 3px), radial-gradient(circle at 70% 78%, rgba(240,166,35,0.14) 0 2px, transparent 3px), radial-gradient(circle at 30% 70%, rgba(88,173,195,0.18) 0 2px, transparent 3px)";
const MONTH_ACCENT = { june: "#0B77BD", july: "#547F4B", august: "#AB5521", fall: "#83693E" };
const MONTH_TEXT = { june: "#0A71B3", july: "#4F7746", august: "#AB5521", fall: "#83693E" };
const MONTH_NUMBER = { june: "01", july: "02", august: "03", fall: "04" };

// Festival data organized by month
const festivalsByMonth = {
  june: [
    {
      name: "PrideFest Milwaukee",
      dates: "June 4-6, 2026",
      venue: "Henry Maier Festival Park",
      price: "$15-20",
      description: "Milwaukee's LGBTQ+ pride celebration kicks off the summer festival season on the lakefront. Live entertainment across multiple stages, vendors, community organizations, and a powerful celebration of diversity.",
      highlight: "Opening ceremony and the famous Pride Parade",
      tags: ["LGBTQ+", "Music", "Community"],
      featured: true,
    },
    {
      name: "Polish Fest",
      dates: "June 12-14, 2026",
      venue: "Henry Maier Festival Park",
      price: "$15-20",
      description: "America's largest Polish festival! Five entertainment stages featuring polka bands, folk dancers, and contemporary Polish-American artists. Authentic cuisine including pierogi, kielbasa, and pączki.",
      highlight: "Pierogi eating contest and traditional polka dancing",
      tags: ["Cultural", "Food", "Music"],
      featured: true,
    },
    {
      name: "Lakefront Festival of Art",
      dates: "June 13-15, 2026",
      venue: "Milwaukee Art Museum",
      price: "$18-22",
      description: "145 juried artists showcase paintings, sculpture, jewelry, ceramics, and photography against the stunning backdrop of the Calatrava-designed museum. Includes museum admission.",
      highlight: "Meet the artists and watch live demonstrations",
      tags: ["Art", "Family", "Lakefront"],
      featured: true,
    },
    {
      name: "Summerfest - Weekend 1",
      dates: "June 18-20, 2026",
      venue: "Henry Maier Festival Park",
      price: "$30+",
      description: "The World's Largest Music Festival begins! 800+ acts perform across 12 stages over three weekends. 2026 headliners include Ed Sheeran and Post Malone. 75 acres of music, food, and lakefront fun.",
      highlight: "American Family Insurance Amphitheater headliner shows",
      tags: ["Music", "Food", "Lakefront"],
      featured: true,
    },
    {
      name: "Juneteenth Day Celebration",
      dates: "June 19, 2026",
      venue: "N. Dr. Martin Luther King Jr. Drive",
      price: "Free",
      description: "54+ years of tradition! Milwaukee's Juneteenth celebration is one of the nation's oldest and largest, drawing 170,000+ participants for a parade, live music, food, and cultural celebration in Bronzeville.",
      highlight: "The parade down MLK Drive and community performances",
      tags: ["Cultural", "Free", "Family", "Historic"],
      featured: true,
    },
    {
      name: "Summerfest - Weekend 2",
      dates: "June 25-27, 2026",
      venue: "Henry Maier Festival Park",
      price: "$30+",
      description: "Summerfest continues with another stacked weekend. 2026 features Garth Brooks and Jelly Roll headlining the amphitheater. Over 45 food vendors and countless local acts on community stages.",
      highlight: "Friday night fireworks over Lake Michigan",
      tags: ["Music", "Food", "Lakefront"],
      featured: true,
    },
    {
      name: "Cedarburg Strawberry Festival",
      dates: "June 27-28, 2026",
      venue: "Downtown Cedarburg",
      price: "Free admission",
      description: "100,000 visitors flock to historic Cedarburg for strawberry shortcake, strawberry-topped everything, 300+ artists, and small-town charm. The Art on the Avenue showcase features top regional artists.",
      highlight: "Fresh strawberry shortcake and the Cedar Creek art area",
      tags: ["Food", "Art", "Family", "Free"],
      featured: false,
    },
  ],
  july: [
    {
      name: "Summerfest - Weekend 3",
      dates: "July 2-4, 2026",
      venue: "Henry Maier Festival Park",
      price: "$30+",
      description: "The Summerfest finale culminates with July 4th fireworks! Muse headlines the amphitheater. Children's Fest on July 4th offers free admission noon-3pm for kids.",
      highlight: "July 4th fireworks spectacular over Lake Michigan",
      tags: ["Music", "Fireworks", "Family"],
      featured: true,
    },
    {
      name: "Bastille Days",
      dates: "July 9-12, 2026",
      venue: "Cathedral Square Park",
      price: "Free admission",
      description: "40th anniversary! Milwaukee's French-themed festival transforms downtown into a Parisian celebration. The 43-foot Eiffel Tower replica, French/Cajun cuisine, and the famous Storm the Bastille 5K run.",
      highlight: "Storm the Bastille 5K and the massive Eiffel Tower",
      tags: ["Cultural", "Free", "Food", "Running"],
      featured: true,
    },
    {
      name: "Festa Italiana",
      dates: "July 10-12, 2026",
      venue: "Henry Maier Festival Park",
      price: "$13-15",
      description: "Celebrate Italian culture with gondola rides, bocce tournaments, pizza-eating contests, and the most authentic Italian food in the Midwest. Kids 12 & under enter free!",
      highlight: "Grape stomp competition and authentic Sicilian cannoli",
      tags: ["Cultural", "Food", "Family"],
      featured: true,
    },
    {
      name: "Lake Country Art Festival",
      dates: "July 11, 2026",
      venue: "Naga-Waukee Park, Delafield",
      price: "Free admission",
      description: "50th anniversary celebration! 100-120 juried artists display work in a beautiful park setting west of Milwaukee. Live music, food, and children's activities.",
      highlight: "Scenic park setting along Nagawicka Lake",
      tags: ["Art", "Free", "Family", "Outdoor"],
      featured: false,
    },
    {
      name: "Port Fish Day",
      dates: "July 17-19, 2026",
      venue: "Port Washington Harbor",
      price: "Free admission",
      description: "The world's largest one-day outdoor fish fry! Four music stages, parade, classic car show, and fresh Lake Michigan fish prepared every way imaginable in charming Port Washington.",
      highlight: "All-you-can-eat fish fry and harbor fireworks",
      tags: ["Food", "Free", "Family", "Lakefront"],
      featured: false,
    },
    {
      name: "German Fest",
      dates: "July 24-26, 2026",
      venue: "Henry Maier Festival Park",
      price: "$15-20",
      description: "Milwaukee's German heritage celebration! Traditional food (schnitzel, brats, pretzels), polka music, massive beer gardens, and gemütlichkeit on the lakefront. One of Milwaukee's most beloved festivals.",
      highlight: "The world's largest glockenspiel and beer barrel races",
      tags: ["Cultural", "Food", "Beer", "Music"],
      featured: true,
    },
    {
      name: "Taste of Wisconsin",
      dates: "July 24-26, 2026",
      venue: "HarborPark, Kenosha",
      price: "Free admission",
      description: "30+ food vendors, 80+ live musical performances across four stages on the Kenosha lakefront. Bounce houses, rock climbing walls, and stunning Lake Michigan views.",
      highlight: "Lakefront setting and diverse Wisconsin cuisine",
      tags: ["Food", "Free", "Music", "Family"],
      featured: false,
    },
  ],
  august: [
    {
      name: "Black Arts Fest MKE",
      dates: "August 1, 2026",
      venue: "Henry Maier Festival Park",
      price: "$10-15",
      description: "Celebrating Black art, music, poetry, dance, and fashion. Local and national artists showcase African American culture and creativity in a vibrant one-day celebration on the lakefront.",
      highlight: "Live performances and emerging artist showcases",
      tags: ["Cultural", "Art", "Music"],
      featured: true,
    },
    {
      name: "Wisconsin State Fair",
      dates: "August 6-16, 2026",
      venue: "Wisconsin State Fair Park, West Allis",
      price: "$15-18",
      description: "175th anniversary! 11 days of legendary cream puffs, carnival rides, farm animals, grandstand concerts, and fair food classics. Over one million visitors expected.",
      highlight: "Original cream puffs - over 400,000 sold each year",
      tags: ["Family", "Food", "Entertainment", "Agriculture"],
      featured: true,
    },
    {
      name: "Irish Fest",
      dates: "August 13-16, 2026",
      venue: "Henry Maier Festival Park",
      price: "$20-25",
      description: "Recognized by the Smithsonian as North America's largest Irish cultural event! 18 entertainment stages featuring Celtic music, Irish dance, cultural exhibits, and authentic cuisine.",
      highlight: "The Scattering ceremony and world-class Celtic bands",
      tags: ["Cultural", "Music", "Food"],
      featured: true,
    },
    {
      name: "Milwaukee Dragon Boat Festival",
      dates: "August 15, 2026",
      venue: "Lakeshore State Park",
      price: "Free admission",
      description: "Dragon boat races, martial arts demonstrations, Asian crafts, and cultural performances. A unique lakefront festival celebrating Asian heritage and the ancient sport of dragon boat racing.",
      highlight: "Watch competitive dragon boat races on the harbor",
      tags: ["Cultural", "Free", "Outdoor", "Sports"],
      featured: false,
    },
    {
      name: "Mexican Fiesta",
      dates: "August 21-23, 2026",
      venue: "Henry Maier Festival Park",
      price: "$15-20",
      description: "Vibrant celebration of Mexican culture! Mariachi music, traditional Folklorico dancing, lucha libre wrestling, authentic cuisine, and familia fun. One of Milwaukee's most colorful festivals.",
      highlight: "Folklorico dance performances and mariachi competitions",
      tags: ["Cultural", "Music", "Food", "Family"],
      featured: true,
    },
  ],
  fall: [
    {
      name: "Indian Summer Festival",
      dates: "September 11-13, 2026",
      venue: "Henry Maier Festival Park",
      price: "$15-18",
      description: "Celebrating Native American culture with traditional dance competitions (powwow), music, art, and authentic cuisine. Storytelling, craft demonstrations, and intertribal gatherings.",
      highlight: "Grand Entry powwow ceremony and traditional dance competitions",
      tags: ["Cultural", "Music", "Art", "Family"],
      featured: true,
    },
    {
      name: "Oktoberfest at Old Heidelberg Park",
      dates: "September 18-20, 2026",
      venue: "Old Heidelberg Park, Glendale",
      price: "$10-15",
      description: "Authentic German Oktoberfest celebration! Import beers, traditional brats and pretzels, polka bands, and gemütlichkeit in Milwaukee's German tradition.",
      highlight: "Keg tapping ceremony and stein-holding competitions",
      tags: ["Cultural", "Beer", "Food", "21+"],
      featured: false,
    },
    {
      name: "Holiday Folk Fair International",
      dates: "November 20-22, 2026",
      venue: "Wisconsin State Fair Park",
      price: "$15",
      description: "Celebrate Milwaukee's incredible diversity! 50+ ethnic groups showcase traditional food, dance, crafts, and customs from around the world. A beloved Milwaukee tradition for over 75 years.",
      highlight: "Taste cuisines from 50+ countries under one roof",
      tags: ["Cultural", "Food", "Family", "Indoor"],
      featured: true,
    },
  ],
};

// Festival highlights for quick reference
const festivalHighlights = {
  ethnicFestivals: ["Juneteenth", "Polish Fest", "Festa Italiana", "German Fest", "Irish Fest", "Mexican Fiesta", "Indian Summer"],
  freeFestivals: ["Juneteenth Day", "Bastille Days", "Cedarburg Strawberry Festival", "Port Fish Day", "Dragon Boat Festival"],
  familyFriendly: ["Wisconsin State Fair", "Holiday Folk Fair", "Lakefront Festival of Art", "Summerfest Children's Day"],
  foodFocused: ["Festa Italiana", "German Fest", "Polish Fest", "Wisconsin State Fair", "Port Fish Day"],
};

const faqs = [
  {
    question: "What is Milwaukee known for in terms of festivals?",
    answer: "Milwaukee is called 'The City of Festivals' and hosts over 20 major ethnic and cultural festivals annually, mostly at Henry Maier Festival Park on the lakefront. The city is famous for Summerfest (the world's largest music festival), plus beloved ethnic festivals like Polish Fest, Irish Fest, German Fest, Festa Italiana, and Mexican Fiesta that celebrate Milwaukee's diverse immigrant heritage."
  },
  {
    question: "Where are most Milwaukee festivals held?",
    answer: "Most major Milwaukee festivals take place at Henry Maier Festival Park (also called 'the Summerfest grounds'), a 75-acre permanent festival venue on the Lake Michigan lakefront. The park features multiple stages, food vendor areas, and stunning lake views. Other festivals occur at Cathedral Square Park, State Fair Park, and various neighborhood locations."
  },
  {
    question: "When is Summerfest 2026?",
    answer: "Summerfest 2026 runs three weekends: June 18-20, June 25-27, and July 2-4. The festival features 800+ musical acts across 12 stages. Headliners for 2026 include Ed Sheeran, Post Malone, Garth Brooks, Jelly Roll, and Muse. Children's Fest on July 4th offers free noon-3pm admission for kids."
  },
  {
    question: "Are Milwaukee festivals family-friendly?",
    answer: "Yes! Most Milwaukee festivals are very family-friendly with dedicated children's areas, kid-appropriate entertainment, and family pricing. Wisconsin State Fair, Holiday Folk Fair, and Summerfest's Children's Day are especially great for families. Many festivals offer free admission for children under 12."
  },
  {
    question: "What ethnic festivals does Milwaukee have?",
    answer: "Milwaukee hosts numerous ethnic festivals celebrating its diverse heritage: Polish Fest (June), Festa Italiana (July), German Fest (July), Irish Fest (August), Mexican Fiesta (August), Indian Summer/Native American festival (September), Black Arts Fest (August), Bastille Days/French (July), and Holiday Folk Fair (November) featuring 50+ ethnic groups."
  },
  {
    question: "What are the free festivals in Milwaukee?",
    answer: "Several major Milwaukee festivals offer free admission: Juneteenth Day Celebration, Bastille Days, Cedarburg Strawberry Festival, Port Fish Day, Milwaukee Dragon Boat Festival, and Taste of Wisconsin. Many paid festivals also offer free admission days or hours for children."
  },
];

const structuredData = {
  article: {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Milwaukee Festivals 2026: Complete Guide to Summerfest, Ethnic Fests & More",
    "description": "Complete guide to Milwaukee's famous festival season. Summerfest, Polish Fest, German Fest, Irish Fest, State Fair, and 20+ annual celebrations. Dates, prices, and insider tips.",
    "author": { "@type": "Organization", "name": "Discover Milwaukee", "url": "https://www.discover-milwaukee.com" },
    "publisher": { "@type": "Organization", "name": "Discover Milwaukee" },
    "datePublished": "2026-01-15",
    "dateModified": "2026-04-16",
    "mainEntityOfPage": "https://www.discover-milwaukee.com/milwaukee-festivals"
  },
  faqPage: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  },
  eventList: {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Milwaukee Festivals 2026",
    "description": "Annual festivals and cultural celebrations in Milwaukee, Wisconsin",
    "numberOfItems": Object.values(festivalsByMonth).flat().length,
    "itemListElement": Object.values(festivalsByMonth).flat().map((fest, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "Festival",
        "name": fest.name,
        "description": fest.description,
        "location": fest.venue
      }
    }))
  },
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.discover-milwaukee.com" },
      { "@type": "ListItem", "position": 2, "name": "Milwaukee Festivals Guide", "item": "https://www.discover-milwaukee.com/milwaukee-festivals" }
    ]
  }
};

export default function MilwaukeeFestivals() {
  const LABEL = { color: c.green1, fontWeight: 700, textTransform: "uppercase", fontSize: "11px", letterSpacing: "1.5px", paddingTop: "3px", fontFamily: BODY };

  // Each festival is an open editorial entry: numeral, name, dates and venue on
  // the left; description, "don't miss" tip, price and tags on the right.
  const FestivalCard = ({ festival, accent, accentText, index }) => {
    const isFree = festival.price === "Free" || festival.price === "Free admission";
    return (
      <article className="r-padding" style={{ borderTop: index === 0 ? "none" : `1px solid ${c.beige}`, "--r-padding-m": index === 0 ? "0 0 28px" : "28px 0", "--r-padding-t": index === 0 ? "0 0 36px" : "36px 0", "--r-padding-d": index === 0 ? "0 0 36px" : "36px 0" }}>
        <div className="r-gridTemplateColumns" style={{ display: "grid", "--r-gridTemplateColumns-m": "minmax(0, 1fr)", "--r-gridTemplateColumns-t": "220px minmax(0, 1fr)", "--r-gridTemplateColumns-d": "250px minmax(0, 1fr)", gap: "14px 44px", alignItems: "start" }}>
          <div>
            <span aria-hidden="true" style={{ display: "block", fontFamily: DISPLAY, color: accent, fontSize: "clamp(40px, 5vw, 56px)", lineHeight: 0.85, marginBottom: "10px" }}>{String(index + 1).padStart(2, "0")}</span>
            <h3 style={{ color: c.green1, fontSize: "clamp(22px, 3vw, 26px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 10px", lineHeight: 1.08 }}>{festival.name}</h3>
            <p style={{ display: "flex", alignItems: "flex-start", gap: "8px", color: accentText, fontSize: "13px", fontWeight: 700, margin: "0 0 6px", fontFamily: BODY, lineHeight: 1.4 }}>
              <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: accentText, flexShrink: 0, marginTop: "5px" }} />
              {festival.dates}
            </p>
            <p style={{ color: c.tanDark, fontSize: "12px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>{festival.venue}</p>
            {festival.featured && <p style={{ color: c.yellowDark, fontSize: "11px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", margin: 0, fontFamily: BODY }}>Featured</p>}
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ color: "#3f4a3e", fontSize: "16px", lineHeight: 1.75, margin: "0 0 16px", fontFamily: BODY }}>{festival.description}</p>
            <dl style={{ display: "grid", gridTemplateColumns: "max-content minmax(0, 1fr)", gap: "8px 18px", margin: 0, padding: "16px 0 0", borderTop: `1px dashed ${c.beige}`, fontSize: "14.5px", lineHeight: 1.6, fontFamily: BODY }}>
              <dt style={LABEL}>Cost</dt><dd style={{ color: isFree ? c.green2Dark : c.ink, margin: 0, fontWeight: isFree ? 700 : 400 }}>{festival.price}</dd>
              <dt style={LABEL}>Good for</dt><dd style={{ color: c.ink, margin: 0 }}>{festival.tags.join(" · ")}</dd>
            </dl>
            <p style={{ margin: "18px 0 0", padding: "2px 0 2px 16px", borderLeft: `3px solid ${accent}`, color: "#3f4a3e", fontSize: "15px", lineHeight: 1.65, fontFamily: BODY, fontStyle: "italic" }}>
              <span style={{ fontFamily: SCRIPT, fontStyle: "normal", color: accentText, fontSize: "23px", lineHeight: 1, marginRight: "10px", verticalAlign: "-3px" }}>Don't miss</span>{" "}
              {festival.highlight}
            </p>
          </div>
        </div>
      </article>
    );
  };

  const MonthSection = ({ month, festivals, monthLabel }) => (
    <section id={month} style={{ marginBottom: "60px", scrollMarginTop: "90px" }}>
      <div style={{ borderBottom: `1px solid ${c.beige}`, paddingBottom: "22px", marginBottom: "30px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "18px" }}>
          <span aria-hidden="true" style={{ fontFamily: DISPLAY, color: MONTH_ACCENT[month], fontSize: "clamp(44px, 7vw, 64px)", lineHeight: 0.9 }}>{MONTH_NUMBER[month]}</span>
          <h2 style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px", lineHeight: 1 }}>{monthLabel}</h2>
        </div>
        <p style={{ color: "#4f5a4e", fontSize: "16px", lineHeight: 1.7, margin: "14px 0 0", fontFamily: BODY }}>
          {festivals.filter(f => f.featured).length} featured • {festivals.length} total festivals
        </p>
      </div>
      {festivals.map((festival, i) => <FestivalCard key={i} festival={festival} accent={MONTH_ACCENT[month]} accentText={MONTH_TEXT[month]} index={i} />)}
    </section>
  );

  const H2 = { color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", lineHeight: 1.05, margin: "0 0 18px" };
  const PILL = { color: c.green1, backgroundColor: c.cream, border: `1px solid ${c.beige}`, padding: "7px 14px", borderRadius: "999px", fontSize: "13px", fontWeight: 600, fontFamily: BODY, textDecoration: "none" };

  return (
    <>
      <Head>
        <title>Milwaukee Festivals 2026: Summerfest, German Fest, Irish Fest & More | Complete Guide</title>
        <meta name="description" content="Complete guide to Milwaukee festivals 2026. Summerfest dates, Polish Fest, German Fest, Irish Fest, State Fair, and 20+ annual celebrations. The City of Festivals awaits!" />
        <meta name="keywords" content="milwaukee festivals 2026, summerfest 2026, german fest milwaukee, irish fest milwaukee, polish fest, festa italiana, wisconsin state fair, milwaukee events" />
        <link rel="canonical" href="https://www.discover-milwaukee.com/milwaukee-festivals" />

        <meta property="og:title" content="Milwaukee Festivals 2026 | Complete Guide to the City of Festivals" />
        <meta property="og:description" content="Your guide to 20+ Milwaukee festivals including Summerfest, ethnic fests, and the State Fair. Dates, prices, and insider tips." />
        <meta property="og:url" content="https://www.discover-milwaukee.com/milwaukee-festivals" />
        <meta property="og:type" content="article" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.article) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.faqPage) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.eventList) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.breadcrumb) }} />
      </Head>
      <div style={{ backgroundColor: c.cream, minHeight: "100vh", fontFamily: BODY }}>
        <Nav />
      <Breadcrumbs />

        <main id="main-content" tabIndex={-1}>
        {/* Masthead: brand green to brand blue, Anton headline with the Damion accent */}
        <header style={{ background: GRADIENT, padding: "72px 24px 0", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: DOTS, backgroundSize: "260px 260px, 340px 340px, 300px 300px, 380px 380px" }} />
          <div style={{ maxWidth: "860px", margin: "0 auto", position: "relative" }}>
            <p style={{ color: c.yellowLight, fontSize: "13px", fontWeight: "700", letterSpacing: "4px", marginBottom: "18px", textTransform: "uppercase" }}>THE CITY OF FESTIVALS</p>
            <h1 style={{ color: c.cream, fontSize: "clamp(40px, 7.5vw, 76px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 10px", lineHeight: 1.0, letterSpacing: "1px" }}>
              Milwaukee <span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "clamp(44px, 9vw, 96px)", display: "inline-block", transform: "rotate(-2deg)", padding: 0, margin: "0 0.14em 0 -0.06em" }}>Festivals</span> 2026
            </h1>
            <p style={{ color: c.beige, fontSize: "19px", lineHeight: 1.6, maxWidth: "680px", margin: "14px auto 0" }}>
              From the world's largest music festival to beloved ethnic celebrations, Milwaukee hosts 20+ major festivals each year. Here's your complete guide to festival season.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", margin: "22px 0 0" }}>
              <span style={{ border: "1px solid rgba(247,241,231,0.45)", color: c.cream, padding: "7px 16px", borderRadius: "999px", fontSize: "13px", fontWeight: 600 }}>20+ Annual Festivals</span>
              <span style={{ border: "1px solid rgba(247,241,231,0.45)", color: c.cream, padding: "7px 16px", borderRadius: "999px", fontSize: "13px", fontWeight: 600 }}>Henry Maier Festival Park</span>
              <span style={{ border: "1px solid rgba(247,241,231,0.45)", color: c.cream, padding: "7px 16px", borderRadius: "999px", fontSize: "13px", fontWeight: 600 }}>June - November</span>
            </div>
            {/* Stat strip */}
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", margin: "36px auto 0", maxWidth: "720px", borderTop: `2px solid ${c.yellow}`, borderBottom: `2px solid ${c.yellow}` }}>
              {[
                { n: "23", l: "Festivals Listed" },
                { n: "800+", l: "Summerfest Acts" },
                { n: "7", l: "Cultural Fests" },
                { n: "5", l: "Free Admission" },
              ].map((st, i) => (
                <div key={i} style={{ flex: "1 1 150px", padding: "18px 12px", textAlign: "center", borderLeft: i > 0 ? "1px solid rgba(235,223,193,0.25)" : "none" }}>
                  <p style={{ fontFamily: DISPLAY, color: c.yellow, fontSize: "clamp(30px, 4vw, 44px)", lineHeight: 1, margin: 0 }}>{st.n}</p>
                  <p style={{ color: c.beige, fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", margin: "6px 0 0" }}>{st.l}</p>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden="true" style={{ height: "40px" }} />
        </header>

        {/* Quick Navigation */}
        <nav aria-label="On this page" style={{ backgroundColor: c.white, borderBottom: `1px solid ${c.beige}`, padding: "18px 24px", position: "sticky", top: 0, zIndex: 5 }}>
          <div style={{ maxWidth: "860px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px 10px", alignItems: "center" }}>
            <span style={{ fontSize: "11px", fontWeight: "700", color: c.yellowDark, letterSpacing: "2px", marginRight: "6px" }}>JUMP TO</span>
            {[["june", "June"], ["july", "July"], ["august", "August"], ["fall", "Fall"]].map(([id, label]) => (
              <a key={id} href={`#${id}`} style={PILL}><span aria-hidden="true" style={{ color: c.yellowDark, fontWeight: 800, marginRight: "6px" }}>{MONTH_NUMBER[id]}</span>{" "}{label}</a>
            ))}
            <a href="#faq" style={PILL}>FAQ</a>
          </div>
        </nav>

        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "48px 24px" }}>
          <NewsletterCTA />

          {/* Ethnic & Cultural Festivals Highlight */}
          <section style={{ marginBottom: "60px", borderBottom: `1px solid ${c.beige}`, paddingBottom: "40px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "16px", flexWrap: "wrap" }}>
              <h2 style={{ ...H2, margin: 0 }}>Milwaukee's Famous Cultural Festivals</h2>
              <span aria-hidden="true" style={{ fontFamily: SCRIPT, color: c.blue2Dark, fontSize: "26px" }}>seven heritages, one lakefront</span>
            </div>
            <p style={{ color: "#3f4a3e", fontSize: "16.5px", lineHeight: 1.75, marginBottom: "18px" }}>
              Milwaukee's diverse communities have created a unique festival tradition. From African American heritage at Juneteenth to Polish, Italian, German, Irish, Mexican, and Native American celebrations—each festival honors culture through authentic food, music, dance, and community. Most take place on the beautiful lakefront at Henry Maier Festival Park.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {festivalHighlights.ethnicFestivals.map((name, i) => (
                <span key={i} style={PILL}>{name}</span>
              ))}
            </div>
          </section>

          {/* Monthly Festival Listings */}
          <MonthSection month="june" festivals={festivalsByMonth.june} monthLabel="June 2026" />
          <MonthSection month="july" festivals={festivalsByMonth.july} monthLabel="July 2026" />
          <MonthSection month="august" festivals={festivalsByMonth.august} monthLabel="August 2026" />
          <MonthSection month="fall" festivals={festivalsByMonth.fall} monthLabel="Fall 2026" />

          {/* Practical Info */}
          <section style={{ background: GRADIENT, padding: "36px 32px", borderRadius: "16px", marginBottom: "60px", position: "relative", overflow: "hidden" }}>
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: DOTS, backgroundSize: "220px 220px, 300px 300px, 260px 260px, 320px 320px" }} />
            <div style={{ position: "relative" }}>
              <h2 style={{ color: c.cream, fontSize: "clamp(26px, 4vw, 36px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 22px", letterSpacing: "0.5px" }}>Festival Tips &amp; <span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "1.25em" }}>Practical</span> Info</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "22px" }}>
                {[
                  ["Getting There", "Henry Maier Festival Park is at 200 N. Harbor Dr. Free parking is limited—take the free shuttle from park & rides, rideshare, or bike the Lakefront Trail directly to the gates."],
                  ["Saving Money", "Many festivals offer weekday discounts, afternoon admission deals, or free entry for kids. Check festival websites for promo codes and sponsor deals."],
                  ["What to Bring", "Sunscreen, comfortable shoes, cash (some vendors don't take cards), a light jacket for lakefront breezes, and an empty stomach for all the food!"],
                  ["Stay Connected", "Download festival apps for schedules and maps. Henry Maier Festival Park has free WiFi. Follow @VisitMilwaukee for live updates."],
                ].map(([title, body]) => (
                  <div key={title} style={{ borderTop: `2px solid ${c.yellow}`, paddingTop: "12px" }}>
                    <h3 style={{ color: c.cream, fontSize: "19px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>{title}</h3>
                    <p style={{ color: c.beige, fontSize: "14.5px", lineHeight: 1.65, margin: 0 }}>{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq" style={{ marginBottom: "60px", scrollMarginTop: "90px" }}>
            <h2 style={{ ...H2, marginBottom: "22px" }}>Frequently Asked Questions</h2>
            {faqs.map((faq, i) => (
              <div key={i} style={{ marginBottom: "14px", backgroundColor: c.white, padding: "22px 24px", borderRadius: "14px", border: `1px solid ${c.beige}`, borderLeft: `5px solid ${[c.blue2, c.green2, c.orangeDark, c.blue1, c.tanDark, c.green1, c.blue3][i % 7]}` }}>
                <h3 style={{ color: c.green1, fontSize: "18px", fontWeight: "700", marginBottom: "8px" }}>{faq.question}</h3>
                <p style={{ color: "#555", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>{faq.answer}</p>
              </div>
            ))}
          </section>

          {/* More Guides */}
          <section style={{ marginBottom: "60px" }}>
            <h2 style={{ ...H2, fontSize: "clamp(24px, 3.5vw, 30px)", marginBottom: "16px" }}>More Milwaukee Guides</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
              {[
                { href: "/events", label: "Events Calendar" },
                { href: "/things-to-do-milwaukee", label: "Things to Do" },
                { href: "/milwaukee-breweries", label: "Breweries" },
                { href: "/best-restaurants-milwaukee", label: "Restaurants" },
              ].map((g, i) => (
                <Link key={g.href} href={g.href} style={{ display: "block", backgroundColor: TONES[i % TONES.length], color: c.cream, padding: "16px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center" }}>{g.label}</Link>
              ))}
            </div>
          </section>

          {/* Newsletter CTA */}
          <section style={{ background: GRADIENT, padding: "36px 28px", borderRadius: "16px", textAlign: "center" }}>
            <h2 style={{ color: c.yellow, fontSize: "clamp(24px, 3.5vw, 32px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 12px" }}>Never Miss a Festival</h2>
            <p style={{ color: c.cream, fontSize: "16px", marginBottom: "22px" }}>Get festival announcements, lineup reveals, and ticket deals every Wednesday.</p>
            <Link href="/newsletter" style={{ display: "inline-block", backgroundColor: c.yellow, color: c.ink, padding: "14px 32px", borderRadius: "999px", fontWeight: "700", textDecoration: "none" }}>
              Subscribe Free
            </Link>
          </section>
        </div>
        </main>

        <RelatedGuides />
      <Footer />
      </div>
    </>
  );
}
