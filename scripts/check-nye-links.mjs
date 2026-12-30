#!/usr/bin/env node
// Re-check every outbound link in a guide's data file (default lib/nye2027.js; pass another path as the first argument):
// HTTP status, redirects, and whether the page now says sold out / cancelled /
// postponed. Read-only; no dependencies. Run before each update pass:
//
//   node scripts/check-nye-links.mjs                         # New Year's guide
//   node scripts/check-nye-links.mjs lib/dryjan2027.js      # Dry January guide
//   node scripts/check-nye-links.mjs lib/dryjan2027.js --json
//
// Exit code 1 when any link fails or trips a status keyword, so it can gate a deploy.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const target = process.argv.slice(2).find((a) => !a.startsWith("--")) || path.join("lib", "nye2027.js");
const src = readFileSync(path.isAbsolute(target) ? target : path.join(here, "..", target), "utf8");
const urls = Array.from(new Set((src.match(/https?:\/\/[^\s"'`<>)]+/g) || []).map((u) => u.replace(/[.,;]+$/, ""))))
  .filter((u) => !u.startsWith("https://www.discover-milwaukee.com") && !u.startsWith("https://schema.org"));

const KEYWORDS = [/sold\s*out/i, /cancell?ed/i, /postponed/i, /no longer available/i, /event has ended/i, /this event is over/i];
const UA = "Mozilla/5.0 (Macintosh) DiscoverMilwaukee-LinkCheck/1.0";

async function check(url) {
  const started = Date.now();
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch(url, { redirect: "follow", headers: { "user-agent": UA, accept: "text/html,*/*" }, signal: ctrl.signal });
    clearTimeout(t);
    const finalUrl = res.url;
    let body = "";
    const type = res.headers.get("content-type") || "";
    if (type.includes("text/html")) body = (await res.text()).slice(0, 400000);
    const hits = KEYWORDS.filter((k) => k.test(body)).map((k) => k.source);
    return { url, status: res.status, ok: res.ok, redirected: finalUrl !== url ? finalUrl : null, keywordHits: hits, ms: Date.now() - started };
  } catch (err) {
    return { url, status: 0, ok: false, error: String(err && err.message ? err.message : err), keywordHits: [], ms: Date.now() - started };
  }
}

const json = process.argv.includes("--json");
const results = [];
const queue = [...urls];
const workers = Array.from({ length: 6 }, async () => {
  while (queue.length) results.push(await check(queue.shift()));
});
await Promise.all(workers);
results.sort((a, b) => a.url.localeCompare(b.url));

let bad = 0;
if (json) {
  console.log(JSON.stringify({ checkedAt: new Date().toISOString(), total: results.length, results }, null, 1));
  bad = results.filter((r) => !r.ok || r.keywordHits.length).length;
} else {
  console.log(`Checked ${results.length} links at ${new Date().toLocaleString("en-US", { timeZone: "America/Chicago" })} Central\n`);
  for (const r of results) {
    const flag = !r.ok ? "✗" : r.keywordHits.length ? "!" : "✓";
    if (flag !== "✓") bad++;
    const extra = [r.error, r.redirected ? `→ ${r.redirected}` : null, r.keywordHits.length ? `keywords: ${r.keywordHits.join(", ")}` : null].filter(Boolean).join("  ");
    console.log(`${flag} ${String(r.status).padStart(3)}  ${r.url}${extra ? "\n       " + extra : ""}`);
  }
  console.log(`\n${results.length - bad} clean, ${bad} to look at. A keyword hit means the page text contains that phrase; open it and read before changing a listing.`);
}
process.exit(bad ? 1 : 0);
