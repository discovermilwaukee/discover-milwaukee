#!/usr/bin/env python3
"""Merge the Dry January discovery agents' JSON files into one candidate inventory.

Outputs (in research/dry-january-2027/):
  candidates.json           merged records (first-seen values kept; duplicates attached under _duplicates)
  verification-packet.json  id / name / address / city / category / fields to verify ONLY (no proposed values)
  candidates-summary.md     human-readable inventory by source file
Dedupe: same normalized name + city, or same official/menu/booking URL (events additionally keyed by date).
"""
import json, re, glob, pathlib, datetime, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
DISC = ROOT / "discovery"

def norm(s): return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()
def slug(s): return re.sub(r"(^-|-$)", "", re.sub(r"[^a-z0-9]+", "-", (s or "").lower()))
def host(u):
    m = re.match(r"https?://(?:www\.)?([^/]+)(/[^?#]*)?", u or "")
    return (m.group(1).lower() + (m.group(2) or "").rstrip("/").lower()) if m else None

records = []
for f in sorted(DISC.glob("*.json")):
    if f.name in ("watchlist.json",): continue
    try: data = json.loads(f.read_text())
    except Exception as e: print(f"!! could not parse {f.name}: {e}", file=sys.stderr); continue
    if isinstance(data, dict):  # some agents wrap the list
        for k in ("records", "items", "listings", "results"):
            if isinstance(data.get(k), list): data = data[k]; break
    if not isinstance(data, list): print(f"!! {f.name} is not a list; skipped", file=sys.stderr); continue
    for r in data:
        if not isinstance(r, dict) or not r.get("name"): continue
        r = dict(r); r["_source_file"] = f.name
        ev = r.get("event_date") or (r.get("dates") or [None])[0]
        dated = bool(re.match(r"^\d{4}-\d{2}-\d{2}$", str(ev or "")))
        r["_kind"] = "event" if (r.get("event_or_promo") == "event" or dated) and not r.get("na_drinks") else "place"
        records.append(r)

merged, order, url_index = {}, [], {}
def key_for(r):
    d = (r.get("event_date") or (r.get("dates") or [None])[0] or "") if r["_kind"] == "event" else ""
    return (norm(r.get("name")), norm(r.get("city") or r.get("venue") or ""), str(d)[:10])
URLS = ("official_url", "menu_url", "booking_url", "ticket_url", "reservation_url")
for r in records:
    k = key_for(r); dup = merged.get(k)
    if not dup and not r.get("event_or_promo"):  # promotions never absorb the venue record that shares their URL
        for u in URLS:
            h = host(r.get(u))
            if h and (h, k[2]) in url_index:
                cand = merged[url_index[(h, k[2])]]
                a, b = norm(cand.get("address")).split(" ")[:1], norm(r.get("address")).split(" ")[:1]
                if not a or not b or a == b or not a[0].isdigit() or not b[0].isdigit():  # same URL AND same street number (or no address) = same place; chains share a domain
                    dup = cand; k = key_for(dup); break
    if not dup:  # same name, different city spelling (e.g., "Milwaukee" vs "Wauwatosa" on a chain) is NOT merged; same name + same street number is
        for kk, rr in merged.items():
            if kk[0] == k[0] and kk[2] == k[2] and norm(rr.get("address"))[:6] and norm(rr.get("address"))[:6] == norm(r.get("address"))[:6]:
                dup = rr; k = kk; break
    if dup:
        dup.setdefault("_also_found_in", []).append(r["_source_file"]); dup.setdefault("_duplicates", []).append(r); continue
    merged[k] = r; order.append(k)
    if r.get("event_or_promo"): continue
    for u in URLS:
        h = host(r.get(u))
        if h: url_index[(h, k[2])] = k

out, seen = [], set()
for i, k in enumerate(order):
    r = merged[k]
    base = slug(r.get("name", ""))[:60] or f"item-{i}"
    if r["_kind"] == "event" and k[2]: base = f"{base}-{k[2]}"
    cid, n = base, 2
    while cid in seen: cid = f"{base}-{n}"; n += 1
    seen.add(cid); r["id"] = cid; out.append(r)
(ROOT / "candidates.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))

PLACE_FIELDS = ["currently operating (not closed / not seasonal-closed in January 2027)", "full street address + city", "current hours, and whether open after 8 p.m. any day", "the non-alcoholic offering as stated on the business's OWN current menu/page: drink or product names, prices, menu labels (zero proof / N/A / spirit-free / 0.0%)", "alcohol statement per drink EXACTLY as published (0.0% / non-alcoholic <0.5% / not stated); ingredients that may carry alcohol (bitters, tinctures, kombucha, dealcoholized wine)", "whether alcohol is also served on premises (entirely alcohol-free vs. not)", "any January 2027 special or promotion with its start/end dates", "price / pricing basis for experiences (per person, per lane, per hour)", "age restriction", "booking requirement and the direct booking/menu URL", "official website URL (current)"]
EVENT_FIELDS = ["date (confirm January 2027, not a past year)", "start/end time", "venue + full street address", "price and what is included", "age restriction", "registration/ticket requirement and URL", "whether alcohol is served at the event", "availability (open / limited / sold out / cancelled)", "organizer's official URL"]
packet = [{"id": r["id"], "name": r.get("name"), "venue": r.get("venue") or r.get("business") or r.get("business_or_organizer"), "address": r.get("address"), "city": r.get("city"), "category": r.get("category"), "kind": r["_kind"], "intended_date": (r.get("event_date") or (r.get("dates") or [None])[0]) if r["_kind"] == "event" else None, "fields_to_verify": EVENT_FIELDS if r["_kind"] == "event" else PLACE_FIELDS} for r in out]
(ROOT / "verification-packet.json").write_text(json.dumps(packet, indent=1, ensure_ascii=False))

lines = [f"# Candidate inventory, merged {datetime.datetime.now().astimezone().isoformat(timespec='minutes')}", "", f"{len(records)} raw records from {len(list(DISC.glob('*.json')))} files; {len(out)} after dedupe.", ""]
by_file = {}
for r in out: by_file.setdefault(r["_source_file"], []).append(r)
for f, rs in sorted(by_file.items()):
    lines.append(f"## {f} ({len(rs)})")
    for r in rs: lines.append(f"- `{r['id']}` {r.get('name')} | {r.get('city')} | {r.get('category')} | conf={r.get('confidence')}")
    lines.append("")
(ROOT / "candidates-summary.md").write_text("\n".join(lines))
print(f"{len(records)} raw -> {len(out)} candidates; packet written")
