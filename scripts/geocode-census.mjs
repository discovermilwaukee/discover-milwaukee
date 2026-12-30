#!/usr/bin/env node
// Fallback geocoder: U.S. Census Bureau geocoder (free, no key, address-range interpolation).
// Fills only ids still missing from the output file. Same I/O shape as geocode-listings.mjs.
//   node scripts/geocode-census.mjs <input.json> <output.json>
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const [inPath, outPath] = process.argv.slice(2);
const rows = JSON.parse(readFileSync(inPath, "utf8"));
const out = existsSync(outPath) ? JSON.parse(readFileSync(outPath, "utf8")) : {};
let n = 0;
for (const r of rows) {
  if (!r.address || !r.city || (out[r.id] && out[r.id].lat)) continue;
  const street = r.address.replace(/\./g, "").replace(/\s*(Suite|Ste|Unit|#)\s*\S+$/i, "");
  const q = new URLSearchParams({ street, city: r.city, state: "WI", benchmark: "Public_AR_Current", format: "json" });
  if (r.zip) q.set("zip", r.zip);
  try {
    const res = await fetch(`https://geocoding.geo.census.gov/geocoder/locations/address?${q}`);
    const d = await res.json();
    const m = d.result && d.result.addressMatches && d.result.addressMatches[0];
    if (m && m.coordinates) {
      const wantNo = (street.match(/^[NWS]?\d+/) || [""])[0].toUpperCase();
      const gotNo = (m.matchedAddress.match(/^[NWS]?\d+/) || [""])[0].toUpperCase();
      if (wantNo && gotNo && wantNo !== gotNo) { console.log("✗ number mismatch", r.id, m.matchedAddress); continue; }
      out[r.id] = { lat: m.coordinates.y, lng: m.coordinates.x, display_name: m.matchedAddress, osm_type: "census", precision: "census-interpolated" };
      console.log("✓ census", r.id, m.matchedAddress); n++;
    } else console.log("✗ no match", r.id, street, r.city);
  } catch (e) { console.log("✗ error", r.id, e.message); }
  await new Promise((s) => setTimeout(s, 300));
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(n, "filled by Census");
