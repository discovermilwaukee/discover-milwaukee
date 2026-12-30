import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import RelatedGuides from "../components/RelatedGuides";
import NewsletterCTA from "../components/NewsletterCTA";
import { trackEvent } from "../lib/analytics";
import {
  UPDATED, UPDATED_LABEL, VERIFIED_AT_LABEL, PUBLISHED,
  DATE_TABS, FILTERS, SECTIONS, TOP_PICKS, EVENTS, PLUNGE, PRACTICAL, FAQS, NEIGHBORHOODS, byId,
} from "../lib/nye2027";

const SITE = "https://www.discover-milwaukee.com";
const PATH = "/new-years-eve-milwaukee";
const DISPLAY = "'Anton', system-ui, -apple-system, sans-serif";
const BODY = "'Jost', system-ui, -apple-system, sans-serif";
const SCRIPT = "'Damion', 'Brush Script MT', cursive";

// Brand palette (DiscoverMKE brand guide), same tokens as the Christmas pop-up guide.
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

const H1 = "The Ultimate Guide to New Year's Eve & New Year's Day in Milwaukee";
const TITLE = `New Year's Eve Milwaukee 2026: ${EVENTS.length} Verified Parties, Dinners & Jan. 1 Plans`;
const DESCRIPTION = `Every verified way to ring in 2027 in Milwaukee: ${EVENTS.length} New Year's Eve parties, rooftop and hotel celebrations, prix fixe dinners, concerts, free and family countdowns, the Polar Bear Plunge, New Year's Day brunch and how to get home.`;
const OG_IMAGE = `${SITE}/images/new-years-eve-milwaukee-og.png`;

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const isSoldOut = (e) => e.tags.includes("sold-out");

// Day-of-week for an ISO date in Milwaukee (the dates here are Dec 30, 2026 to Jan 3, 2027).
const DOW = { "2026-12-30": "Wednesday", "2026-12-31": "Thursday", "2027-01-01": "Friday", "2027-01-02": "Saturday", "2027-01-03": "Sunday" };

const structuredData = {
  article: {
    "@context": "https://schema.org",
    "@type": "Article",
    "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#faq"] },
    "headline": H1,
    "description": DESCRIPTION,
    "image": OG_IMAGE,
    "author": { "@type": "Organization", "name": "Discover Milwaukee" },
    "publisher": { "@type": "Organization", "name": "Discover Milwaukee", "logo": { "@type": "ImageObject", "url": `${SITE}/images/discover-milwaukee-logo.png` } },
    "datePublished": PUBLISHED,
    "dateModified": UPDATED,
    "mainEntityOfPage": `${SITE}${PATH}`,
  },
  itemList: {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "New Year's Eve and New Year's Day in Milwaukee, 2026-27",
    "numberOfItems": EVENTS.length,
    "itemListElement": EVENTS.map((e, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": e.name,
      "url": `${SITE}${PATH}#${e.id}`,
    })),
  },
  faqPage: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map((faq) => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })),
  },
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
      { "@type": "ListItem", "position": 2, "name": "Events & Seasonal", "item": `${SITE}/explore#events-seasonal` },
      { "@type": "ListItem", "position": 3, "name": "New Year's Eve", "item": `${SITE}${PATH}` },
    ],
  },
  // Event markup only for listings whose date, start time, street address and URL were all confirmed.
  events: EVENTS.filter((e) => e.schema === "event" && e.startTime && e.address && e.officialUrl).map((e) => {
    const tz = "-06:00";
    const start = `${e.date}T${e.startTime}:00${tz}`;
    const endDate = e.endDate || e.date;
    const end = e.endTime ? `${endDate}T${e.endTime}:00${tz}` : undefined;
    const ticket = (e.ctas || []).find((x) => x.kind === "tickets" || x.kind === "reservation");
    const availability = isSoldOut(e) ? "https://schema.org/SoldOut" : e.tags.includes("tickets-available") || e.tags.includes("free") ? "https://schema.org/InStock" : undefined;
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": e.name,
      "description": e.description,
      "startDate": start,
      ...(end ? { "endDate": end } : {}),
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "location": {
        "@type": "Place",
        "name": e.venue,
        "address": { "@type": "PostalAddress", "streetAddress": e.address, "addressLocality": e.city, "addressRegion": "WI", ...(e.zip ? { "postalCode": e.zip } : {}), "addressCountry": "US" },
      },
      "organizer": { "@type": "Organization", "name": e.organizer || e.venue, "url": e.officialUrl },
      "url": e.officialUrl,
      ...(e.minPrice != null ? {
        "offers": {
          "@type": "Offer",
          "price": String(e.minPrice),
          "priceCurrency": "USD",
          "url": ticket ? ticket.href : e.officialUrl,
          ...(availability ? { "availability": availability } : {}),
          "validFrom": PUBLISHED,
        },
      } : {}),
    };
  }),
};

const pill = (bg, color, border) => ({ display: "inline-flex", alignItems: "center", gap: "6px", backgroundColor: bg, color, border: `1.5px solid ${border || bg}`, padding: "9px 16px", borderRadius: "999px", fontSize: "14px", fontWeight: 700, fontFamily: BODY, textDecoration: "none", lineHeight: 1.2, cursor: "pointer" });

export default function NewYearsEveMilwaukee() {
  const [tab, setTab] = useState("all");
  const [active, setActive] = useState([]);
  const [hood, setHood] = useState("all");
  const [copied, setCopied] = useState(false);
  const countRef = useRef(null);

  const filtering = tab !== "all" || active.length > 0 || hood !== "all";

  const matches = (e) => {
    if (tab !== "all" && !e.tags.includes(tab)) return false;
    if (hood !== "all" && e.neighborhood !== hood) return false;
    return active.every((f) => e.tags.includes(f));
  };

  const visible = useMemo(() => EVENTS.filter(matches), [tab, active, hood]); // eslint-disable-line react-hooks/exhaustive-deps
  const visibleIds = new Set(visible.map((e) => e.id));

  const toggle = (id) => {
    setActive((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      trackEvent("nye_filter_change", { filter: id, on: !prev.includes(id), tab, neighborhood: hood });
      return next;
    });
  };
  const pickTab = (id) => { setTab(id); trackEvent("nye_date_tab", { tab: id }); };
  const reset = () => { setTab("all"); setActive([]); setHood("all"); trackEvent("nye_filter_reset", {}); };

  useEffect(() => {
    if (filtering && countRef.current) countRef.current.textContent = `${visible.length} of ${EVENTS.length} listings match`;
  }, [filtering, visible.length]);

  const share = async () => {
    const url = `${SITE}${PATH}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: H1, url });
        trackEvent("nye_share", { method: "native" });
        return;
      }
    } catch (_) { return; }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
      trackEvent("nye_share", { method: "copy" });
    } catch (_) {}
  };

  const cta = (e, x) => () => trackEvent(`nye_${x.kind}_click`, { event: e.id, section: e.section, label: x.label });

  const stats = {
    free: EVENTS.filter((e) => e.tags.includes("free")).length,
    family: EVENTS.filter((e) => e.tags.includes("family")).length,
    nyd: EVENTS.filter((e) => e.tags.includes("nyd")).length,
  };

  // Each listing is an open editorial entry, hairline-separated, like the pop-up guide:
  // identity column (number, name, venue, status) left; details, facts, tip and actions right.
  const ItemCard = ({ item, accent, accentText, index }) => {
    const soldOut = isSoldOut(item);
    const status = soldOut ? { text: "Sold out", tone: c.orangeDark }
      : item.tags.includes("free") ? { text: "Free", tone: c.green2Dark }
      : item.tags.includes("tickets-available") ? { text: item.statusLabel || "Tickets available", tone: c.blue2Dark }
      : item.statusLabel ? { text: item.statusLabel, tone: c.tanDark } : null;
    const label = { color: c.green1, fontWeight: 700, textTransform: "uppercase", fontSize: "11px", letterSpacing: "1.5px", paddingTop: "3px", fontFamily: BODY };
    const primaryKinds = ["tickets", "reservation", "waitlist"];
    return (
      <article id={item.id} className="r-padding" aria-labelledby={`${item.id}-title`} style={{ borderTop: index === 0 ? "none" : `1px solid ${c.beige}`, "--r-padding-m": index === 0 ? "0 0 28px" : "28px 0", "--r-padding-t": index === 0 ? "0 0 36px" : "36px 0", "--r-padding-d": index === 0 ? "0 0 36px" : "36px 0", scrollMarginTop: "150px" }}>
        <div className="r-gridTemplateColumns" style={{ display: "grid", "--r-gridTemplateColumns-m": "minmax(0, 1fr)", "--r-gridTemplateColumns-t": "220px minmax(0, 1fr)", "--r-gridTemplateColumns-d": "250px minmax(0, 1fr)", gap: "14px 44px", alignItems: "start" }}>
          <div>
            <span aria-hidden="true" style={{ display: "block", fontFamily: DISPLAY, color: accent, fontSize: "clamp(40px, 5vw, 56px)", lineHeight: 0.85, marginBottom: "10px" }}>{String(index + 1).padStart(2, "0")}</span>
            <h3 id={`${item.id}-title`} style={{ color: c.green1, fontSize: "clamp(22px, 3vw, 26px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 10px", lineHeight: 1.08 }}>{item.name}</h3>
            <p style={{ color: c.tanDark, fontSize: "12px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>{item.venue}{item.neighborhood ? ` · ${item.neighborhood}` : ""}</p>
            <p style={{ color: c.ink, fontSize: "14px", fontWeight: 600, margin: "0 0 6px", fontFamily: BODY }}>{item.dateLabel}</p>
            {status && (
              <p style={{ display: "flex", alignItems: "center", gap: "8px", color: status.tone, fontSize: "13px", fontWeight: 700, margin: 0, fontFamily: BODY, lineHeight: 1.4 }}>
                <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: status.tone, flexShrink: 0 }} />
                {status.text}
              </p>
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ color: "#3f4a3e", fontSize: "16px", lineHeight: 1.75, margin: "0 0 16px", fontFamily: BODY }}>{item.description}</p>
            <dl style={{ display: "grid", gridTemplateColumns: "max-content minmax(0, 1fr)", gap: "8px 18px", margin: 0, padding: "16px 0 0", borderTop: `1px dashed ${c.beige}`, fontSize: "14.5px", lineHeight: 1.6, fontFamily: BODY }}>
              <dt style={label}>Date</dt><dd style={{ color: c.ink, margin: 0 }}>{item.dateLabel}{item.dateNote ? ` (${item.dateNote})` : ""}</dd>
              {item.time && (<><dt style={label}>Time</dt><dd style={{ color: c.ink, margin: 0 }}>{item.time}</dd></>)}
              {(item.address || item.city) && (<><dt style={label}>Location</dt><dd style={{ color: c.ink, margin: 0 }}>{item.address ? `${item.address}, ${item.city}` : item.city}</dd></>)}
              {item.price && (<><dt style={label}>Price</dt><dd style={{ color: c.ink, margin: 0 }}>{item.price}</dd></>)}
              {item.age && (<><dt style={label}>Age</dt><dd style={{ color: c.ink, margin: 0 }}>{item.age}</dd></>)}
              {item.included && item.included.length > 0 && (<><dt style={label}>Includes</dt><dd style={{ color: c.ink, margin: 0 }}>{item.included.join(" · ")}</dd></>)}
              {item.reservations && (<><dt style={label}>Booking</dt><dd style={{ color: c.ink, margin: 0 }}>{item.reservations}</dd></>)}
            </dl>
            {item.tip && (
              <p style={{ margin: "18px 0 0", padding: "2px 0 2px 16px", borderLeft: `3px solid ${accent}`, color: "#3f4a3e", fontSize: "15px", lineHeight: 1.65, fontFamily: BODY, fontStyle: "italic" }}>
                <span aria-hidden="true" style={{ fontFamily: SCRIPT, fontStyle: "normal", color: accentText, fontSize: "23px", lineHeight: 1, marginRight: "10px", verticalAlign: "-3px" }}>Tip</span>{" "}
                {item.tip}
              </p>
            )}
            {item.ctas && item.ctas.length > 0 && (
              <p style={{ display: "flex", flexWrap: "wrap", gap: "10px", margin: "18px 0 0" }}>
                {item.ctas.map((x) => {
                  const primary = primaryKinds.includes(x.kind) && !soldOut;
                  return (
                    <a key={x.href + x.label} href={x.href} target="_blank" rel="noopener noreferrer" onClick={cta(item, x)} aria-label={`${x.label}: ${item.name} (opens in a new tab)`} style={primary ? pill(c.yellow, c.ink) : pill("transparent", c.green1, c.green1)}>
                      {x.label} <span aria-hidden="true">↗</span>
                    </a>
                  );
                })}
              </p>
            )}
          </div>
        </div>
      </article>
    );
  };

  const SectionHeader = ({ id, number, kicker, title, blurb, accent, count }) => (
    <div style={{ borderBottom: `1px solid ${c.beige}`, paddingBottom: "22px", marginBottom: "30px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "18px" }}>
        <span aria-hidden="true" style={{ fontFamily: DISPLAY, color: accent, fontSize: "clamp(44px, 7vw, 64px)", lineHeight: 0.9 }}>{number}</span>
        <div>
          <p style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>{kicker}</p>
          <h2 id={id} style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px", lineHeight: 1 }}>{title}</h2>
        </div>
      </div>
      <p style={{ color: "#4f5a4e", fontSize: "16px", lineHeight: 1.7, margin: "14px 0 0", maxWidth: "700px", fontFamily: BODY }}>{blurb}{filtering && count != null ? ` Showing ${count}.` : ""}</p>
    </div>
  );

  const navPill = { color: c.green1, backgroundColor: c.cream, border: `1px solid ${c.beige}`, padding: "7px 14px", borderRadius: "999px", fontSize: "13px", fontWeight: 600, fontFamily: BODY, textDecoration: "none" };
  const chip = (on) => ({ ...pill(on ? c.green1 : c.white, on ? c.cream : c.green1, on ? c.green1 : c.beige), padding: "8px 14px", fontSize: "13px" });

  const listSections = SECTIONS.filter((s) => EVENTS.some((e) => e.section === s.id));
  const sectionEvents = (s) => {
    const all = EVENTS.filter((e) => e.section === s.id);
    const shown = filtering ? all.filter((e) => visibleIds.has(e.id)) : all;
    return [...shown.filter((e) => !isSoldOut(e)), ...shown.filter(isSoldOut)];
  };
  const jumpSections = listSections.filter((s) => !filtering || sectionEvents(s).length > 0);

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="keywords" content="new year's eve milwaukee 2026, milwaukee new year's eve 2026, new year's eve parties milwaukee, things to do in milwaukee new year's eve, milwaukee nye 2026, new year's day milwaukee 2027, things to do in milwaukee january 1 2027, free new year's eve events milwaukee, family friendly new year's eve milwaukee, milwaukee nye parties 2027, milwaukee new year's eve dinner, milwaukee new year's eve hotels, milwaukee new year's eve fireworks, milwaukee new year's eve rooftop parties, milwaukee new year's day brunch, milwaukee polar bear plunge 2027, milwaukee noon year's eve, new year's eve milwaukee tickets, milwaukee new year's eve bar packages, what is open new year's day milwaukee" />
        <link rel="canonical" href={`${SITE}${PATH}`} />

        <meta property="og:title" content="New Year's Eve & New Year's Day in Milwaukee 2026-27" key="og:title" />
        <meta property="og:description" content={DESCRIPTION} key="og:description" />
        <meta property="og:url" content={`${SITE}${PATH}`} key="og:url" />
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:image" content={OG_IMAGE} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta property="og:image:alt" content="The Ultimate Guide to New Year's Eve and New Year's Day in Milwaukee" key="og:image:alt" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <meta name="twitter:title" content="New Year's Eve & New Year's Day in Milwaukee 2026-27" key="twitter:title" />
        <meta name="twitter:description" content={DESCRIPTION} key="twitter:description" />
        <meta name="twitter:image" content={OG_IMAGE} key="twitter:image" />
        <meta property="article:published_time" content={`${PUBLISHED}T00:00:00-06:00`} key="article:published_time" />
        <meta property="article:modified_time" content={`${UPDATED}T00:00:00-06:00`} key="article:modified_time" />
        <meta property="article:author" content="Discover Milwaukee" key="article:author" />
        <meta property="article:section" content="Events & Seasonal" key="article:section" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.article) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.itemList) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.faqPage) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.breadcrumb) }} />
        {structuredData.events.map((ev) => (
          <script key={ev.name + ev.startDate} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ev) }} />
        ))}
      </Head>

      <Nav />
      <Breadcrumbs />
      <div style={{ backgroundColor: c.cream, minHeight: "100vh", fontFamily: BODY }}>
        <main id="main-content" tabIndex={-1}>
          {/* Masthead: brand green to brand blue, Anton headline with the Damion accent, like the pop-up guide */}
          <header style={{ background: `linear-gradient(135deg, ${c.green1} 0%, #1F4A72 100%)`, padding: "72px 24px 0", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 12% 18%, rgba(240,166,35,0.18) 0 2px, transparent 3px), radial-gradient(circle at 88% 28%, rgba(247,241,231,0.16) 0 2px, transparent 3px), radial-gradient(circle at 70% 78%, rgba(240,166,35,0.14) 0 2px, transparent 3px), radial-gradient(circle at 30% 70%, rgba(88,173,195,0.18) 0 2px, transparent 3px)`, backgroundSize: "260px 260px, 340px 340px, 300px 300px, 380px 380px" }} />
            <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative" }}>
              <p style={{ color: c.yellowLight, fontSize: "13px", fontWeight: "700", letterSpacing: "4px", marginBottom: "18px", fontFamily: BODY, textTransform: "uppercase" }}>Dec. 31, 2026 to Jan. 3, 2027 · Updated {UPDATED_LABEL}</p>
              <h1 style={{ color: c.cream, fontSize: "clamp(34px, 6vw, 62px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 10px", lineHeight: 1.02, letterSpacing: "1px" }}>
                The Ultimate Guide to New Year&apos;s Eve <span aria-hidden="true">&amp;</span><span className="sr-only">and</span> New Year&apos;s Day in <span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "clamp(40px, 8vw, 86px)", display: "inline-block", transform: "rotate(-2deg)", padding: "0 8px" }}>Milwaukee</span>
              </h1>
              <p style={{ color: c.beige, fontSize: "19px", lineHeight: 1.6, maxWidth: "720px", margin: "14px auto 0", fontFamily: BODY }}>
                From champagne toasts and rooftop parties to family-friendly countdowns, bottomless brunches and the annual Polar Bear Plunge, here&apos;s how to ring in 2027 in Milwaukee.
              </p>
              {/* Stat strip */}
              <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0", margin: "36px auto 0", maxWidth: "720px", borderTop: `2px solid ${c.yellow}`, borderBottom: `2px solid ${c.yellow}` }}>
                {[
                  { n: String(EVENTS.length), l: "verified listings" },
                  { n: String(stats.free), l: "free" },
                  { n: String(stats.family), l: "family-friendly" },
                  { n: String(stats.nyd), l: "on New Year's Day" },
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

          {/* Sticky jump nav, like the pop-up guide */}
          <nav aria-label="On this page" style={{ backgroundColor: c.white, borderBottom: `1px solid ${c.beige}`, padding: "14px 24px", position: "sticky", top: 0, zIndex: 5 }}>
            <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px 10px", alignItems: "center" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", color: c.yellowDark, letterSpacing: "2px", fontFamily: BODY, marginRight: "6px" }}>JUMP TO</span>
              {TOP_PICKS.length > 0 && !filtering && <a href="#top-picks" style={navPill} onClick={() => trackEvent("nye_section_nav", { section: "top-picks" })}>Top Picks</a>}
              {jumpSections.map((s) => (
                <a key={s.id} href={`#${s.id}`} style={navPill} onClick={() => trackEvent("nye_section_nav", { section: s.id })}><span aria-hidden="true" style={{ color: c.yellowDark, fontWeight: 800, marginRight: "6px" }}>{s.number}</span>{" "}{s.short}</a>
              ))}
              {PRACTICAL.length > 0 && <a href="#getting-home" style={navPill} onClick={() => trackEvent("nye_section_nav", { section: "getting-home" })}>Getting Home</a>}
              {FAQS.length > 0 && <a href="#faq" style={navPill} onClick={() => trackEvent("nye_section_nav", { section: "faq" })}>FAQ</a>}
            </div>
          </nav>

          <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px 48px" }}>
            {/* Intro + last updated + share */}
            <p style={{ color: "#3f4a3e", fontSize: "17px", lineHeight: 1.75, margin: "0 0 14px", fontFamily: BODY }}>
              New Year&apos;s Eve falls on a Thursday this year, which means a four-day weekend for a lot of Milwaukee and a crowded calendar: hotel ballrooms and rooftop bars downtown, prix fixe dinners from East Town to Tosa, early countdowns for kids, a few things that cost nothing, and then the Bradford Beach plunge, Bloody Marys and a Bucks game on Friday. Every listing below was checked against the organizer&apos;s own page, ticket page or official post for the 2026-27 holiday by three separate reviewers. Where something could not be confirmed, it is not here.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px 18px", margin: "0 0 28px", padding: "12px 16px", backgroundColor: c.white, border: `1px solid ${c.beige}`, borderRadius: "12px" }}>
              <p style={{ fontSize: "13px", color: "#5b5b5b", margin: 0, fontFamily: BODY, lineHeight: 1.5 }}>
                Last verified <time dateTime={UPDATED}>{VERIFIED_AT_LABEL}</time>. Prices and availability move fast this week; the ticket or reservation page is always the final word.
              </p>
              <button type="button" onClick={share} style={{ ...pill(c.white, c.green1, c.green1), padding: "8px 14px", fontSize: "13px" }} aria-live="polite">
                {copied ? "Link copied" : "Share this guide"}
              </button>
            </div>

            {/* Date tabs + filters */}
            <section aria-labelledby="filters-heading" style={{ backgroundColor: c.white, border: `1px solid ${c.beige}`, borderRadius: "16px", padding: "20px 22px", marginBottom: "36px" }}>
              <h2 id="filters-heading" style={{ color: c.yellowDark, fontSize: "12px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 12px", fontFamily: BODY }}>Find your night</h2>
              <div role="group" aria-label="Date" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
                {DATE_TABS.map((t) => (
                  <button key={t.id} type="button" onClick={() => pickTab(t.id)} aria-pressed={tab === t.id} style={{ ...pill(tab === t.id ? c.green1 : c.cream, tab === t.id ? c.cream : c.green1, tab === t.id ? c.green1 : c.beige), flexDirection: "column", alignItems: "flex-start", gap: "2px", padding: "9px 16px" }}>
                    <span>{t.label}</span>
                    {t.sub && <span style={{ fontSize: "11px", fontWeight: 600, opacity: 0.85 }}>{t.sub}</span>}
                  </button>
                ))}
              </div>
              <div role="group" aria-label="Filters" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
                {FILTERS.map((f) => (
                  <button key={f.id} type="button" onClick={() => toggle(f.id)} aria-pressed={active.includes(f.id)} style={chip(active.includes(f.id))}>{f.label}</button>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px" }}>
                <label htmlFor="nye-hood" style={{ fontSize: "13px", fontWeight: 700, color: c.green1, fontFamily: BODY }}>Neighborhood</label>
                <select id="nye-hood" value={hood} onChange={(e) => { setHood(e.target.value); trackEvent("nye_filter_change", { filter: "neighborhood", value: e.target.value }); }} style={{ fontFamily: BODY, fontSize: "14px", padding: "8px 12px", borderRadius: "10px", border: `1px solid ${c.beige}`, backgroundColor: c.cream, color: c.ink, minWidth: "180px" }}>
                  <option value="all">All neighborhoods</option>
                  {NEIGHBORHOODS.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
                {filtering && (
                  <button type="button" onClick={reset} style={{ ...pill("transparent", c.orangeDark, c.orangeDark), padding: "7px 14px", fontSize: "13px" }}>Reset filters</button>
                )}
                <p ref={countRef} role="status" aria-live="polite" style={{ margin: 0, fontSize: "13px", color: "#5b5b5b", fontFamily: BODY, flex: "1 1 auto" }}>{filtering ? `${visible.length} of ${EVENTS.length} listings match` : `${EVENTS.length} listings. Pick a date or a filter to narrow the list.`}</p>
              </div>
            </section>

            <NewsletterCTA />

            {/* Top picks (editorial) */}
            {TOP_PICKS.length > 0 && !filtering && (
              <section id="top-picks" aria-labelledby="top-picks-heading" style={{ marginBottom: "60px", scrollMarginTop: "150px" }}>
                <div style={{ borderBottom: `1px solid ${c.beige}`, paddingBottom: "22px", marginBottom: "24px" }}>
                  <p style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>Our editors&apos; shortlist</p>
                  <h2 id="top-picks-heading" style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px", lineHeight: 1 }}>Discover Milwaukee&apos;s Top <span style={{ fontFamily: SCRIPT, color: c.blue2Dark, textTransform: "none", letterSpacing: 0, fontSize: "1.25em" }}>picks</span></h2>
                  <p style={{ color: "#4f5a4e", fontSize: "16px", lineHeight: 1.7, margin: "14px 0 0", maxWidth: "700px", fontFamily: BODY }}>Editorial recommendations, chosen from the verified listings below for what you actually get: the view, the music, what&apos;s included and what it costs. No paid placements.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
                  {TOP_PICKS.map((p, i) => {
                    const e = byId[p.eventId];
                    if (!e) return null;
                    return (
                      <a key={p.eventId} href={`#${e.id}`} onClick={() => trackEvent("nye_top_pick_click", { event: e.id })} style={{ display: "block", backgroundColor: c.white, border: `1px solid ${c.beige}`, borderTop: `5px solid ${[c.blue2, c.green2, c.orangeDark, c.blue1, c.tanDark, c.green1][i % 6]}`, borderRadius: "14px", padding: "18px 20px", textDecoration: "none" }}>
                        <span style={{ display: "block", color: c.yellowDark, fontSize: "11px", fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "6px", fontFamily: BODY }}>{p.label}</span>
                        <span style={{ display: "block", color: c.green1, fontFamily: DISPLAY, fontSize: "20px", textTransform: "uppercase", lineHeight: 1.1, marginBottom: "6px" }}>{e.name}</span>
                        <span style={{ display: "block", color: c.tanDark, fontSize: "12.5px", fontWeight: 700, marginBottom: "8px", fontFamily: BODY }}>{e.venue} · {e.dateLabel}</span>
                        <span style={{ display: "block", color: "#3f4a3e", fontSize: "14px", lineHeight: 1.55, fontFamily: BODY }}>{p.why}</span>
                      </a>
                    );
                  })}
                </div>
              </section>
            )}

            {filtering && visible.length === 0 && (
              <div role="status" style={{ backgroundColor: c.white, border: `1px solid ${c.beige}`, borderRadius: "14px", padding: "28px", textAlign: "center", marginBottom: "40px" }}>
                <p style={{ color: c.green1, fontFamily: DISPLAY, fontSize: "24px", textTransform: "uppercase", margin: "0 0 8px" }}>Nothing matches that combination</p>
                <p style={{ color: "#4f5a4e", fontSize: "15px", margin: "0 0 16px", fontFamily: BODY }}>Try fewer filters, or a different date.</p>
                <button type="button" onClick={reset} style={pill(c.yellow, c.ink)}>Reset filters</button>
              </div>
            )}

            {listSections.map((section) => {
              const items = sectionEvents(section);
              if (items.length === 0) return null;
              return (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} style={{ marginBottom: "60px", scrollMarginTop: "150px" }}>
                  <SectionHeader id={`${section.id}-heading`} number={section.number} kicker={section.kicker} title={section.title} blurb={section.blurb} accent={section.accent} count={items.length} />
                  {section.id === "plunge" && PLUNGE && (
                    <div style={{ background: `linear-gradient(135deg, ${c.green1} 0%, #1F4A72 100%)`, borderRadius: "20px", padding: "30px 28px", marginBottom: "30px", color: c.cream }}>
                      <p style={{ color: c.yellowLight, fontSize: "12px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>{PLUNGE.kicker}</p>
                      <h3 style={{ color: c.cream, fontSize: "clamp(24px, 4vw, 34px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 14px", letterSpacing: "0.5px", lineHeight: 1.05 }}>{PLUNGE.title}</h3>
                      {PLUNGE.paragraphs.map((p, i) => <p key={i} style={{ color: c.cream, fontSize: "16px", lineHeight: 1.7, margin: "0 0 12px", fontFamily: BODY }}>{p}</p>)}
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "14px", marginTop: "18px" }}>
                        {PLUNGE.columns.map((col) => (
                          <div key={col.heading} style={{ backgroundColor: "rgba(247,241,231,0.08)", border: `1px solid rgba(235,223,193,0.25)`, borderRadius: "14px", padding: "16px 18px" }}>
                            <h4 style={{ color: c.yellow, fontSize: "18px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 10px", letterSpacing: "0.5px" }}>{col.heading}</h4>
                            <ul style={{ margin: 0, paddingLeft: "18px", color: c.cream, fontSize: "14px", lineHeight: 1.65, fontFamily: BODY }}>
                              {col.items.map((it, i) => <li key={i} style={{ marginBottom: "6px" }}>{it}</li>)}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {PLUNGE.safety && (
                        <p style={{ color: c.beige, fontSize: "13.5px", lineHeight: 1.6, margin: "18px 0 0", fontFamily: BODY }}>{PLUNGE.safety}</p>
                      )}
                      {PLUNGE.sources && PLUNGE.sources.length > 0 && (
                        <p style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", margin: "14px 0 0", fontSize: "13px", fontFamily: BODY }}>
                          {PLUNGE.sources.map((s) => (
                            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" style={{ color: c.yellowLight, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }} aria-label={`${s.label} (opens in a new tab)`}>{s.label} <span aria-hidden="true">↗</span></a>
                          ))}
                        </p>
                      )}
                      {/* Room for a Discover Milwaukee plunge reel once it is posted. */}
                      <div id="plunge-social-embed" aria-hidden="true" />
                    </div>
                  )}
                  {items.map((item, i) => <ItemCard key={item.id} item={item} accent={section.accent} accentText={section.accentText} index={i} />)}
                </section>
              );
            })}

            {/* Transportation, parking and getting home */}
            {PRACTICAL.length > 0 && !(filtering && tab === "weekend") && (
              <section id="getting-home" aria-labelledby="getting-home-heading" style={{ background: `linear-gradient(135deg, ${c.green1} 0%, #3F6A3A 100%)`, borderRadius: "20px", padding: "36px 32px", marginBottom: "60px", color: c.cream, scrollMarginTop: "150px" }}>
                <p style={{ color: c.yellowLight, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>Plan the ride</p>
                <h2 id="getting-home-heading" style={{ color: c.cream, fontSize: "clamp(26px, 4vw, 36px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 18px", letterSpacing: "0.5px" }}>Transportation, Parking <span aria-hidden="true">&amp;</span><span className="sr-only">and</span> Getting <span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "1.25em" }}>home</span></h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
                  {PRACTICAL.map((p) => (
                    <div key={p.title} style={{ backgroundColor: "rgba(247,241,231,0.08)", border: `1px solid rgba(235,223,193,0.25)`, borderRadius: "14px", padding: "18px" }}>
                      <h3 style={{ color: c.yellow, fontSize: "19px", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 10px", letterSpacing: "0.5px" }}>{p.title}</h3>
                      <p style={{ color: c.cream, fontSize: "14px", lineHeight: 1.65, margin: "0 0 10px", fontFamily: BODY }}>{p.body}</p>
                      {p.href && <a href={p.href} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("nye_practical_click", { item: p.title })} style={{ color: c.yellowLight, fontWeight: 700, fontSize: "13.5px", textDecoration: "underline", textUnderlineOffset: "3px", fontFamily: BODY }} aria-label={`${p.linkLabel || "Details"}: ${p.title} (opens in a new tab)`}>{p.linkLabel || "Details"} <span aria-hidden="true">↗</span></a>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section style={{ marginBottom: "60px" }}>
              <h2 style={{ color: c.green1, fontSize: "clamp(26px, 4vw, 34px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "18px", letterSpacing: "0.5px" }}>More Milwaukee Guides</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                <Link href="/christmas-pop-up-bars-milwaukee" style={{ display: "block", backgroundColor: c.green1, color: c.cream, padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Christmas Pop-Up Bars →</Link>
                <Link href="/winter-guide-milwaukee" style={{ display: "block", backgroundColor: c.green2, color: "#FFFFFF", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Winter in Milwaukee →</Link>
                <Link href="/best-brunch-milwaukee" style={{ display: "block", backgroundColor: c.orangeDark, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Best Brunch →</Link>
                <Link href="/rooftop-bars-milwaukee" style={{ display: "block", backgroundColor: c.blue2, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Rooftop Bars →</Link>
                <Link href="/milwaukee-nightlife" style={{ display: "block", backgroundColor: c.green1, color: c.cream, padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Milwaukee Nightlife →</Link>
                <Link href="/ice-skating-milwaukee" style={{ display: "block", backgroundColor: c.green2, color: "#FFFFFF", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Ice Skating →</Link>
                <Link href="/late-night-food-milwaukee" style={{ display: "block", backgroundColor: c.orangeDark, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Late-Night Food →</Link>
                <Link href="/milwaukee-hotels" style={{ display: "block", backgroundColor: c.blue2, color: "#fff", padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>Where to Stay →</Link>
              </div>
            </section>

            {FAQS.length > 0 && (
              <section id="faq" aria-labelledby="faq-heading" style={{ marginBottom: "60px", scrollMarginTop: "150px" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "22px" }}>
                  <h2 id="faq-heading" style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px" }}>Questions</h2>
                  <span aria-hidden="true" style={{ fontFamily: SCRIPT, color: c.blue2Dark, fontSize: "28px" }}>answered</span>
                </div>
                {FAQS.map((faq, i) => (
                  <div key={i} style={{ marginBottom: "14px", backgroundColor: c.white, padding: "22px 24px", borderRadius: "14px", border: `1px solid ${c.beige}`, borderLeft: `5px solid ${[c.blue2, c.green2, c.orangeDark, c.blue1, c.tanDark, c.green1, c.blue3][i % 7]}` }}>
                    <h3 style={{ color: c.green1, fontSize: "18px", fontWeight: "700", marginBottom: "8px", fontFamily: BODY }}>{faq.question}</h3>
                    <p style={{ color: "#555", fontSize: "15px", lineHeight: 1.7, margin: 0, fontFamily: BODY }}>{faq.answer}</p>
                  </div>
                ))}
              </section>
            )}

            <p style={{ fontSize: "13px", color: "#5b5b5b", margin: "0 0 32px", fontFamily: BODY, lineHeight: 1.6 }}>
              Spot something that changed, or an event we missed? Email <a href="mailto:contact@discover-milwaukee.com" style={{ color: c.green1, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}>contact@discover-milwaukee.com</a> and we will check it and update the guide. Follow <a href="https://instagram.com/discovermilwaukee" target="_blank" rel="noopener noreferrer" style={{ color: c.green1, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }} aria-label="Discover Milwaukee on Instagram (opens in a new tab)">@discovermilwaukee on Instagram</a> for day-of updates.
            </p>

            <section style={{ background: `linear-gradient(135deg, ${c.green1} 0%, #44673D 100%)`, padding: "40px 32px", borderRadius: "18px", textAlign: "center" }}>
              <h2 style={{ color: c.yellow, fontSize: "clamp(24px, 3.5vw, 32px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "12px", letterSpacing: "0.5px" }}>Know What&apos;s Happening Every Week</h2>
              <p style={{ color: c.cream, fontSize: "16px", marginBottom: "22px", fontFamily: BODY, maxWidth: "560px", marginLeft: "auto", marginRight: "auto" }}>Want to know what&apos;s happening in Milwaukee every week? Get our favorite events, new openings and things to do delivered straight to your inbox.</p>
              <Link href="/newsletter" onClick={() => trackEvent("nye_newsletter_cta", { placement: "footer" })} style={{ display: "inline-block", backgroundColor: c.yellow, color: c.ink, padding: "15px 36px", borderRadius: "999px", fontWeight: "700", textDecoration: "none", fontFamily: BODY, fontSize: "16px" }}>Subscribe Free →</Link>
            </section>
          </div>
        </main>

        <RelatedGuides />
        <Footer />
      </div>
    </>
  );
}
