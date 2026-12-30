import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import RelatedGuides from "../components/RelatedGuides";
import NewsletterCTA from "../components/NewsletterCTA";
import RegionMap from "../components/RegionMap";
import { trackEvent } from "../lib/analytics";
import {
  UPDATED, UPDATED_LABEL, VERIFIED_AT_LABEL, PUBLISHED, ABV_LABEL,
  TYPE_FILTERS, NEED_FILTERS, SECTIONS, MAP_CATEGORIES, TOP_PICKS, LISTINGS, THIRTY_ONE, ITINERARIES, FAQS, SPONSOR, NEIGHBORHOODS, byId,
} from "../lib/dryjan2027";

const SITE = "https://www.discover-milwaukee.com";
const PATH = "/dry-january-milwaukee";
const DISPLAY = "'Anton', system-ui, -apple-system, sans-serif";
const BODY = "'Jost', system-ui, -apple-system, sans-serif";
const SCRIPT = "'Damion', 'Brush Script MT', cursive";
const CHECKLIST_KEY = "dm-dry-january-2027-checklist";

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

const H1 = "The Ultimate Guide to Dry January in Milwaukee";
const TITLE = "Dry January Milwaukee 2027 | Mocktails & Things to Do";
const DESCRIPTION = `Dry January in Milwaukee, verified: ${LISTINGS.length} places and plans for zero-proof cocktails, non-alcoholic beer, alcohol-free date nights, late-night coffee, wellness and free things to do, plus January 2027 specials and a 31-day checklist.`;
const OG_IMAGE = `${SITE}/images/dry-january-milwaukee-og.png`;

const pill = (bg, color, border) => ({ display: "inline-flex", alignItems: "center", gap: "6px", backgroundColor: bg, color, border: `1.5px solid ${border || bg}`, padding: "9px 16px", borderRadius: "999px", fontSize: "14px", fontWeight: 700, fontFamily: BODY, textDecoration: "none", lineHeight: 1.2, cursor: "pointer" });
const firstSentence = (s) => (s || "").split(/(?<=\.)\s/)[0];
const haversineKm = (a, b) => { const R = 6371, dLat = ((b.lat - a.lat) * Math.PI) / 180, dLng = ((b.lng - a.lng) * Math.PI) / 180; const x = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };

// Hourly ISR so date-bound items (events, January specials) drop off without a redeploy.
export async function getStaticProps() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" }); // YYYY-MM-DD
  return { props: { today }, revalidate: 3600 };
}

const structuredData = {
  article: {
    "@context": "https://schema.org", "@type": "Article",
    "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["#faq"] },
    "headline": H1, "description": DESCRIPTION, "image": OG_IMAGE,
    "author": { "@type": "Organization", "name": "Discover Milwaukee" },
    "publisher": { "@type": "Organization", "name": "Discover Milwaukee", "logo": { "@type": "ImageObject", "url": `${SITE}/images/discover-milwaukee-logo.png` } },
    "datePublished": PUBLISHED, "dateModified": UPDATED, "mainEntityOfPage": `${SITE}${PATH}`,
  },
  itemList: {
    "@context": "https://schema.org", "@type": "ItemList", "name": "Dry January in Milwaukee: alcohol-free drinks, places and things to do", "numberOfItems": LISTINGS.length,
    "itemListElement": LISTINGS.map((l, i) => ({ "@type": "ListItem", "position": i + 1, "name": l.name, "url": `${SITE}${PATH}#${l.id}` })),
  },
  faqPage: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": FAQS.map((f) => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } })) },
  breadcrumb: {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
      { "@type": "ListItem", "position": 2, "name": "Events & Seasonal", "item": `${SITE}/explore#events-seasonal` },
      { "@type": "ListItem", "position": 3, "name": "Dry January", "item": `${SITE}${PATH}` },
    ],
  },
  // Event markup only for dated events with a start time, street address and URL. Businesses are not events.
  events: LISTINGS.filter((l) => l.kind === "event" && l.eventDate && l.startTime && l.address && l.officialUrl).map((l) => ({
    "@context": "https://schema.org", "@type": "Event", "name": l.name, "description": l.description,
    "startDate": `${l.eventDate}T${l.startTime}:00-06:00`, ...(l.endTime ? { "endDate": `${l.endDate || l.eventDate}T${l.endTime}:00-06:00` } : {}),
    "eventStatus": "https://schema.org/EventScheduled", "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": { "@type": "Place", "name": l.venue, "address": { "@type": "PostalAddress", "streetAddress": l.address, "addressLocality": l.city, "addressRegion": "WI", ...(l.zip ? { "postalCode": l.zip } : {}), "addressCountry": "US" } },
    "organizer": { "@type": "Organization", "name": l.organizer || l.venue, "url": l.officialUrl }, "url": l.officialUrl,
    ...(l.minPrice != null ? { "offers": { "@type": "Offer", "price": String(l.minPrice), "priceCurrency": "USD", "url": (l.ctas.find((x) => x.kind === "tickets") || {}).href || l.officialUrl, "availability": "https://schema.org/InStock", "validFrom": PUBLISHED } } : {}),
  })),
};

export default function DryJanuaryMilwaukee({ today }) {
  const [types, setTypes] = useState([]);
  const [needs, setNeeds] = useState([]);
  const [hood, setHood] = useState("all");
  const [query, setQuery] = useState("");
  const [near, setNear] = useState(null); // {lat,lng} | "denied" | "loading"
  const [copied, setCopied] = useState(false);
  const [done, setDone] = useState([]);
  const [storageOk, setStorageOk] = useState(true);

  // Date-bound records drop off after their date; January specials hide after their end date.
  const live = useMemo(() => LISTINGS.filter((l) => !(l.kind === "event" && l.eventDate && (l.endDate || l.eventDate) < today)), [today]);
  const specialLive = (l) => l.special && (!l.special.end || l.special.end >= today) && (!l.special.start || l.special.start <= today || true);

  const filtering = types.length > 0 || needs.length > 0 || hood !== "all" || query.trim().length > 0;
  const q = query.trim().toLowerCase();
  const matches = (l) => {
    if (types.length && !types.some((t) => l.tags.includes(t))) return false;
    if (hood !== "all" && l.neighborhood !== hood) return false;
    if (needs.some((n) => n === "special" ? !(l.tags.includes("special") && specialLive(l)) : !l.tags.includes(n))) return false;
    if (q) {
      const hay = [l.name, l.venue, l.neighborhood, l.city, l.description, l.featured, ...(l.naOptions || []).map((d) => d.name), ...(l.naBeer || []), ...(l.goodFor || [])].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };
  const visibleList = useMemo(() => {
    let list = live.filter(matches);
    if (near && near.lat) list = [...list].sort((a, b) => ((a.lat ? haversineKm(near, a) : 1e9) - (b.lat ? haversineKm(near, b) : 1e9)));
    return list;
  }, [live, types, needs, hood, q, near]); // eslint-disable-line react-hooks/exhaustive-deps
  const visibleIds = new Set(visibleList.map((l) => l.id));

  const toggleType = (id) => { setTypes((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])); trackEvent("dryjan_filter_change", { filter: id, group: "type" }); };
  const toggleNeed = (id) => { setNeeds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])); trackEvent("dryjan_filter_change", { filter: id, group: "need" }); };
  const reset = () => { setTypes([]); setNeeds([]); setHood("all"); setQuery(""); setNear(null); trackEvent("dryjan_filter_reset", {}); };
  const findNearby = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) { setNear("denied"); return; }
    setNear("loading");
    navigator.geolocation.getCurrentPosition((pos) => { setNear({ lat: pos.coords.latitude, lng: pos.coords.longitude }); trackEvent("dryjan_near_me", { ok: true }); }, () => { setNear("denied"); trackEvent("dryjan_near_me", { ok: false }); }, { maximumAge: 300000, timeout: 8000 });
  };

  // Checklist persistence (per-browser convenience only).
  useEffect(() => {
    try { const raw = window.localStorage.getItem(CHECKLIST_KEY); if (raw) setDone(JSON.parse(raw)); } catch (_) { setStorageOk(false); }
  }, []);
  const toggleDone = (n) => {
    setDone((prev) => {
      const next = prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n];
      try { window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next)); } catch (_) { setStorageOk(false); }
      if (prev.length === 0 && next.length === 1) trackEvent("dryjan_checklist_start", {});
      if (next.length === THIRTY_ONE.length) trackEvent("dryjan_checklist_complete", {});
      trackEvent("dryjan_checklist_toggle", { item: n, on: !prev.includes(n), count: next.length });
      return next;
    });
  };
  const resetChecklist = () => { setDone([]); try { window.localStorage.removeItem(CHECKLIST_KEY); } catch (_) {} trackEvent("dryjan_checklist_reset", {}); };

  const share = async () => {
    const url = `${SITE}${PATH}`;
    try { if (navigator.share) { await navigator.share({ title: H1, url }); trackEvent("dryjan_share", { method: "native" }); return; } } catch (_) { return; }
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2200); trackEvent("dryjan_share", { method: "copy" }); } catch (_) {}
  };
  const cta = (l, x) => () => trackEvent(`dryjan_${x.kind}_click`, { listing: l.id, name: l.name, section: l.section, label: x.label });

  const stats = {
    zero: live.filter((l) => l.tags.includes("zero")).length,
    alcoholFree: live.filter((l) => l.tags.includes("alcohol-free")).length,
    free: live.filter((l) => l.tags.includes("free")).length,
    drinks: live.reduce((n, l) => n + (l.naOptions ? l.naOptions.length : 0), 0),
  };

  const mapItems = visibleList.filter((l) => typeof l.lat === "number" && typeof l.lng === "number").map((l) => ({ name: l.name, slug: l.id, category: l.section, where: l.neighborhood, blurb: firstSentence(l.description), lat: l.lat, lng: l.lng }));

  const label = { color: c.green1, fontWeight: 700, textTransform: "uppercase", fontSize: "11px", letterSpacing: "1.5px", paddingTop: "3px", fontFamily: BODY };
  const abvChip = (abv) => ({ display: "inline-block", fontSize: "11px", fontWeight: 700, letterSpacing: "0.3px", padding: "2px 8px", borderRadius: "999px", marginLeft: "8px", verticalAlign: "1px", fontFamily: BODY, backgroundColor: abv === "zero" ? "#DCEBDD" : abv === "trace" ? "#E3EEF8" : c.beige, color: abv === "zero" ? "#1F4A2A" : abv === "trace" ? "#1E52A1" : c.tanDark });

  // Open editorial entry, hairline-separated: identity column left, details right (pop-up guide pattern).
  const ItemCard = ({ item, accent, accentText, index }) => {
    const special = specialLive(item) ? item.special : null;
    const status = item.tags.includes("alcohol-free") ? { text: "Entirely alcohol-free", tone: c.green2Dark } : item.statusLabel ? { text: item.statusLabel, tone: c.blue2Dark } : item.tags.includes("free") ? { text: "Free", tone: c.green2Dark } : null;
    const dist = near && near.lat && item.lat ? haversineKm(near, item) : null;
    const primaryKinds = ["tickets", "reservation", "book"];
    return (
      <article id={item.id} className="r-padding" aria-labelledby={`${item.id}-title`} style={{ borderTop: index === 0 ? "none" : `1px solid ${c.beige}`, "--r-padding-m": index === 0 ? "0 0 28px" : "28px 0", "--r-padding-t": index === 0 ? "0 0 36px" : "36px 0", "--r-padding-d": index === 0 ? "0 0 36px" : "36px 0", scrollMarginTop: "150px" }}>
        <div className="r-gridTemplateColumns" style={{ display: "grid", "--r-gridTemplateColumns-m": "minmax(0, 1fr)", "--r-gridTemplateColumns-t": "220px minmax(0, 1fr)", "--r-gridTemplateColumns-d": "250px minmax(0, 1fr)", gap: "14px 44px", alignItems: "start" }}>
          <div>
            <span aria-hidden="true" style={{ display: "block", fontFamily: DISPLAY, color: accent, fontSize: "clamp(40px, 5vw, 56px)", lineHeight: 0.85, marginBottom: "10px" }}>{String(index + 1).padStart(2, "0")}</span>
            <h3 id={`${item.id}-title`} style={{ color: c.green1, fontSize: "clamp(22px, 3vw, 26px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 10px", lineHeight: 1.08 }}>{item.name}</h3>
            <p style={{ color: c.tanDark, fontSize: "12px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>{item.neighborhood}{item.categoryLabel ? ` · ${item.categoryLabel}` : ""}</p>
            {item.dateLabel && <p style={{ color: c.ink, fontSize: "14px", fontWeight: 600, margin: "0 0 6px", fontFamily: BODY }}>{item.dateLabel}</p>}
            {status && (
              <p style={{ display: "flex", alignItems: "center", gap: "8px", color: status.tone, fontSize: "13px", fontWeight: 700, margin: "0 0 6px", fontFamily: BODY, lineHeight: 1.4 }}>
                <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: status.tone, flexShrink: 0 }} />{status.text}
              </p>
            )}
            {dist != null && <p style={{ color: c.blue2Dark, fontSize: "13px", fontWeight: 700, margin: 0, fontFamily: BODY }}>{dist < 1 ? `${Math.round(dist * 1000 / 100) / 10} km away` : `${(dist * 0.621371).toFixed(1)} mi away`}</p>}
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ color: "#3f4a3e", fontSize: "16px", lineHeight: 1.75, margin: "0 0 16px", fontFamily: BODY }}>{item.description}</p>
            <dl style={{ display: "grid", gridTemplateColumns: "max-content minmax(0, 1fr)", gap: "8px 18px", margin: 0, padding: "16px 0 0", borderTop: `1px dashed ${c.beige}`, fontSize: "14.5px", lineHeight: 1.6, fontFamily: BODY }}>
              {(item.address || item.city) && (<><dt style={label}>Location</dt><dd style={{ color: c.ink, margin: 0 }}>{item.address ? `${item.address}, ${item.city}` : item.city}</dd></>)}
              {item.time && (<><dt style={label}>Time</dt><dd style={{ color: c.ink, margin: 0 }}>{item.time}</dd></>)}
              {item.hours && (<><dt style={label}>Hours</dt><dd style={{ color: c.ink, margin: 0 }}>{item.hours}</dd></>)}
              {item.featured && (<><dt style={label}>What to order</dt><dd style={{ color: c.ink, margin: 0 }}>{item.featured}</dd></>)}
              {item.price && (<><dt style={label}>Price</dt><dd style={{ color: c.ink, margin: 0 }}>{item.price}</dd></>)}
              {item.duration && (<><dt style={label}>Duration</dt><dd style={{ color: c.ink, margin: 0 }}>{item.duration}</dd></>)}
              {item.age && (<><dt style={label}>Age</dt><dd style={{ color: c.ink, margin: 0 }}>{item.age}</dd></>)}
              {item.included && item.included.length > 0 && (<><dt style={label}>Includes</dt><dd style={{ color: c.ink, margin: 0 }}>{item.included.join(" · ")}</dd></>)}
              {item.reservations && (<><dt style={label}>Booking</dt><dd style={{ color: c.ink, margin: 0 }}>{item.reservations}</dd></>)}
              {item.alcoholNote && (<><dt style={label}>Alcohol</dt><dd style={{ color: c.ink, margin: 0 }}>{item.alcoholNote}</dd></>)}
            </dl>
            {item.naOptions && item.naOptions.length > 0 && (
              <div style={{ marginTop: "16px" }}>
                <p style={{ ...label, paddingTop: 0, margin: "0 0 8px" }}>Non-alcoholic options</p>
                <ul style={{ margin: 0, paddingLeft: "18px", color: c.ink, fontSize: "14.5px", lineHeight: 1.6, fontFamily: BODY }}>
                  {item.naOptions.map((d) => (
                    <li key={d.name} style={{ marginBottom: "4px" }}>
                      <strong>{d.name}</strong>{d.price ? ` (${d.price})` : ""}{d.note ? `: ${d.note}` : ""}
                      {d.abv && <span style={abvChip(d.abv)} title={ABV_LABEL[d.abv]}>{ABV_LABEL[d.abv]}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {item.naBeer && item.naBeer.length > 0 && (
              <p style={{ margin: "12px 0 0", fontSize: "14.5px", color: c.ink, fontFamily: BODY, lineHeight: 1.6 }}><span style={{ ...label, paddingTop: 0 }}>NA beer on the list </span>{item.naBeer.join(", ")}</p>
            )}
            {special && (
              <p style={{ margin: "16px 0 0", padding: "12px 14px", backgroundColor: "#FFF6E3", border: `1px solid ${c.yellow}`, borderRadius: "10px", color: c.ink, fontSize: "14.5px", lineHeight: 1.6, fontFamily: BODY }}>
                <strong style={{ color: c.yellowDark, textTransform: "uppercase", fontSize: "11px", letterSpacing: "1.5px", display: "block", marginBottom: "4px" }}>{item.tags.includes("special") ? "January special" : "In January"}</strong>{special.text}{special.end ? ` Through ${special.endLabel || special.end}.` : ""}
              </p>
            )}
            {item.goodFor && item.goodFor.length > 0 && (
              <p style={{ margin: "14px 0 0", display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
                <span style={{ ...label, paddingTop: 0 }}>Good for</span>
                {item.goodFor.map((g) => <span key={g} style={{ fontSize: "12.5px", fontWeight: 600, color: c.green1, backgroundColor: c.cream, border: `1px solid ${c.beige}`, borderRadius: "999px", padding: "3px 10px", fontFamily: BODY }}>{g}</span>)}
              </p>
            )}
            {item.tip && (
              <p style={{ margin: "18px 0 0", padding: "2px 0 2px 16px", borderLeft: `3px solid ${accent}`, color: "#3f4a3e", fontSize: "15px", lineHeight: 1.65, fontFamily: BODY, fontStyle: "italic" }}>
                <span aria-hidden="true" style={{ fontFamily: SCRIPT, fontStyle: "normal", color: accentText, fontSize: "23px", lineHeight: 1, marginRight: "10px", verticalAlign: "-3px" }}>Tip</span>{" "}{item.tip}
              </p>
            )}
            {item.ctas && item.ctas.length > 0 && (
              <p style={{ display: "flex", flexWrap: "wrap", gap: "10px", margin: "18px 0 0" }}>
                {item.ctas.map((x) => (
                  <a key={x.href + x.label} href={x.href} target="_blank" rel="noopener noreferrer" onClick={cta(item, x)} aria-label={`${x.label}: ${item.name} (opens in a new tab)`} style={primaryKinds.includes(x.kind) ? pill(c.yellow, c.ink) : pill("transparent", c.green1, c.green1)}>
                    {x.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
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

  const listSections = SECTIONS.filter((s) => live.some((l) => l.section === s.id));
  const sectionItems = (s) => { const all = live.filter((l) => l.section === s.id); const shown = filtering ? all.filter((l) => visibleIds.has(l.id)) : all; return near && near.lat ? [...shown].sort((a, b) => ((a.lat ? haversineKm(near, a) : 1e9) - (b.lat ? haversineKm(near, b) : 1e9))) : shown; };
  const jumpSections = listSections.filter((s) => !filtering || sectionItems(s).length > 0);
  const doneCount = THIRTY_ONE.filter((t) => done.includes(t.n)).length;

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="keywords" content="dry january milwaukee, dry january milwaukee 2027, best mocktails milwaukee, non alcoholic drinks milwaukee, things to do in milwaukee without drinking, milwaukee mocktails, alcohol free milwaukee, sober milwaukee, milwaukee zero proof cocktails, non alcoholic bars milwaukee, non alcoholic beer milwaukee, milwaukee breweries with na beer, milwaukee sober nightlife, alcohol free date ideas milwaukee, milwaukee sober date night, late night coffee milwaukee, dry january events milwaukee, milwaukee mocktail specials, milwaukee sober curious, milwaukee restaurants with mocktails, free things to do in milwaukee in january" />
        <link rel="canonical" href={`${SITE}${PATH}`} />
        <meta property="og:title" content={TITLE} key="og:title" />
        <meta property="og:description" content={DESCRIPTION} key="og:description" />
        <meta property="og:url" content={`${SITE}${PATH}`} key="og:url" />
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:image" content={OG_IMAGE} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta property="og:image:alt" content="The Ultimate Guide to Dry January in Milwaukee" key="og:image:alt" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <meta name="twitter:title" content={TITLE} key="twitter:title" />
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
        {structuredData.events.map((ev) => <script key={ev.name + ev.startDate} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ev) }} />)}
      </Head>

      <Nav />
      <Breadcrumbs />
      <div style={{ backgroundColor: c.cream, minHeight: "100vh", fontFamily: BODY }}>
        <main id="main-content" tabIndex={-1}>
          {/* Masthead: brand green to brand blue with the Damion accent, like the pop-up guide; a cooler, crisper January palette on the strip. */}
          <header style={{ background: `linear-gradient(135deg, ${c.green1} 0%, ${c.blue1} 100%)`, padding: "72px 24px 0", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 12% 18%, rgba(88,173,195,0.22) 0 2px, transparent 3px), radial-gradient(circle at 88% 28%, rgba(247,241,231,0.16) 0 2px, transparent 3px), radial-gradient(circle at 70% 78%, rgba(240,166,35,0.14) 0 2px, transparent 3px), radial-gradient(circle at 30% 70%, rgba(88,173,195,0.18) 0 2px, transparent 3px)`, backgroundSize: "260px 260px, 340px 340px, 300px 300px, 380px 380px" }} />
            <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative" }}>
              <p style={{ color: c.yellowLight, fontSize: "13px", fontWeight: "700", letterSpacing: "4px", marginBottom: "18px", fontFamily: BODY, textTransform: "uppercase" }}>January 2027 · Updated {UPDATED_LABEL}</p>
              <h1 style={{ color: c.cream, fontSize: "clamp(36px, 6.5vw, 68px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 10px", lineHeight: 1.02, letterSpacing: "1px" }}>
                The Ultimate Guide to <span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "clamp(40px, 8vw, 88px)", display: "inline-block", transform: "rotate(-2deg)", padding: "0 8px" }}>Dry January</span> in Milwaukee
              </h1>
              <p style={{ color: c.beige, fontSize: "19px", lineHeight: 1.6, maxWidth: "720px", margin: "14px auto 0", fontFamily: BODY }}>
                From zero-proof cocktails and non-alcoholic breweries to unique date nights and things to do around the city, here&apos;s how to enjoy Milwaukee without the hangover.
              </p>
              <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0", margin: "36px auto 0", maxWidth: "760px", borderTop: `2px solid ${c.blue3}`, borderBottom: `2px solid ${c.blue3}` }}>
                {[{ n: String(live.length), l: "verified places & plans" }, { n: String(stats.drinks), l: "named zero-proof drinks" }, { n: String(stats.alcoholFree), l: "entirely alcohol-free" }, { n: String(stats.free), l: "free" }].map((s, i) => (
                  <div key={i} style={{ flex: "1 1 150px", padding: "18px 12px", textAlign: "center", borderLeft: i > 0 ? `1px solid rgba(235,223,193,0.25)` : "none" }}>
                    <span style={{ display: "block", fontFamily: DISPLAY, color: c.yellow, fontSize: "clamp(30px, 4vw, 44px)", lineHeight: 1 }}>{s.n}</span>
                    <span style={{ display: "block", color: c.beige, fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "8px", fontFamily: BODY }}>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div aria-hidden="true" style={{ height: "40px" }} />
          </header>

          <nav aria-label="On this page" style={{ backgroundColor: c.white, borderBottom: `1px solid ${c.beige}`, padding: "14px 24px", position: "sticky", top: 0, zIndex: 5 }}>
            <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px 10px", alignItems: "center" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", color: c.yellowDark, letterSpacing: "2px", fontFamily: BODY, marginRight: "6px" }}>JUMP TO</span>
              {TOP_PICKS.length > 0 && !filtering && <a href="#top-picks" style={navPill} onClick={() => trackEvent("dryjan_section_nav", { section: "top-picks" })}>Top Picks</a>}
              <a href="#map" style={navPill} onClick={() => trackEvent("dryjan_section_nav", { section: "map" })}>Map</a>
              {jumpSections.map((s) => <a key={s.id} href={`#${s.id}`} style={navPill} onClick={() => trackEvent("dryjan_section_nav", { section: s.id })}><span aria-hidden="true" style={{ color: c.yellowDark, fontWeight: 800, marginRight: "6px" }}>{s.number}</span>{" "}{s.short}</a>)}
              {THIRTY_ONE.length > 0 && <a href="#thirty-one" style={navPill} onClick={() => trackEvent("dryjan_section_nav", { section: "thirty-one" })}>31 Things</a>}
              {ITINERARIES.length > 0 && <a href="#itineraries" style={navPill} onClick={() => trackEvent("dryjan_section_nav", { section: "itineraries" })}>Itineraries</a>}
              {FAQS.length > 0 && <a href="#faq" style={navPill} onClick={() => trackEvent("dryjan_section_nav", { section: "faq" })}>FAQ</a>}
            </div>
          </nav>

          <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px 48px" }}>
            <p style={{ color: "#3f4a3e", fontSize: "17px", lineHeight: 1.75, margin: "0 0 14px", fontFamily: BODY }}>
              Milwaukee built its reputation on beer, which is exactly why a month off is more interesting here than almost anywhere: the same bars that take a brandy old fashioned seriously are now taking the zero-proof version seriously, the breweries have real non-alcoholic beer on tap, and the city has plenty to do after dark that was never about the drink. This guide is for anyone doing Dry January, anyone sober-curious, anyone who does not drink, and anyone who is the designated driver this weekend. Every listing was checked against the business&apos;s own current menu, booking page or announcement by three separate reviewers, and the alcohol statement on every drink is the maker&apos;s, not ours.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px 18px", margin: "0 0 28px", padding: "12px 16px", backgroundColor: c.white, border: `1px solid ${c.beige}`, borderRadius: "12px" }}>
              <p style={{ fontSize: "13px", color: "#5b5b5b", margin: 0, fontFamily: BODY, lineHeight: 1.5 }}>
                Last verified <time dateTime={UPDATED}>{VERIFIED_AT_LABEL}</time>. Menus and January specials change; the business&apos;s own page is the final word. Products sold as non-alcoholic may contain trace alcohol (U.S. labeling allows under 0.5% ABV); if you need strictly 0.0%, ask before you order.
              </p>
              <button type="button" onClick={share} style={{ ...pill(c.white, c.green1, c.green1), padding: "8px 14px", fontSize: "13px" }} aria-live="polite">{copied ? "Link copied" : "Share this guide"}</button>
            </div>

            {SPONSOR && (
              <aside aria-label="Presenting sponsor" style={{ margin: "0 0 28px", padding: "14px 18px", border: `1px solid ${c.beige}`, borderRadius: "12px", backgroundColor: c.white, display: "flex", alignItems: "center", gap: "14px", fontFamily: BODY }}>
                <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", color: c.tanDark }}>Presented by</span>
                <a href={SPONSOR.href} target="_blank" rel="noopener noreferrer sponsored" style={{ color: c.green1, fontWeight: 700 }}>{SPONSOR.name}</a>
                {SPONSOR.text && <span style={{ color: "#5b5b5b", fontSize: "13px" }}>{SPONSOR.text}</span>}
              </aside>
            )}

            {/* Search + filters */}
            <section aria-labelledby="filters-heading" style={{ backgroundColor: c.white, border: `1px solid ${c.beige}`, borderRadius: "16px", padding: "20px 22px", marginBottom: "36px" }}>
              <h2 id="filters-heading" style={{ color: c.yellowDark, fontSize: "12px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 12px", fontFamily: BODY }}>Find your spot</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "14px" }}>
                <label htmlFor="dryjan-search" className="sr-only">Search places, drinks and neighborhoods</label>
                <input id="dryjan-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} onBlur={() => query && trackEvent("dryjan_search", { q: query.slice(0, 60) })} placeholder="Search: espresso tonic, Bay View, pottery, hop water…" style={{ flex: "1 1 260px", fontFamily: BODY, fontSize: "15px", padding: "10px 14px", borderRadius: "10px", border: `1px solid ${c.beige}`, backgroundColor: c.cream, color: c.ink }} />
                <button type="button" onClick={findNearby} aria-pressed={!!(near && near.lat)} style={{ ...pill(near && near.lat ? c.green1 : c.white, near && near.lat ? c.cream : c.green1, near && near.lat ? c.green1 : c.green1), padding: "9px 14px", fontSize: "13px" }}>{near === "loading" ? "Locating…" : near && near.lat ? "Sorted by distance" : "Near me"}</button>
              </div>
              {near === "denied" && <p role="status" style={{ margin: "0 0 12px", fontSize: "13px", color: c.orangeDark, fontFamily: BODY }}>Location is off or unavailable; the list stays in editorial order.</p>}
              <div role="group" aria-label="Type" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "10px" }}>
                {TYPE_FILTERS.map((f) => <button key={f.id} type="button" onClick={() => toggleType(f.id)} aria-pressed={types.includes(f.id)} style={chip(types.includes(f.id))}>{f.label}</button>)}
              </div>
              <div role="group" aria-label="Needs" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
                {NEED_FILTERS.map((f) => <button key={f.id} type="button" onClick={() => toggleNeed(f.id)} aria-pressed={needs.includes(f.id)} style={{ ...chip(needs.includes(f.id)), borderStyle: needs.includes(f.id) ? "solid" : "dashed" }}>{f.label}</button>)}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 16px" }}>
                <label htmlFor="dryjan-hood" style={{ fontSize: "13px", fontWeight: 700, color: c.green1, fontFamily: BODY }}>Neighborhood</label>
                <select id="dryjan-hood" value={hood} onChange={(e) => { setHood(e.target.value); trackEvent("dryjan_filter_change", { filter: "neighborhood", value: e.target.value }); }} style={{ fontFamily: BODY, fontSize: "14px", padding: "8px 12px", borderRadius: "10px", border: `1px solid ${c.beige}`, backgroundColor: c.cream, color: c.ink, minWidth: "180px" }}>
                  <option value="all">All neighborhoods</option>
                  {NEIGHBORHOODS.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
                {(filtering || (near && near.lat)) && <button type="button" onClick={reset} style={{ ...pill("transparent", c.orangeDark, c.orangeDark), padding: "7px 14px", fontSize: "13px" }}>Reset</button>}
                <p role="status" aria-live="polite" style={{ margin: 0, fontSize: "13px", color: "#5b5b5b", fontFamily: BODY, flex: "1 1 auto" }}>{filtering ? `${visibleList.length} of ${live.length} match` : `${live.length} verified places and plans. Combine any filters; the map follows.`}</p>
              </div>
            </section>

            <NewsletterCTA />

            {TOP_PICKS.length > 0 && !filtering && (
              <section id="top-picks" aria-labelledby="top-picks-heading" style={{ marginBottom: "60px", scrollMarginTop: "150px" }}>
                <div style={{ borderBottom: `1px solid ${c.beige}`, paddingBottom: "22px", marginBottom: "24px" }}>
                  <p style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>Our editors&apos; shortlist</p>
                  <h2 id="top-picks-heading" style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px", lineHeight: 1 }}>Discover Milwaukee&apos;s Top <span style={{ fontFamily: SCRIPT, color: c.blue2Dark, textTransform: "none", letterSpacing: 0, fontSize: "1.25em" }}>picks</span></h2>
                  <p style={{ color: "#4f5a4e", fontSize: "16px", lineHeight: 1.7, margin: "14px 0 0", maxWidth: "700px", fontFamily: BODY }}>Editorial choices from the verified listings below, judged on variety, originality, value, atmosphere and what is actually on the menu. No paid placements; nobody from the guide claims to have tasted every drink.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
                  {TOP_PICKS.map((p, i) => { const l = byId[p.id]; if (!l) return null; return (
                    <a key={p.id + p.label} href={`#${l.id}`} onClick={() => trackEvent("dryjan_top_pick_click", { listing: l.id })} style={{ display: "block", backgroundColor: c.white, border: `1px solid ${c.beige}`, borderTop: `5px solid ${[c.blue2, c.green2, c.blue1, c.orangeDark, c.blue3, c.green1][i % 6]}`, borderRadius: "14px", padding: "18px 20px", textDecoration: "none" }}>
                      <span style={{ display: "block", color: c.yellowDark, fontSize: "11px", fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "6px", fontFamily: BODY }}>{p.label}</span>
                      <span style={{ display: "block", color: c.green1, fontFamily: DISPLAY, fontSize: "20px", textTransform: "uppercase", lineHeight: 1.1, marginBottom: "6px" }}>{l.name}</span>
                      <span style={{ display: "block", color: c.tanDark, fontSize: "12.5px", fontWeight: 700, marginBottom: "8px", fontFamily: BODY }}>{l.neighborhood}</span>
                      <span style={{ display: "block", color: "#3f4a3e", fontSize: "14px", lineHeight: 1.55, fontFamily: BODY }}>{p.why}</span>
                    </a>
                  ); })}
                </div>
              </section>
            )}

            <section id="map" aria-labelledby="map-heading" style={{ marginBottom: "60px", scrollMarginTop: "150px" }}>
              <p style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>Mapped</p>
              <h2 id="map-heading" style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 10px", letterSpacing: "0.5px", lineHeight: 1 }}>Where Everything Is</h2>
              <p style={{ color: "#4f5a4e", fontSize: "16px", lineHeight: 1.7, margin: "0 0 20px", maxWidth: "700px", fontFamily: BODY }}>Every pinned spot has a building-level location checked against its street address; places we could not pin that precisely appear in the lists but not on the map. The map follows the filters above; tap a dot to jump to its listing, or use Near me to sort every list by distance.</p>
              <RegionMap items={mapItems} categories={MAP_CATEGORIES} />
            </section>

            {filtering && visibleList.length === 0 && (
              <div role="status" style={{ backgroundColor: c.white, border: `1px solid ${c.beige}`, borderRadius: "14px", padding: "28px", textAlign: "center", marginBottom: "40px" }}>
                <p style={{ color: c.green1, fontFamily: DISPLAY, fontSize: "24px", textTransform: "uppercase", margin: "0 0 8px" }}>Nothing matches that combination</p>
                <p style={{ color: "#4f5a4e", fontSize: "15px", margin: "0 0 16px", fontFamily: BODY }}>Try fewer filters or a different neighborhood.</p>
                <button type="button" onClick={reset} style={pill(c.yellow, c.ink)}>Reset</button>
              </div>
            )}

            {listSections.map((section) => { const items = sectionItems(section); if (items.length === 0) return null; return (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} style={{ marginBottom: "60px", scrollMarginTop: "150px" }}>
                <SectionHeader id={`${section.id}-heading`} number={section.number} kicker={section.kicker} title={section.title} blurb={section.blurb} accent={section.accent} count={items.length} />
                {items.map((item, i) => <ItemCard key={item.id} item={item} accent={section.accent} accentText={section.accentText} index={i} />)}
              </section>
            ); })}

            {THIRTY_ONE.length > 0 && (
              <section id="thirty-one" aria-labelledby="thirty-one-heading" style={{ background: `linear-gradient(135deg, ${c.green1} 0%, ${c.blue1} 100%)`, borderRadius: "20px", padding: "36px 32px", marginBottom: "60px", color: c.cream, scrollMarginTop: "150px" }}>
                <p style={{ color: c.yellowLight, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>The checklist</p>
                <h2 id="thirty-one-heading" style={{ color: c.cream, fontSize: "clamp(26px, 4vw, 38px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: "0 0 12px", letterSpacing: "0.5px", lineHeight: 1.05 }}>31 Things to Do in Milwaukee During <span style={{ fontFamily: SCRIPT, color: c.yellow, textTransform: "none", letterSpacing: 0, fontSize: "1.2em" }}>Dry January</span></h2>
                <p style={{ color: c.beige, fontSize: "15px", lineHeight: 1.65, margin: "0 0 18px", maxWidth: "720px", fontFamily: BODY }}>Thirty-one specific things, in any order, all from the verified listings on this page. Check them off as you go; progress is saved in this browser only, no account needed.</p>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 18px", marginBottom: "18px" }}>
                  <p role="status" aria-live="polite" style={{ margin: 0, fontFamily: DISPLAY, fontSize: "22px", color: c.yellow, letterSpacing: "0.5px" }}>{doneCount} of {THIRTY_ONE.length} done</p>
                  <div aria-hidden="true" style={{ flex: "1 1 200px", height: "8px", backgroundColor: "rgba(247,241,231,0.2)", borderRadius: "8px", overflow: "hidden" }}><div style={{ width: `${(doneCount / THIRTY_ONE.length) * 100}%`, height: "100%", backgroundColor: c.yellow, transition: "width 200ms ease" }} /></div>
                  <button type="button" onClick={resetChecklist} style={{ ...pill("transparent", c.cream, "rgba(247,241,231,0.5)"), padding: "7px 14px", fontSize: "13px" }}>Reset checklist</button>
                  <button type="button" onClick={share} style={{ ...pill(c.yellow, c.ink), padding: "7px 14px", fontSize: "13px" }}>{copied ? "Link copied" : "Share the challenge"}</button>
                </div>
                {!storageOk && <p style={{ color: c.beige, fontSize: "13px", margin: "0 0 12px", fontFamily: BODY }}>This browser is not saving progress (private window or storage blocked); checks will reset when you leave.</p>}
                <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "8px 18px" }}>
                  {THIRTY_ONE.map((t) => { const l = t.id ? byId[t.id] : null; const checked = done.includes(t.n); return (
                    <li key={t.n} style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "8px 10px", borderRadius: "10px", backgroundColor: checked ? "rgba(240,166,35,0.14)" : "rgba(247,241,231,0.06)" }}>
                      <input id={`t31-${t.n}`} type="checkbox" checked={checked} onChange={() => toggleDone(t.n)} style={{ width: "20px", height: "20px", marginTop: "2px", accentColor: c.yellow, flexShrink: 0 }} />
                      <label htmlFor={`t31-${t.n}`} style={{ color: c.cream, fontSize: "14.5px", lineHeight: 1.5, fontFamily: BODY, textDecoration: checked ? "line-through" : "none", opacity: checked ? 0.8 : 1 }}>
                        <span style={{ fontFamily: DISPLAY, color: c.yellow, marginRight: "8px" }}>{t.n}</span>{t.text}{l && <> <a href={`#${l.id}`} style={{ color: c.yellowLight, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px", whiteSpace: "nowrap" }}>{l.name} →</a></>}
                      </label>
                    </li>
                  ); })}
                </ol>
              </section>
            )}

            {ITINERARIES.length > 0 && (
              <section id="itineraries" aria-labelledby="itineraries-heading" style={{ marginBottom: "60px", scrollMarginTop: "150px" }}>
                <div style={{ borderBottom: `1px solid ${c.beige}`, paddingBottom: "22px", marginBottom: "24px" }}>
                  <p style={{ color: c.orangeDark, fontSize: "12px", fontWeight: "700", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 6px", fontFamily: BODY }}>Ready-made plans</p>
                  <h2 id="itineraries-heading" style={{ color: c.green1, fontSize: "clamp(28px, 4.5vw, 42px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", margin: 0, letterSpacing: "0.5px", lineHeight: 1 }}>How to Spend a Night Out in Milwaukee Without <span style={{ fontFamily: SCRIPT, color: c.blue2Dark, textTransform: "none", letterSpacing: 0, fontSize: "1.25em" }}>drinking</span></h2>
                  <p style={{ color: "#4f5a4e", fontSize: "16px", lineHeight: 1.7, margin: "14px 0 0", maxWidth: "700px", fontFamily: BODY }}>Two to four stops that actually fit together. Walking times come from street routing between the verified addresses; costs are estimates per person from posted prices and leave out tax, tip, parking and transportation.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
                  {ITINERARIES.map((it, i) => (
                    <article key={it.id} style={{ backgroundColor: c.white, border: `1px solid ${c.beige}`, borderTop: `5px solid ${[c.blue2, c.green2, c.blue1, c.orangeDark, c.blue3, c.green1][i % 6]}`, borderRadius: "14px", padding: "20px 22px" }}>
                      <h3 style={{ color: c.green1, fontFamily: DISPLAY, fontWeight: 400, fontSize: "22px", textTransform: "uppercase", margin: "0 0 4px", lineHeight: 1.1 }}>{it.title}</h3>
                      <p style={{ color: c.tanDark, fontSize: "12.5px", fontWeight: 700, margin: "0 0 12px", fontFamily: BODY }}>{it.summary}</p>
                      <ol style={{ margin: 0, paddingLeft: "20px", color: c.ink, fontSize: "14.5px", lineHeight: 1.6, fontFamily: BODY }}>
                        {it.stops.map((s, k) => { const l = byId[s.id]; return (
                          <li key={s.id + k} style={{ marginBottom: "8px" }}>
                            <strong>{s.when ? `${s.when}: ` : ""}</strong>{l ? <a href={`#${l.id}`} style={{ color: c.green1, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}>{l.name}</a> : s.name}{s.note ? ` — ${s.note}` : ""}
                            {s.walk && <span style={{ display: "block", color: c.tanDark, fontSize: "12.5px" }}>{s.walk}</span>}
                          </li>
                        ); })}
                      </ol>
                      {it.cost && <p style={{ margin: "12px 0 0", fontSize: "13.5px", color: "#5b5b5b", fontFamily: BODY, lineHeight: 1.5 }}><strong style={{ color: c.green1 }}>About {it.cost} per person</strong>{it.costNote ? `, ${it.costNote}` : ""}.</p>}
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section style={{ marginBottom: "60px" }}>
              <h2 style={{ color: c.green1, fontSize: "clamp(26px, 4vw, 34px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "18px", letterSpacing: "0.5px" }}>More Milwaukee Guides</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                {[["/best-coffee-milwaukee", "Best Coffee", c.green1, c.cream], ["/milwaukee-coffee-shops", "Coffee Shops to Work From", c.green2, "#fff"], ["/milwaukee-date-ideas", "Date Ideas", c.orangeDark, "#fff"], ["/ice-skating-milwaukee", "Ice Skating", c.blue2, "#fff"], ["/winter-guide-milwaukee", "Winter in Milwaukee", c.green1, c.cream], ["/milwaukee-breweries", "Milwaukee Breweries", c.green2, "#fff"], ["/free-things-milwaukee", "Free Things to Do", c.orangeDark, "#fff"], ["/milwaukee-comedy-clubs", "Comedy Clubs", c.blue2, "#fff"]].map(([href, text, bg, fg]) => (
                  <Link key={href} href={href} style={{ display: "block", backgroundColor: bg, color: fg, padding: "18px", borderRadius: "12px", textDecoration: "none", fontWeight: "600", textAlign: "center", fontFamily: BODY }}>{text} →</Link>
                ))}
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
              Run a zero-proof menu we missed, or spot something that changed? Email <a href="mailto:contact@discover-milwaukee.com" style={{ color: c.green1, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}>contact@discover-milwaukee.com</a> and we will check it and update the guide. Follow <a href="https://instagram.com/discovermilwaukee" target="_blank" rel="noopener noreferrer" style={{ color: c.green1, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }} aria-label="Discover Milwaukee on Instagram (opens in a new tab)">@discovermilwaukee on Instagram</a> for new January specials as they land.
            </p>

            <section style={{ background: `linear-gradient(135deg, ${c.green1} 0%, #44673D 100%)`, padding: "40px 32px", borderRadius: "18px", textAlign: "center" }}>
              <h2 style={{ color: c.yellow, fontSize: "clamp(24px, 3.5vw, 32px)", fontFamily: DISPLAY, fontWeight: 400, textTransform: "uppercase", marginBottom: "12px", letterSpacing: "0.5px" }}>More Things to Do, Every Week</h2>
              <p style={{ color: c.cream, fontSize: "16px", marginBottom: "22px", fontFamily: BODY, maxWidth: "560px", marginLeft: "auto", marginRight: "auto" }}>Looking for more things to do in Milwaukee? Get our favorite events, new openings and weekend plans delivered straight to your inbox.</p>
              <Link href="/newsletter" onClick={() => trackEvent("dryjan_newsletter_cta", { placement: "footer" })} style={{ display: "inline-block", backgroundColor: c.yellow, color: c.ink, padding: "15px 36px", borderRadius: "999px", fontWeight: "700", textDecoration: "none", fontFamily: BODY, fontSize: "16px" }}>Subscribe Free →</Link>
            </section>
          </div>
        </main>
        <RelatedGuides />
        <Footer />
      </div>
    </>
  );
}
