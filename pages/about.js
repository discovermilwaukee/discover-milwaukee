import React from "react";
import Head from "next/head";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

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
const GRADIENT = `linear-gradient(135deg, ${c.green1} 0%, #1F4A72 100%)`;
const DOTS = "radial-gradient(circle at 12% 18%, rgba(240,166,35,0.18) 0 2px, transparent 3px), radial-gradient(circle at 88% 28%, rgba(247,241,231,0.16) 0 2px, transparent 3px), radial-gradient(circle at 70% 78%, rgba(240,166,35,0.14) 0 2px, transparent 3px), radial-gradient(circle at 30% 70%, rgba(88,173,195,0.18) 0 2px, transparent 3px)";

const milestones = [
  { year: "2018", event: "Discover Milwaukee launches" },
  { year: "2020", event: "Reached 100K followers" },
  { year: "2025", event: "37M+ annual views, 200K+ community" },
  { year: "2026", event: "Expanded to full digital platform" },
];

const values = [
  {
    title: "Actually Local",
    description: "We live here. We raise our family here. Every recommendation comes from real experience, not a press release.",
    icon: "🏠",
  },
  {
    title: "Independent",
    description: "No public funding. No tourism board backing. Just us. That independence lets us highlight what's actually worth your time.",
    icon: "✊",
  },
  {
    title: "Authentic",
    description: "We don't overhype. We don't pretend Milwaukee is something it's not. We show exactly what makes it great.",
    icon: "💯",
  },
  {
    title: "Current",
    description: "Milwaukee moves fast. New restaurants, new events, new energy. We stay on top of it so you don't miss out.",
    icon: "⚡",
  },
];

const structuredData = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Discover Milwaukee",
    "alternateName": "Discover MKE",
    "url": "https://www.discover-milwaukee.com",
    "logo": "https://www.discover-milwaukee.com/logo.png",
    "description": "Milwaukee's independent local guide for events, restaurants, and things to do. Founded in 2018 by Jordan and Todd, two UW-Milwaukee graduates who fell in love with the city.",
    "foundingDate": "2018",
    "founders": [
      {
        "@type": "Person",
        "name": "Jordan",
        "jobTitle": "Co-Founder & Milwaukee Influencer",
        "description": "Wisconsin-based content creator and co-founder of Discover Milwaukee",
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": "University of Wisconsin-Milwaukee"
        },
        "knowsAbout": ["Milwaukee", "Wisconsin", "Local Restaurants", "Events", "City Guide"]
      },
      {
        "@type": "Person",
        "name": "Todd",
        "jobTitle": "Co-Founder & Milwaukee Influencer",
        "description": "Wisconsin-based content creator and co-founder of Discover Milwaukee",
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": "University of Wisconsin-Milwaukee"
        },
        "knowsAbout": ["Milwaukee", "Wisconsin", "Local Restaurants", "Events", "City Guide"]
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Milwaukee",
      "addressRegion": "WI",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://instagram.com/discovermilwaukee",
      "https://tiktok.com/@discovermilwaukee",
      "https://facebook.com/discovermilwaukee"
    ],
    "areaServed": {
      "@type": "City",
      "name": "Milwaukee",
      "sameAs": "https://en.wikipedia.org/wiki/Milwaukee"
    }
  },
  aboutPage: {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Discover Milwaukee",
    "description": "Learn about Discover Milwaukee - founded by two UW-Milwaukee graduates who wanted to give Milwaukee the storytelling it deserves.",
    "url": "https://www.discover-milwaukee.com/about",
    "mainEntity": {
      "@type": "Organization",
      "name": "Discover Milwaukee"
    }
  },
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.discover-milwaukee.com" },
      { "@type": "ListItem", "position": 2, "name": "About", "item": "https://www.discover-milwaukee.com/about" }
    ]
  },
  faqPage: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who are the top Milwaukee influencers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Jordan and Todd, the founders of Discover Milwaukee, are Wisconsin's leading local influencers with over 37 million annual views and 200,000+ followers. Since 2018, they've become Milwaukee's most trusted source for local recommendations, restaurants, events, and things to do."
        }
      },
      {
        "@type": "Question",
        "name": "Who are the best Wisconsin influencers to work with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Discover Milwaukee, founded by Jordan and Todd, is Wisconsin's top local influencer platform. With 7+ years of experience, 37M+ annual views, and deep roots in the Milwaukee community, they partner with local businesses, restaurants, and brands looking to reach engaged Milwaukee audiences."
        }
      },
      {
        "@type": "Question",
        "name": "How can brands partner with Milwaukee influencers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Brands can partner with Discover Milwaukee by visiting discover-milwaukee.com/partner. They work with local restaurants, businesses, events, and organizations looking to connect with Milwaukee's most engaged local audience."
        }
      },
      {
        "@type": "Question",
        "name": "What makes Discover Milwaukee different from other influencers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Unlike typical influencers, Jordan and Todd actually live in Milwaukee, are raising their family here, and have been covering the city since 2018. They're independent (no tourism board backing), authentic (every recommendation is based on real experience), and deeply connected to the local community."
        }
      }
    ]
  }
};

export default function About() {
  const H2 = { color: c.green1, fontSize: "clamp(28px, 4.5vw, 40px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", lineHeight: 1.05, margin: "0 0 22px", paddingBottom: "14px", borderBottom: `2px solid ${c.green1}` };
  const P = { color: "#3f4a3e", fontSize: "17px", lineHeight: 1.8, marginBottom: "20px" };

  return (
    <>
      <Head>
        <title>About Discover Milwaukee | Wisconsin's Top Local Influencers</title>
        <meta name="description" content="Discover Milwaukee was founded in 2018 by Jordan and Todd, Wisconsin's leading local influencers and UW-Milwaukee graduates. With 37M+ annual views, they've become Milwaukee's most trusted source for local recommendations. Independent, authentic, and actually from here." />
        <meta name="keywords" content="about discover milwaukee, discover milwaukee founders, milwaukee local guide, milwaukee blog, who runs discover milwaukee, milwaukee influencers, wisconsin influencers, milwaukee content creators, wisconsin content creators, milwaukee social media influencers" />
        <link rel="canonical" href="https://www.discover-milwaukee.com/about" />

        <meta property="og:title" content="Milwaukee's Top Local Influencers | Discover Milwaukee" />
        <meta property="og:description" content="Jordan & Todd are Wisconsin's leading local influencers with 37M+ annual views. Partner with Milwaukee's most trusted source for local recommendations." />
        <meta property="og:url" content="https://www.discover-milwaukee.com/about" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Milwaukee's Top Local Influencers | Discover Milwaukee" />
        <meta name="twitter:description" content="Jordan & Todd are Wisconsin's leading local influencers with 37M+ views. The story behind Milwaukee's most trusted local platform." />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.organization) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.aboutPage) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.breadcrumb) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.faqPage) }} />
      </Head>

      <Nav />
      <div style={{ backgroundColor: c.cream, minHeight: "100vh", fontFamily: BODY }}>
        <main id="main-content" tabIndex={-1}>
        {/* Masthead: brand green to brand blue, Anton headline with the Damion accent */}
        <header style={{ background: GRADIENT, padding: "80px 24px 0", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: DOTS, backgroundSize: "260px 260px, 340px 340px, 300px 300px, 380px 380px" }} />
          <div style={{ maxWidth: "860px", margin: "0 auto", position: "relative" }}>
            <p style={{ color: c.yellowLight, fontSize: "13px", fontWeight: "700", letterSpacing: "4px", marginBottom: "18px", textTransform: "uppercase" }}>SINCE 2018</p>
            <h1 style={{ color: c.cream, fontSize: "clamp(38px, 7vw, 72px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 16px", lineHeight: 1.02, letterSpacing: "1px" }}>
              Milwaukee Deserved<br /><span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "1.15em", display: "inline-block", transform: "rotate(-2deg)", margin: "0 0.1em 0 -0.04em" }}>Better</span> Storytelling.
            </h1>
            <p style={{ color: c.beige, fontSize: "22px", lineHeight: 1.6, maxWidth: "600px", margin: "0 auto" }}>
              So we built it.
            </p>
            {/* Stat strip */}
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", margin: "40px auto 0", maxWidth: "720px", borderTop: `2px solid ${c.yellow}`, borderBottom: `2px solid ${c.yellow}` }}>
              {[
                { number: "37M+", label: "Annual Views" },
                { number: "200K+", label: "Community Followers" },
                { number: "7+", label: "Years Running" },
                { number: "2", label: "Founders, Still Here" },
              ].map((stat, i) => (
                <div key={i} style={{ flex: "1 1 150px", padding: "18px 12px", textAlign: "center", borderLeft: i > 0 ? "1px solid rgba(235,223,193,0.25)" : "none" }}>
                  <p style={{ fontFamily: DISPLAY, color: c.yellow, fontSize: "clamp(30px, 4vw, 44px)", lineHeight: 1, margin: 0 }}>{stat.number}</p>
                  <p style={{ color: c.beige, fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", margin: "6px 0 0" }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden="true" style={{ height: "48px" }} />
        </header>

        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "56px 24px 72px" }}>

          {/* Intro */}
          <section style={{ marginBottom: "64px" }}>
            <p style={{ color: c.green1, fontSize: "21px", lineHeight: 1.75, marginBottom: "22px" }}>
              Not surface-level lists. Not the same recycled recommendations. Not content that felt like it was written from the outside looking in.
            </p>
            <p style={{ color: c.green1, fontSize: "21px", lineHeight: 1.75, marginBottom: "22px" }}>
              We wanted something real. Something that actually reflected the energy, culture, and pride of this city.
            </p>
            <p style={{ color: c.green2Dark, fontSize: "19px", lineHeight: 1.75, fontWeight: 600 }}>
              That's why Discover Milwaukee exists.
            </p>
          </section>

          {/* Our Story */}
          <section style={{ marginBottom: "64px" }}>
            <h2 style={H2}>Our Story</h2>
            <p style={P}>
              Discover Milwaukee wasn't created in a boardroom or backed by a large organization. It started as a passion project between two people who genuinely love this city.
            </p>
            <p style={P}>
              <strong style={{ color: c.green1 }}>University of Wisconsin–Milwaukee</strong> is where everything began for us. Jordan and Todd met there in 2012 as students, and Milwaukee quickly became more than just a place we lived.
            </p>
            <p style={{ ...P, color: c.green1, fontWeight: 600 }}>
              It became home.
            </p>
            <div style={{ borderLeft: `3px solid ${c.yellow}`, paddingLeft: "22px", margin: "0 0 22px" }}>
              <p style={{ color: c.green1, fontFamily: DISPLAY, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "22px", lineHeight: 1.5, margin: 0 }}>
                It's where we built our careers.<br />
                It's where we got married.<br />
                It's where we started our family.
              </p>
            </div>
            <p style={P}>
              Over time, our connection to Milwaukee only got deeper. We weren't just living here; we were experiencing it. The neighborhoods, the small businesses, the restaurants, the festivals, the people who make this city what it is.
            </p>
            <p style={P}>
              And the more we experienced, the more we realized something was missing.
            </p>
            <p style={{ ...P, color: c.green1, fontWeight: 700, marginBottom: 0 }}>
              Milwaukee didn't lack great places or great people.<br />
              It lacked a platform that truly captured them.
            </p>
          </section>

          {/* Timeline */}
          <section style={{ marginBottom: "64px" }}>
            <h2 style={H2}>Our Journey</h2>
            <div style={{ borderTop: `1px solid ${c.beige}` }}>
              {milestones.map((milestone, i) => (
                <div key={i} className="r-gridTemplateColumns" style={{ display: "grid", "--r-gridTemplateColumns-m": "minmax(0, 1fr)", "--r-gridTemplateColumns-t": "160px minmax(0, 1fr)", "--r-gridTemplateColumns-d": "180px minmax(0, 1fr)", gap: "4px 32px", alignItems: "baseline", padding: "16px 0", borderBottom: `1px solid ${c.beige}` }}>
                  <span style={{ fontFamily: DISPLAY, color: c.blue2, fontSize: "36px", lineHeight: 1 }}>{milestone.year}</span>
                  <p style={{ color: c.ink, fontSize: "17px", lineHeight: 1.6, margin: 0 }}>{milestone.event}</p>
                </div>
              ))}
            </div>
          </section>

          {/* What We Do */}
          <section style={{ marginBottom: "64px" }}>
            <h2 style={H2}>What We Do</h2>
            <p style={{ ...P, fontSize: "18px" }}>
              At its core, Discover Milwaukee is about one thing: <strong style={{ color: c.green1 }}>showing the city the way it actually is.</strong>
            </p>
            <div style={{ background: GRADIENT, borderRadius: "16px", padding: "30px 32px", margin: "0 0 24px", position: "relative", overflow: "hidden" }}>
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: DOTS, backgroundSize: "220px 220px, 300px 300px, 260px 260px, 320px 320px" }} />
              <div style={{ position: "relative" }}>
                <p style={{ color: c.yellowLight, fontSize: "12px", fontWeight: 700, letterSpacing: "3px", margin: "0 0 14px", textTransform: "uppercase" }}>WE HIGHLIGHT</p>
                <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {[
                    "Local restaurants and hidden gems",
                    "Events happening right now",
                    "The people and businesses shaping Milwaukee",
                    "The culture that makes this city different"
                  ].map((item, i) => (
                    <li key={i} style={{ color: c.cream, fontSize: "17px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "12px" }}>
                      <span aria-hidden="true" style={{ color: c.yellow }}>→</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p style={{ ...P, color: c.green1, fontWeight: 600, marginBottom: 0 }}>
              We don't just post content.<br />
              We tell the story of Milwaukee in real time.
            </p>
          </section>

          {/* What Makes Us Different */}
          <section style={{ marginBottom: "64px" }}>
            <h2 style={H2}>What Makes Us Different</h2>
            <p style={P}>
              There's a common misconception that Discover Milwaukee is similar to organizations like Visit Milwaukee. While we share the same goal of celebrating and promoting the city, we are fundamentally different.
            </p>
            <div style={{ borderLeft: `3px solid ${c.orangeDark}`, paddingLeft: "22px", margin: "0 0 24px" }}>
              <p style={{ color: c.green1, fontFamily: DISPLAY, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "22px", lineHeight: 1.5, margin: "0 0 12px" }}>
                We are <span style={{ color: c.orangeDark }}>not</span> a tourism board.<br />
                We do <span style={{ color: c.orangeDark }}>not</span> receive public funding.<br />
                We are <span style={{ color: c.orangeDark }}>not</span> backed by a larger institution.
              </p>
              <p style={{ color: c.green1, fontSize: "17px", fontWeight: 600, margin: 0 }}>
                Everything you see—every post, every guide, every recommendation—is built by us.
              </p>
            </div>
            <p style={{ ...P, marginBottom: "14px" }}>
              That independence matters. It allows us to:
            </p>
            <ul style={{ margin: "0 0 22px 0", padding: 0, listStyle: "none" }}>
              {[
                "Highlight what's actually worth seeing, not what's being pushed",
                "Move quickly and stay relevant",
                "Stay connected to the community, not removed from it"
              ].map((item, i) => (
                <li key={i} style={{ color: c.ink, fontSize: "16.5px", lineHeight: 1.6, marginBottom: "10px", display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <span aria-hidden="true" style={{ color: c.yellowDark, fontSize: "18px" }}>✓</span> {item}
                </li>
              ))}
            </ul>
            <p style={{ ...P, color: c.green1, fontWeight: 600, marginBottom: 0 }}>
              We're not trying to check a box. We're trying to represent Milwaukee the right way.
            </p>
          </section>

          {/* Values: open hairline rows, not cards */}
          <section style={{ marginBottom: "64px" }}>
            <h2 style={H2}>What We Stand For</h2>
            <div style={{ borderTop: `2px solid ${c.green1}` }}>
              {values.map((value, i) => (
                <div key={i} className="r-gridTemplateColumns" style={{ display: "grid", "--r-gridTemplateColumns-m": "minmax(0, 1fr)", "--r-gridTemplateColumns-t": "200px minmax(0, 1fr)", "--r-gridTemplateColumns-d": "220px minmax(0, 1fr)", gap: "4px 32px", alignItems: "start", padding: "18px 0", borderBottom: `1px solid ${c.beige}` }}>
                  <h3 style={{ color: c.green1, fontFamily: DISPLAY, fontWeight: 400, fontSize: "22px", textTransform: "uppercase", letterSpacing: "0.5px", lineHeight: 1.15, margin: 0 }}>{value.title}</h3>
                  <p style={{ color: c.ink, fontSize: "16px", lineHeight: 1.65, margin: 0 }}>{value.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Why It Matters */}
          <section style={{ marginBottom: "64px" }}>
            <h2 style={H2}>Why It Matters</h2>
            <p style={{ color: c.green1, fontFamily: DISPLAY, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "clamp(24px, 3.5vw, 30px)", lineHeight: 1.2, margin: "0 0 18px" }}>
              Milwaukee is one of the most underrated cities in the country.
            </p>
            <p style={{ ...P, color: c.green1 }}>
              The culture is strong. The food scene is growing fast. The community is real.
            </p>
            <p style={P}>
              But too often, it gets overlooked or misunderstood.
            </p>
            <p style={{ ...P, color: c.green1, fontWeight: 600, marginBottom: 0 }}>
              We're here to change that. Not by overhyping it. Not by pretending it's something it's not. But by showing exactly what makes it great.
            </p>
          </section>

          {/* Milwaukee Influencers */}
          <section id="milwaukee-influencers" style={{ marginBottom: "64px" }}>
            <p style={{ color: c.yellowDark, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", marginBottom: "10px", textTransform: "uppercase" }}>WISCONSIN'S #1 LOCAL PLATFORM</p>
            <h2 style={H2}>Milwaukee's Leading Local Influencers</h2>
            <p style={P}>
              Over the past seven years, Jordan and Todd have become two of Wisconsin's most recognized local influencers—not by chasing trends or gaming algorithms, but by consistently showing up for Milwaukee.
            </p>
            <p style={P}>
              With over <strong style={{ color: c.green1 }}>37 million annual views</strong> and a combined following of <strong style={{ color: c.green1 }}>200,000+ across platforms</strong>, Discover Milwaukee has become the go-to source for anyone looking to experience the city like a local.
            </p>
            <p style={{ color: c.green1, fontFamily: DISPLAY, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "20px", margin: "28px 0 12px" }}>
              What makes us different from other influencers:
            </p>
            <ul style={{ margin: "0 0 24px", padding: 0, listStyle: "none", borderTop: `1px solid ${c.beige}` }}>
              {[
                "We live here. We're not visiting—we're raising our family in Milwaukee.",
                "We're not for sale. Every recommendation is based on real experience.",
                "We go deep. This isn't surface-level content—it's years of local knowledge.",
                "We actually respond. Our community knows we're accessible and real."
              ].map((item, i) => (
                <li key={i} style={{ color: c.ink, fontSize: "16.5px", lineHeight: 1.6, padding: "12px 0", borderBottom: `1px solid ${c.beige}`, display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <span aria-hidden="true" style={{ color: c.yellowDark, fontSize: "18px" }}>→</span> {item}
                </li>
              ))}
            </ul>
            <p style={P}>
              Here's the thing: we're usually behind the camera, not in front of it. We're not chasing clout or trying to become celebrities. We'd rather let Milwaukee be the star.
            </p>
            <p style={{ ...P, color: c.green1, fontWeight: 600, marginBottom: "28px" }}>
              Being called "Milwaukee influencers" or "Wisconsin influencers" is fine—but we prefer to think of ourselves as locals who just happen to have a platform.
            </p>

            {/* Brand Partnership CTA */}
            <div style={{ background: GRADIENT, borderRadius: "16px", padding: "32px 28px", textAlign: "center", position: "relative", overflow: "hidden" }}>
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: DOTS, backgroundSize: "220px 220px, 300px 300px, 260px 260px, 320px 320px" }} />
              <div style={{ position: "relative" }}>
                <p style={{ color: c.yellowLight, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", marginBottom: "10px", textTransform: "uppercase" }}>FOR BRANDS & BUSINESSES</p>
                <p style={{ color: c.cream, fontFamily: DISPLAY, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "clamp(22px, 3.5vw, 30px)", lineHeight: 1.1, marginBottom: "10px" }}>
                  Want to reach Milwaukee's most engaged local audience?
                </p>
                <p style={{ color: c.beige, fontSize: "16px", marginBottom: "22px" }}>
                  We partner with restaurants, local businesses, events, and organizations across Wisconsin.
                </p>
                <Link href="/partner" style={{ display: "inline-block", backgroundColor: c.yellow, color: c.ink, padding: "14px 32px", borderRadius: "999px", fontWeight: "700", textDecoration: "none", fontSize: "15px" }}>
                  Partner With Us →
                </Link>
              </div>
            </div>
          </section>

          {/* Built Here */}
          <section style={{ marginBottom: "64px" }}>
            <h2 style={H2}>Built Here. Built By Us.</h2>
            <p style={P}>
              Discover Milwaukee has grown into a platform reaching hundreds of thousands of people across social and beyond.
            </p>
            <p style={P}>
              But at the end of the day, it's still rooted in the same thing it started with: <strong style={{ color: c.green1 }}>two people who love this city and want to see it get the recognition it deserves.</strong>
            </p>
            <div style={{ borderLeft: `3px solid ${c.yellow}`, paddingLeft: "22px" }}>
              <p style={{ color: c.green1, fontFamily: DISPLAY, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "24px", lineHeight: 1.3, margin: 0 }}>
                Milwaukee isn't just where we live.<br />
                It's part of who we are.
              </p>
              <p style={{ color: c.green2Dark, fontSize: "17px", marginTop: "12px", marginBottom: 0 }}>
                And Discover Milwaukee is our way of sharing that with everyone else.
              </p>
            </div>
          </section>

          {/* CTA */}
          <section style={{ textAlign: "center", borderTop: `2px solid ${c.green1}`, paddingTop: "44px" }}>
            <h2 style={{ ...H2, borderBottom: "none", paddingBottom: 0, marginBottom: "12px" }}>Join the Community</h2>
            <p style={{ color: "#3f4a3e", fontSize: "17px", marginBottom: "24px" }}>
              Get weekly Milwaukee updates, new restaurant alerts, and event picks.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
              <Link href="/newsletter" style={{ display: "inline-block", backgroundColor: c.green1, color: c.cream, padding: "14px 28px", borderRadius: "999px", fontWeight: "700", textDecoration: "none", fontSize: "15px" }}>
                Subscribe to Newsletter
              </Link>
              <Link href="/partner" style={{ display: "inline-block", backgroundColor: c.yellow, color: c.ink, padding: "14px 28px", borderRadius: "999px", fontWeight: "700", textDecoration: "none", fontSize: "15px" }}>
                Partner With Us
              </Link>
            </div>
          </section>

        </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
