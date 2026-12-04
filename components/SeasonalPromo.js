import React from "react";
import Link from "next/link";

// Seasonal cross-promo banner in the brand palette (green1 to blue1 gradient,
// Anton headline, one Damion accent word). Drop it near the top of an
// adjacent guide to send readers to a timely page.
const DISPLAY = "'Anton', system-ui, -apple-system, sans-serif";
const BODY = "'Jost', system-ui, -apple-system, sans-serif";
const SCRIPT = "'Damion', 'Brush Script MT', cursive";

export default function SeasonalPromo({
  href = "/christmas-pop-up-bars-milwaukee",
  kicker = "Holiday season 2026",
  lead = "Milwaukee's Christmas",
  accent = "pop-up",
  tail = "bars",
  text = "20 holiday pop-up bars with dates, hours, cover charges and kid-friendly windows, each checked against the bar's own site.",
  cta = "See the pop-up bar guide",
}) {
  return (
    <aside aria-label={`${lead} ${accent} ${tail}`} style={{ background: "linear-gradient(135deg, #2C5235 0%, #1F4A72 100%)", borderRadius: "16px", marginBottom: "32px", overflow: "hidden", position: "relative" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 10% 30%, rgba(240,166,35,0.18) 0 2px, transparent 3px), radial-gradient(circle at 85% 20%, rgba(247,241,231,0.16) 0 2px, transparent 3px), radial-gradient(circle at 65% 80%, rgba(88,173,195,0.18) 0 2px, transparent 3px)", backgroundSize: "220px 220px, 300px 300px, 260px 260px" }} />
      <div className="r-padding" style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 28px", "--r-padding-m": "22px 20px", "--r-padding-t": "24px 28px", "--r-padding-d": "24px 32px" }}>
        <div style={{ flex: "1 1 320px", minWidth: 0 }}>
          <p style={{ color: "#F1AF38", fontSize: "12px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 8px", fontFamily: BODY }}>{kicker}</p>
          <p style={{ color: "#F7F1E7", fontFamily: DISPLAY, fontSize: "clamp(26px, 4vw, 36px)", lineHeight: 1, textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 10px" }}>
            {lead} <span style={{ fontFamily: SCRIPT, color: "#F0A623", textTransform: "none", letterSpacing: 0, fontSize: "1.2em", display: "inline-block", transform: "rotate(-2deg)", padding: "0 4px" }}>{accent}</span> {tail}
          </p>
          <p style={{ color: "#EBDFC1", fontSize: "15px", lineHeight: 1.6, margin: 0, fontFamily: BODY }}>{text}</p>
        </div>
        <Link href={href} style={{ flex: "0 0 auto", backgroundColor: "#F0A623", color: "#20291F", fontFamily: BODY, fontWeight: 700, fontSize: "15px", padding: "13px 22px", borderRadius: "999px", textDecoration: "none", whiteSpace: "nowrap" }}>
          {cta} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </aside>
  );
}
