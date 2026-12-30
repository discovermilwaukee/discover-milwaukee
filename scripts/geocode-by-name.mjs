#!/usr/bin/env node
// Name-based Nominatim lookup for venues whose street address will not geocode (arenas, parks, halls).
//   node scripts/geocode-by-name.mjs '[{"id":"x","q":"Turner Hall, Milwaukee, Wisconsin"}]' research/.../geocode-output.json
import { readFileSync, writeFileSync } from "node:fs";
const [spec, outPath] = process.argv.slice(2);
const rows = JSON.parse(spec); const out = JSON.parse(readFileSync(outPath, "utf8"));
for (const r of rows) {
  const q = new URLSearchParams({ q: r.q, format: "jsonv2", addressdetails: "1", limit: "3", countrycodes: "us" });
  const res = await fetch(`https://nominatim.openstreetmap.org/search?${q}`, { headers: { "user-agent": "DiscoverMilwaukee-guide-geocoder/1.0 (contact@discover-milwaukee.com)" } });
  const hits = await res.json();
  const hit = hits.find((h) => ["building", "amenity", "leisure", "tourism", "office", "place"].includes(h.category) || h.osm_type === "way");
  if (hit) { out[r.id] = { lat: +hit.lat, lng: +hit.lon, display_name: hit.display_name, osm_type: hit.osm_type, precision: "name/" + hit.category + "/" + hit.type }; console.log("✓", r.id, hit.display_name.slice(0, 90)); }
  else console.log("✗", r.id, JSON.stringify(hits.map((h) => [h.category, h.type, h.display_name.slice(0, 60)])));
  await new Promise((s) => setTimeout(s, 1100));
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
