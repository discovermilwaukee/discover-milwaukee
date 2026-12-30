#!/usr/bin/env node
// Walking times between itinerary stops via the public OSRM demo router (foot profile, free, no key).
//   node scripts/walk-times.mjs research/dry-january-2027/walk-input.json research/dry-january-2027/walk-output.json
// Input: [{from: {id, lat, lng}, to: {id, lat, lng}}]  Output: [{from, to, minutes, meters}]
import { readFileSync, writeFileSync } from "node:fs";
const [inPath, outPath] = process.argv.slice(2);
const pairs = JSON.parse(readFileSync(inPath, "utf8"));
const out = [];
for (const p of pairs) {
  const url = `https://router.project-osrm.org/route/v1/foot/${p.from.lng},${p.from.lat};${p.to.lng},${p.to.lat}?overview=false`;
  try {
    const res = await fetch(url, { headers: { "user-agent": "DiscoverMilwaukee-guide/1.0" } });
    const d = await res.json();
    const r = d.routes && d.routes[0];
    out.push({ from: p.from.id, to: p.to.id, minutes: r ? Math.round(r.duration / 60) : null, meters: r ? Math.round(r.distance) : null });
    console.log(p.from.id, "->", p.to.id, r ? `${Math.round(r.duration / 60)} min, ${Math.round(r.distance)} m` : "no route");
  } catch (e) { out.push({ from: p.from.id, to: p.to.id, minutes: null, meters: null, error: e.message }); }
  await new Promise((r) => setTimeout(r, 700));
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
