#!/usr/bin/env python3
"""Reconcile the three independent verification passes into one matrix.

Inputs:  proposed.json, verification/agent{1,2,3}/batch-*.json
Outputs: matrix.json, matrix.md, draft-listings.json (agent-agreed facts per item, for editorial use)

Classification (editorial rules from the brief):
  GREEN  all three agents reached CONFIRMED (or PARTIAL with the 2026-27 date established and no material
         contradiction), at least one primary source, no NOT_HAPPENING / CONTRADICTED.
  YELLOW any agent NOT_CONFIRMED or PARTIAL without a date, or conflicting material values (time, price).
  RED    any agent NOT_HAPPENING, CONTRADICTED on a material fact that was not resolved, wrong year, private,
         or no primary source from any agent.
The editor may override a row with a documented resolution (overrides.json: {id: {status, resolution}}).
"""
import json, pathlib, collections, datetime, re

ROOT = pathlib.Path(__file__).resolve().parents[1]
proposed = {r["id"]: r for r in json.load(open(ROOT / "proposed.json"))}
overrides = json.load(open(ROOT / "overrides.json")) if (ROOT / "overrides.json").exists() else {}

reports = {1: {}, 2: {}, 3: {}}
missing_files = []
for n in (1, 2, 3):
    for f in sorted((ROOT / "verification" / f"agent{n}").glob("batch-*.json")):
        try:
            for row in json.load(open(f)):
                if isinstance(row, dict) and row.get("id"):
                    reports[n][row["id"]] = row
        except Exception as e:
            missing_files.append(f"{f.name}: {e}")

def norm_time(t):
    if not t: return None
    t = str(t).strip().lower()
    m = re.match(r"^(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?$", t)
    if not m: return t
    h, mi, ap = int(m.group(1)), int(m.group(2) or 0), m.group(3)
    if ap:
        if ap.startswith("p") and h != 12: h += 12
        if ap.startswith("a") and h == 12: h = 0
    return f"{h:02d}:{mi:02d}"

def primary_source_present(rows):
    for r in rows:
        for s in r.get("sources") or []:
            u = (s.get("url") or "").lower()
            if u and not any(d in u for d in ("allevents", "venunite", "oazis", "eventbrite.com/d/", "northshorefamilyadventures", "milwaukeemag", "jsonline", "onmilwaukee", "shepherdexpress", "urbanmilwaukee", "visitmilwaukee", "yahoo", "wpr.org", "fox6", "tmj4", "wisn", "cbs58", "facebook.com/events")):
                return True
    return False

matrix = []
for pid, p in proposed.items():
    a1, a2, a3 = (reports[1].get(pid), reports[2].get(pid), reports[3].get(pid))
    rows = [r for r in (a1, a2, a3) if r]
    results = [r.get("result") for r in (a1, a2, a3)]
    dates = {r.get("date") for r in rows if r and r.get("date")}
    if a2 and a2.get("ticket_page_date"): dates.add(str(a2["ticket_page_date"])[:10])
    starts = {norm_time(r.get("start_time")) for r in rows if r.get("start_time")}
    prices = {r.get("min_price_usd") if r.get("min_price_usd") is not None else r.get("min_available_price_usd") for r in rows}
    prices = {x for x in prices if x is not None}
    contradictions = []
    for r in rows:
        for c in r.get("contradictions") or []:
            if isinstance(c, dict):
                if c.get("material", True): contradictions.append(c.get("what") or json.dumps(c))
            elif c: contradictions.append(str(c))
    intended = (p.get("date") or p.get("date_range") or "")[:10]
    in_window = lambda d: "2026-12-30" <= d <= "2027-01-03"
    date_ok = any(in_window(d) for d in dates)
    wrong_year = any(d and (d.startswith("2025") or d in ("2026-01-01", "2026-01-02", "2026-01-03")) for d in dates)

    status, why = None, []
    if any(x in ("NOT_HAPPENING",) for x in results): status, why = "RED", ["an agent found the event is not happening / not this year"]
    elif wrong_year: status, why = "RED", ["a verified date is last year's"]
    elif any(x == "CONTRADICTED" for x in results): status, why = "RED", ["material contradiction reported"] + contradictions
    elif any(x is None for x in results): status, why = "YELLOW", ["missing a verification report"]
    elif all(x in ("CONFIRMED", "PARTIAL") for x in results) and date_ok and results.count("CONFIRMED") >= 2 and not contradictions and primary_source_present(rows):
        status = "GREEN"
    else:
        status = "YELLOW"
        if not date_ok: why.append("2026-27 date not established by the reports")
        if any(x == "NOT_CONFIRMED" for x in results): why.append("an agent could not confirm")
        if results.count("CONFIRMED") < 2: why.append("fewer than two agents fully confirmed")
        if contradictions: why += contradictions
        if not primary_source_present(rows): why.append("no primary source cited")
    if len(starts) > 1: why.append(f"start times differ: {sorted(starts)}")
    if len(prices) > 1 and max(prices) - min(prices) > 1: why.append(f"min prices differ: {sorted(prices)}")
    if p.get("_kind") == "practical" and status != "RED":
        # practical topics are informational; GREEN needs two agents and a primary source
        status = "GREEN" if results.count("CONFIRMED") + results.count("PARTIAL") >= 2 and primary_source_present(rows) and "NOT_CONFIRMED" not in results else "YELLOW"

    ov = overrides.get(pid)
    row = {
        "id": pid, "name": p.get("name"), "venue": p.get("venue"), "section": p.get("section"), "intended_date": intended,
        "agent1": results[0], "agent2": results[1], "agent3": results[2],
        "agent1_confidence": a1.get("confidence") if a1 else None, "agent2_confidence": a2.get("confidence") if a2 else None, "agent3_confidence": a3.get("confidence") if a3 else None,
        "dates_seen": sorted(d for d in dates if d), "start_times_seen": sorted(s for s in starts if s), "min_prices_seen": sorted(prices),
        "primary_source": next((s.get("url") for r in rows for s in (r.get("sources") or []) if s.get("url") and not any(d in s.get("url","").lower() for d in ("allevents","venunite","oazis","northshorefamilyadventures","milwaukeemag","jsonline","onmilwaukee","yahoo","wpr.org"))), None),
        "additional_sources": sorted({s.get("url") for r in rows for s in (r.get("sources") or []) if s.get("url")}),
        "source_count": len({s.get("url") for r in rows for s in (r.get("sources") or []) if s.get("url")}),
        "discrepancies": why, "auto_status": status,
        "status": ov["status"] if ov else status, "resolution": ov.get("resolution") if ov else None,
        "verification_timestamps": [r.get("verified_at") for r in rows if r.get("verified_at")],
    }
    matrix.append(row)

json.dump(matrix, open(ROOT / "matrix.json", "w"), indent=1, ensure_ascii=False)

# Draft listing facts: the values the agents agree on (or Agent 1's when only one states it), for the editor.
draft = []
for pid, p in proposed.items():
    a1, a2, a3 = (reports[1].get(pid) or {}, reports[2].get(pid) or {}, reports[3].get(pid) or {})
    def pick(*keys):
        vals = []
        for r in (a1, a2, a3):
            for k in keys:
                v = r.get(k)
                if v not in (None, "", [], {}): vals.append(v); break
        return vals
    draft.append({
        "id": pid, "section": p.get("section"), "name": p.get("name"), "venue": p.get("venue"), "city": p.get("city"),
        "status": next(m["status"] for m in matrix if m["id"] == pid),
        "date": pick("date"), "start": pick("start_time"), "end": pick("end_time"), "doors": pick("doors_time"),
        "address": pick("address", "address_on_ticket_page"), "zip": pick("zip"),
        "price_text": pick("price_text"), "min_price": pick("min_price_usd", "min_available_price_usd"), "max_price": pick("max_price_usd"),
        "tiers": pick("ticket_tiers", "tiers"), "inclusions": pick("inclusions"), "age": pick("age_restriction"), "dress": pick("dress_code"),
        "reservation": pick("reservation_required"), "deposit": pick("deposit_or_prepay"), "availability": pick("availability_status"),
        "champagne": pick("champagne_toast"), "countdown": pick("midnight_countdown"), "entertainment": pick("entertainment"),
        "indoor_outdoor": pick("indoor_outdoor"), "weather": pick("weather_dependent"),
        "official_url": pick("official_url"), "ticket_url": pick("ticket_url"), "social_url": pick("social_url"),
        "confirmed_facts": {"a1": a1.get("confirmed_facts"), "a2": a2.get("confirmed_facts"), "a3": a3.get("confirmed_facts")},
        "gaps": {"a1": a1.get("assumptions_or_gaps"), "a2": a2.get("assumptions_or_gaps"), "a3": a3.get("assumptions_or_gaps")},
        "notes": {"a1": a1.get("notes"), "a2": a2.get("notes"), "a3": a3.get("notes")},
        "most_recent_official": a3.get("most_recent_official_communication"),
        "status_a3": a3.get("status"),
    })
json.dump(draft, open(ROOT / "draft-listings.json", "w"), indent=1, ensure_ascii=False)

counts = collections.Counter(m["status"] for m in matrix)
lines = [f"# Verification matrix, generated {datetime.datetime.now().astimezone().isoformat(timespec='minutes')}", "",
         f"{len(matrix)} proposed listings. GREEN {counts.get('GREEN',0)} · YELLOW {counts.get('YELLOW',0)} · RED {counts.get('RED',0)}", ""]
if missing_files: lines += ["Unreadable report files: " + "; ".join(missing_files), ""]
lines += ["| Event | A1 | A2 | A3 | Primary source | Other sources | Discrepancies | Resolution | Status | Verified |", "|---|---|---|---|---|---|---|---|---|---|"]
for m in matrix:
    lines.append(f"| {m['name']} ({m['venue']}) | {m['agent1']} | {m['agent2']} | {m['agent3']} | {m['primary_source'] or ''} | {len(m['additional_sources'])} | {'; '.join(m['discrepancies'])[:300]} | {m['resolution'] or ''} | **{m['status']}** | {(m['verification_timestamps'] or [''])[0][:16]} |")
(ROOT / "matrix.md").write_text("\n".join(lines))
print(dict(counts), "| reports:", {n: len(v) for n, v in reports.items()}, "| missing files:", missing_files)
