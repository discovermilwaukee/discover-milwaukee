#!/usr/bin/env node
// Geocode verified street addresses for a guide's data file with OpenStreetMap Nominatim
// (free, 1 request/second, no key). Only building-precision matches are kept; anything
// coarser is written as null so the map never shows an approximate pin.
//
//   node scripts/geocode-listings.mjs research/dry-january-2027/geocode-input.json research/dry-january-2027/geocode-output.json
//
// Input: [{id, address, city, zip}]  Output: {id: {lat, lng, display_name, osm_type, precision}}
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const [inPath, outPath] = process.argv.slice(2);
if (!inPath || !outPath) { console.error("usage: geocode-listings.mjs <input.json> <output.json>"); process.exit(2); }
const rows = JSON.parse(readFileSync(inPath, "utf8"));
const out = existsSync(outPath) ? JSON.parse(readFileSync(outPath, "utf8")) : {};
const UA = "DiscoverMilwaukee-guide-geocoder/1.0 (contact@discover-milwaukee.com)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function houseNumber(addr) { const m = String(addr || "").match(/^([NWS]?\d+[A-Za-z]?(?:\s?[NWS]\d+)?)/); return m ? m[1].replace(/\s/g, "").toUpperCase() : null; }

for (const r of rows) {
  if (!r.address || !r.city) { out[r.id] = null; continue; }
  if (out[r.id] && out[r.id].lat) continue;
  const q = new URLSearchParams({ street: r.address.replace(/\./g, ""), city: r.city, state: "Wisconsin", country: "USA", format: "jsonv2", addressdetails: "1", limit: "1" });
  if (r.zip) q.set("postalcode", r.zip);
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?${q}`, { headers: { "user-agent": UA, accept: "application/json" } });
    const data = await res.json();
    const hit = data[0];
    if (!hit) { out[r.id] = null; console.log("✗ no match", r.id); }
    else {
      const wantNo = houseNumber(r.address);
      const gotNo = (hit.address && hit.address.house_number || "").replace(/\s/g, "").toUpperCase();
      // A hit whose house number matches the query is building-level whatever OSM calls it (place/house/building).
      const precise = ["building", "house", "amenity", "shop", "tourism", "leisure", "office", "craft", "place"].includes(hit.category) || (hit.addresstype && ["building", "house", "amenity", "shop", "tourism", "leisure", "place"].includes(hit.addresstype));
      const numberOk = wantNo && gotNo ? (wantNo === gotNo || gotNo.startsWith(wantNo) || wantNo.startsWith(gotNo)) : false;
      if (precise && numberOk) { out[r.id] = { lat: +hit.lat, lng: +hit.lon, display_name: hit.display_name, osm_type: hit.osm_type, precision: hit.category + "/" + hit.addresstype }; console.log("✓", r.id); }
      else { out[r.id] = null; console.log("✗ coarse", r.id, hit.category, hit.addresstype, gotNo, "wanted", wantNo); }
    }
  } catch (e) { out[r.id] = null; console.log("✗ error", r.id, e.message); }
  writeFileSync(outPath, JSON.stringify(out, null, 1));
  await sleep(1100);
}
const ok = Object.values(out).filter(Boolean).length;
console.log(`${ok}/${rows.length} geocoded at building precision`);
