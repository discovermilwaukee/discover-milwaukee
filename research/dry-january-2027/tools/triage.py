#!/usr/bin/env python3
"""Editorial triage of candidates.json -> proposed.json + excluded-at-triage.json + packets/batch-N.json.

Rules (documented so the decision is reproducible):
  * excluded-rules.json holds {id: reason} editor exclusions (THC/CBD, outside metro, closed, duplicate, no NA offering, 2026-only promo).
  * Records with no official_url/menu_url/booking_url AND no address are excluded (nothing for verifiers to check).
  * Records whose only evidence is a 2026 promotion (january_2027_evidence says 2026 / none and kind=event) are excluded as watchlist-only.
  * Everything else is proposed, with a section from its category (overridable in section-overrides.json).
Packets carry id / name / address / city / intended date / starting_urls (official pages only) and NO proposed values.
"""
import json, pathlib, math, re
ROOT = pathlib.Path(__file__).resolve().parents[1]
cands = json.load(open(ROOT / "candidates.json"))
excl_rules = json.load(open(ROOT / "excluded-rules.json")) if (ROOT / "excluded-rules.json").exists() else {}
sec_over = json.load(open(ROOT / "section-overrides.json")) if (ROOT / "section-overrides.json").exists() else {}
SECTION_FOR = {"mocktails": "mocktails", "restaurant": "restaurant", "brewery": "brewery", "brand": "retail", "retail": "retail", "alcohol-free-bar": "mocktails", "coffee-tea": "coffee-tea", "nightlife": "nightlife", "date-night": "date-night", "wellness": "wellness", "free-budget": "free-budget", "event": "event"}
THC = re.compile(r"\b(thc|cbd|delta[- ]?[89]|cannabis|hemp[- ]derived)\b", re.I)
proposed, excluded = [], []
for r in cands:
    rid = r["id"]; blob = json.dumps(r, ensure_ascii=False)
    urls = [u for u in (r.get("official_url"), r.get("menu_url"), r.get("booking_url"), r.get("ticket_url"), r.get("reservation_url")) if u]
    if rid in excl_rules: excluded.append({**r, "_exclude_reason": excl_rules[rid]}); continue
    if THC.search(r.get("name") or "") or (r.get("venue_type") == "brand" and THC.search(blob)): excluded.append({**r, "_exclude_reason": "THC/CBD product (policy exclusion)"}); continue
    if not urls and not r.get("address"): excluded.append({**r, "_exclude_reason": "no official URL and no address; nothing verifiable"}); continue
    if r["_kind"] == "event":
        ev = (r.get("event_date") or (r.get("dates") or [""])[0] or "")
        if ev and not ev.startswith("2027-01"): excluded.append({**r, "_exclude_reason": f"event date {ev} outside January 2027"}); continue
        if not ev: excluded.append({**r, "_exclude_reason": "event without a date; watchlist only"}); continue
    cat = r.get("category") or ""
    r["section"] = sec_over.get(rid) or SECTION_FOR.get(cat) or ("event" if r["_kind"] == "event" else "date-night")
    proposed.append(r)
json.dump(proposed, open(ROOT / "proposed.json", "w"), indent=1, ensure_ascii=False)
json.dump(excluded, open(ROOT / "excluded-at-triage.json", "w"), indent=1, ensure_ascii=False)
PLACE_FIELDS = ["currently operating in January 2027", "street address + city", "current hours and open-after-8pm", "the non-alcoholic offering on the business's OWN current page: names, prices, menu labels", "alcohol statement per drink exactly as published", "whether alcohol is also served on premises", "January 2027 special with start/end dates", "price and pricing basis", "age restriction", "booking requirement and direct URL", "official URL"]
EVENT_FIELDS = ["date is in January 2027", "start/end time", "venue + street address", "price and inclusions", "age restriction", "registration/ticket URL", "whether alcohol is served at the event", "availability", "organizer's official URL"]
(ROOT / "packets").mkdir(exist_ok=True)
for f in (ROOT / "packets").glob("batch-*.json"): f.unlink()
SIZE = 45
n = math.ceil(len(proposed) / SIZE)
for b in range(n):
    chunk = proposed[b * SIZE:(b + 1) * SIZE]
    json.dump([{"id": r["id"], "name": r.get("name"), "venue": r.get("venue") or r.get("business") or r.get("business_or_organizer"), "address": r.get("address"), "city": r.get("city"), "section": r["section"], "kind": r["_kind"], "intended_date": (r.get("event_date") or (r.get("dates") or [None])[0]) if r["_kind"] == "event" else None, "starting_urls": [u for u in (r.get("official_url"), r.get("menu_url"), r.get("booking_url"), r.get("ticket_url")) if u][:3], "fields_to_verify": EVENT_FIELDS if r["_kind"] == "event" else PLACE_FIELDS} for r in chunk], open(ROOT / "packets" / f"batch-{b+1}.json", "w"), indent=1, ensure_ascii=False)
import collections
print(f"{len(cands)} candidates -> {len(proposed)} proposed / {len(excluded)} excluded; {n} packets of <= {SIZE}")
print("by section:", dict(collections.Counter(r['section'] for r in proposed)))
print("exclusion reasons:", dict(collections.Counter(e['_exclude_reason'][:40] for e in excluded)))
