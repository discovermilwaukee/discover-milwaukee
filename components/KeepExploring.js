import React from "react";

// Compact in-content cross-links placed under a guide's hero. Plain <a> tags
// keep them crawlable; the palette matches RelatedGuides (AA contrast).
const c = {
  green1: "#2C5235",
  beige: "#EBDFC1",
  yellowDark: "#94620A",
  white: "#FFFFFF",
};

export default function KeepExploring({ title = "Keep exploring", links = [] }) {
  if (!links.length) return null;
  return (
    <nav aria-label={title} style={{ margin: "0 0 40px" }}>
      <div
        style={{
          backgroundColor: c.white,
          border: `1px solid ${c.beige}`,
          borderRadius: "12px",
          padding: "14px 18px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "10px 18px",
        }}
      >
        <span style={{ color: c.yellowDark, fontSize: "12px", fontWeight: 900, letterSpacing: "1px", textTransform: "uppercase" }}>
          {title}
        </span>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            style={{ color: c.green1, fontWeight: 700, fontSize: "15px", textDecoration: "underline", textUnderlineOffset: "3px" }}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
