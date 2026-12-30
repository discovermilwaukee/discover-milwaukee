#!/usr/bin/env python3
"""Merge the discovery agents' JSON files into one candidate inventory.

Outputs (in research/nye-2027/):
  candidates.json                 full merged records (primary research values kept per source file)
  verification-packet.json        name / venue / city / intended date / fields to verify ONLY
                                  (no proposed values), handed to each verification agent
  candidates-summary.md           human-readable inventory
"""
import json, re, glob, pathlib, datetime, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
DISC = ROOT / "discovery"

def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()

def slug(s):
    return re.sub(r"(^-|-$)", "", re.sub(r"[^a-z0-9]+", "-", (s or "").lower()))

records = []
for f in sorted(DISC.glob("*.json")):
    try:
        data = json.loads(f.read_text())
    except Exception as e:
        print(f"!! could not parse {f.name}: {e}", file=sys.stderr); continue
    if not isinstance(data, list):
        print(f"!! {f.name} is not a list; skipped", file=sys.stderr); continue
    for r in data:
        if not isinstance(r, dict): continue
        r = dict(r)
        r["_source_file"] = f.name
        # practical-transport has topics, not events
        if "topic" in r and "name" not in r:
            r["name"] = r["topic"]; r["_kind"] = "practical"
        else:
            r["_kind"] = "event"
        records.append(r)

# dedupe: same normalized name+venue+date, or same official/ticket URL on same date
merged = {}
order = []
def key_for(r):
    d = r.get("date") or r.get("date_range") or ""
    return (norm(r.get("name")), norm(r.get("venue")), str(d)[:10])

url_index = {}
for r in records:
    k = key_for(r)
    dup = merged.get(k)
    if not dup:
        for u in (r.get("official_url"), r.get("ticket_url"), r.get("reservation_url")):
            if u and (u, k[2]) in url_index:
                dup = merged[url_index[(u, k[2])]]; k = key_for(dup); break
    if dup:
        dup.setdefault("_also_found_in", []).append(r["_source_file"])
        dup.setdefault("_duplicates", []).append(r)
        continue
    merged[k] = r; order.append(k)
    for u in (r.get("official_url"), r.get("ticket_url"), r.get("reservation_url")):
        if u: url_index[(u, k[2])] = k

out = []
seen_ids = set()
for i, k in enumerate(order):
    r = merged[k]
    base = slug(f"{r.get('name','')}-{(r.get('date') or r.get('date_range') or '')[:10]}")[:80] or f"item-{i}"
    cid = base; n = 2
    while cid in seen_ids:
        cid = f"{base}-{n}"; n += 1
    seen_ids.add(cid)
    r["id"] = cid
    out.append(r)

(ROOT / "candidates.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))

FIELDS = ["date (confirm it is the 2026-27 holiday)", "day of week", "doors/start/end times", "venue + full street address", "price / ticket tiers / fees / what is included", "age restriction", "reservation or ticket requirement", "current availability (available / limited / sold out)", "official event URL", "direct ticket or reservation URL", "cancellation / change notices"]
packet = [{
    "id": r["id"],
    "name": r.get("name"),
    "venue": r.get("venue"),
    "city": r.get("city"),
    "intended_date": r.get("date") or r.get("date_range"),
    "kind": r.get("_kind"),
    "category": r.get("category"),
    "fields_to_verify": FIELDS,
} for r in out]
(ROOT / "verification-packet.json").write_text(json.dumps(packet, indent=1, ensure_ascii=False))

lines = [f"# Candidate inventory, merged {datetime.datetime.now().astimezone().isoformat(timespec='minutes')}", "", f"{len(records)} raw records from {len(list(DISC.glob('*.json')))} files; {len(out)} after dedupe.", ""]
by_file = {}
for r in out: by_file.setdefault(r["_source_file"], []).append(r)
for f, rs in sorted(by_file.items()):
    lines.append(f"## {f} ({len(rs)})")
    for r in rs:
        lines.append(f"- `{r['id']}` {r.get('name')} | {r.get('venue')} | {r.get('date') or r.get('date_range')} | {r.get('category')} | conf={r.get('confidence')}")
    lines.append("")
(ROOT / "candidates-summary.md").write_text("\n".join(lines))
print(f"{len(records)} raw -> {len(out)} candidates; packet written")
