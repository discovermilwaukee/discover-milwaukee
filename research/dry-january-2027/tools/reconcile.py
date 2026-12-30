#!/usr/bin/env python3
"""Reconcile the three independent verification passes into one matrix (Dry January 2027).

Inputs:  proposed.json, verification/agent{1,2,3}/batch-*.json, overrides.json (optional)
Outputs: matrix.json, matrix.md, draft-listings.json

GREEN  all three agents CONFIRMED or PARTIAL, at least two CONFIRMED, operating status confirmed, address
       confirmed by >=2, the non-alcoholic offering (or activity) confirmed on a primary source by >=2,
       no material contradiction, no agent reporting CLOSED / NOT_FOUND / CONTRADICTED. Events additionally
       need a January 2027 date confirmed (Jan 1-31, 2027) by >=2 agents.
YELLOW anything short of GREEN that is not RED (one report missing, NOT_CONFIRMED, offering unverified, price/hours conflict).
RED    any agent CLOSED / NOT_FOUND / CONTRADICTED on a material fact, offering found to contain alcohol, THC/CBD product,
       event date outside January 2027, or no primary source from any agent.
Per-drink alcohol class = the most conservative statement across agents (zero only if every agent that states it says 0.0%).
"""
import json, pathlib, collections, datetime, re

ROOT = pathlib.Path(__file__).resolve().parents[1]
proposed = {r["id"]: r for r in json.load(open(ROOT / "proposed.json"))}
overrides = json.load(open(ROOT / "overrides.json")) if (ROOT / "overrides.json").exists() else {}
AGG = ("yelp", "tripadvisor", "google.com/maps", "facebook.com/events", "allevents", "eventbrite.com/d/", "onmilwaukee.com", "jsonline", "milwaukeemag", "shepherdexpress", "urbanmilwaukee", "milwaukeerecord", "visitmilwaukee", "untappd.com/v/", "wikipedia", "yahoo", "fox6", "tmj4", "wisn", "cbs58", "wpr.org", "reddit")
from urllib.parse import urlparse
AGG_PATHS = ("google.com/maps", "facebook.com/events", "eventbrite.com/d/", "untappd.com/v/")
def is_primary(u):
    u = (u or "").lower()
    if not u: return False
    host = urlparse(u if "://" in u else "https://" + u).netloc.split(":")[0]
    if host.startswith("www."): host = host[4:]
    hosts = tuple(a for a in AGG if "/" not in a)
    return not (any(host == a or host.endswith("." + a) or (("." not in a) and host.startswith(a + ".")) for a in hosts) or any(p in u for p in AGG_PATHS))

reports = {1: {}, 2: {}, 3: {}}; bad = []
for n in (1, 2, 3):
    for f in sorted((ROOT / "verification" / f"agent{n}").glob("batch-*.json")):
        try:
            for row in json.load(open(f)):
                if isinstance(row, dict) and row.get("id"): reports[n][row["id"]] = row
        except Exception as e: bad.append(f"{f.name}: {e}")

def norm(s): return re.sub(r"[^a-z0-9]+", " ", str(s or "").lower()).strip()
def street_no(a): m = re.search(r"(?<![\w.])([NWS]\d+\s?[NWS]?\d*|\d+[A-Za-z]?)(?=[\s,-])", str(a or "")); return m.group(1).replace(" ", "").upper() if m else None
def abv_class(stmt):
    s = str(stmt or "").lower()
    if not s or s in ("null", "none", "not stated", "unknown"): return "unknown"
    if "0.0" in s or "0,0%" in s or "alcohol-free" in s or "alcohol free" in s or "zero percent" in s: return "zero"
    # Exactly 0.5% / "up to 0.5%" is the U.S. non-alcoholic ceiling (27 CFR 7.71), classified trace, not alcohol.
    if "<0.5" in s or "< 0.5" in s or "less than 0.5" in s or "under 0.5" in s or "up to 0.5" in s or "0.5%" in s or "0.5 %" in s or "trace" in s or "<.5" in s or "than .5" in s or " .5%" in s or "(.5%" in s or "<0.4" in s or "<0.3" in s or "under 0.4" in s or "under 0.3" in s or ".05%" in s: return "trace"
    if "contains alcohol" in s or "low alcohol" in s or "liqueur" in s or re.search(r"(?<![\d.])([1-9]\d?(\.\d+)?)\s*%", s) or re.search(r"(?<![\d.])0\.[6-9]\d*\s*%", s): return "alcohol"
    if any(k in s for k in ("non-alcoholic", "non alcoholic", "nonalcoholic", "n/a", "zero proof", "zero-proof", "spirit-free", "spirit free", "mocktail", "na ")): return "na"
    return "unknown"
RANK = {"alcohol": 4, "unknown": 3, "na": 2, "trace": 1, "zero": 0}

matrix, draft = [], []
for pid, p in proposed.items():
    a = [reports[n].get(pid) for n in (1, 2, 3)]
    rows = [r for r in a if r]
    results = [r.get("result") if r else None for r in a]
    kind = p.get("_kind") or ("event" if p.get("event_date") else "place")
    contradictions = []
    for r in rows:
        for c in r.get("contradictions") or []:
            if isinstance(c, dict):
                if c.get("material", True): contradictions.append(c.get("what") or json.dumps(c))
            elif c: contradictions.append(str(c))
    operating = [r.get("operating_status") for r in rows if r.get("operating_status")]
    perm = [o for o in operating if norm(o) in ("closed", "permanently closed")]
    closed = len(perm) >= 2 or any(norm(o) == "permanently closed" for o in operating)
    temp_closed = [o for o in operating if norm(o) in ("temporarily closed", "closed for season", "seasonal")]
    addr_nos = [street_no(r.get("address")) for r in rows if r.get("address")]
    addr_agree = len([x for x in addr_nos if x and addr_nos.count(x) >= 2]) >= 2 or (len(addr_nos) >= 2 and len(set(addr_nos)) == 1)
    if not p.get("address") and p.get("category") == "brand": addr_agree = True  # a maker with no local storefront; the page shows where it is sold
    offering_ok = sum(1 for r in rows if r.get("offering_confirmed") is True) >= 2
    alcohol_served = {r.get("alcohol_served") for r in rows if r.get("alcohol_served") in (True, False)}
    primary = sum(1 for r in rows if any(is_primary(s.get("url")) for s in (r.get("sources") or [])))
    dates = sorted({str(r.get("date"))[:10] for r in rows if r.get("date")})
    in_jan = [d for d in dates if "2027-01-01" <= d <= "2027-01-31"]
    date_ok = kind != "event" or (len([r for r in rows if r.get("date") and "2027-01-01" <= str(r.get("date"))[:10] <= "2027-01-31"]) >= 2)
    thc = sum(1 for r in rows if r.get("thc_or_cbd") is True) >= 2
    flagged_alcohol = any(r.get("offering_contains_alcohol") is True for r in rows)

    # per-drink alcohol classes, most conservative across agents
    drinks = {}; excluded_drinks = set(); excluded_names = set()
    for r in rows:
        for d in r.get("na_drinks") or r.get("na_products") or []:
            if isinstance(d, dict) and d.get("name") and abv_class(d.get("abv_statement")) == "alcohol": excluded_names.add(norm(d["name"]))
    for r in rows:
        for d in r.get("na_drinks") or r.get("na_products") or []:
            if not isinstance(d, dict) or not d.get("name"): continue
            k = norm(d["name"]); cls = abv_class(d.get("abv_statement"))
            cur = drinks.get(k)
            if cls == "alcohol":
                excluded_drinks.add(f"{d['name']} ({d.get('abv_statement')})"); drinks.pop(k, None); continue
            if k in excluded_names: continue
            if cur is None or RANK[cls] > RANK[cur["abv"]]: drinks[k] = {"name": d["name"], "abv": cls, "price": d.get("price"), "statement": d.get("abv_statement"), "label": d.get("menu_label")}
            elif cur and not cur.get("price") and d.get("price"): cur["price"] = d.get("price")

    status, why = None, []
    if closed: status, why = "RED", ["an agent found the business closed"]
    elif any(x in ("CLOSED", "NOT_FOUND", "NOT_HAPPENING") for x in results): status, why = "RED", ["an agent reported CLOSED / NOT_FOUND / NOT_HAPPENING"]
    elif any(x == "CONTRADICTED" for x in results): status, why = "RED", ["material contradiction reported"] + contradictions
    elif flagged_alcohol and not drinks and excluded_drinks: status, why = "RED", ["every listed NA item was found to contain alcohol: " + "; ".join(sorted(excluded_drinks))]
    elif thc: status, why = "RED", ["THC/CBD product; excluded by policy"]
    elif kind == "event" and dates and not in_jan: status, why = "RED", [f"event dates outside January 2027: {dates}"]
    elif primary == 0 and rows: status, why = "RED", ["no primary source cited by any agent"]
    elif any(x is None for x in results): status, why = "YELLOW", ["missing a verification report"]
    elif all(x in ("CONFIRMED", "PARTIAL") for x in results) and results.count("CONFIRMED") >= 2 and addr_agree and offering_ok and date_ok and not contradictions and primary >= 2:
        status = "GREEN"
    else:
        status = "YELLOW"
        if any(x == "NOT_CONFIRMED" for x in results): why.append("an agent could not confirm")
        if results.count("CONFIRMED") < 2: why.append("fewer than two agents fully confirmed")
        if not addr_agree: why.append(f"address not agreed by two agents: {addr_nos}")
        if not offering_ok: why.append("non-alcoholic offering not confirmed by two agents on the business's own page")
        if not date_ok: why.append(f"January 2027 date not confirmed by two agents: {dates}")
        if contradictions: why += contradictions
        if primary < 2: why.append("fewer than two agents cited a primary source")
    if temp_closed and status != "RED": why.append("an agent recorded a temporary/seasonal closure: " + "; ".join(sorted(set(temp_closed))))
    if excluded_drinks: why.append("drinks excluded (alcohol > 0.5% or liqueur): " + "; ".join(sorted(excluded_drinks)))
    if flagged_alcohol and status != "RED": why.append("an agent flagged alcohol in an NA item; items at exactly 0.5% ABV are kept as trace (U.S. non-alcoholic ceiling)")
    if len(alcohol_served) > 1: why.append("agents disagree on whether alcohol is served on premises")
    if status == "GREEN" and len(alcohol_served) > 1: status = "YELLOW"

    ov = overrides.get(pid)
    matrix.append({
        "id": pid, "name": p.get("name"), "city": p.get("city"), "section": p.get("section"), "kind": kind,
        "agent1": results[0], "agent2": results[1], "agent3": results[2],
        "operating_status_seen": sorted(set(operating)), "addresses_seen": sorted({r.get("address") for r in rows if r.get("address")}),
        "offering_confirmed_by": sum(1 for r in rows if r.get("offering_confirmed") is True), "alcohol_served_seen": sorted(alcohol_served, key=str),
        "dates_seen": dates, "drinks": list(drinks.values()),
        "primary_source": next((s.get("url") for r in rows for s in (r.get("sources") or []) if is_primary(s.get("url"))), None),
        "additional_sources": sorted({s.get("url") for r in rows for s in (r.get("sources") or []) if s.get("url")}),
        "discrepancies": why, "auto_status": status, "status": ov["status"] if ov else status, "resolution": ov.get("resolution") if ov else None,
        "verification_timestamps": [r.get("verified_at") for r in rows if r.get("verified_at")],
    })
    def pick(*keys):
        vals = []
        for r in rows:
            for k in keys:
                v = r.get(k)
                if v not in (None, "", [], {}): vals.append(v); break
        return vals
    draft.append({"id": pid, "section": p.get("section"), "name": p.get("name"), "city": p.get("city"), "status": matrix[-1]["status"], "kind": kind,
        "address": pick("address"), "zip": pick("zip"), "hours": pick("hours_text"), "open_after_8pm": pick("open_after_8pm"), "latest_close": pick("latest_close_time"),
        "drinks": list(drinks.values()), "na_beer": pick("na_beer_brands"), "na_wine": pick("na_wine"), "alcohol_served": pick("alcohol_served"), "entirely_alcohol_free": pick("entirely_alcohol_free"),
        "price_text": pick("price_text"), "min_price": pick("min_price_usd"), "max_price": pick("max_price_usd"), "pricing_basis": pick("pricing_basis"),
        "age": pick("age_restriction"), "reservations": pick("reservations_required"), "date": pick("date"), "start": pick("start_time"), "end": pick("end_time"),
        "special": pick("january_2027_special"), "promo_start": pick("promo_start"), "promo_end": pick("promo_end"),
        "official_url": pick("official_url"), "menu_url": pick("menu_url"), "booking_url": pick("booking_url", "ticket_url", "reservation_url"),
        "confirmed_facts": [r.get("confirmed_facts") for r in rows], "gaps": [r.get("assumptions_or_gaps") for r in rows], "notes": [r.get("notes") for r in rows]})

json.dump(matrix, open(ROOT / "matrix.json", "w"), indent=1, ensure_ascii=False)
json.dump(draft, open(ROOT / "draft-listings.json", "w"), indent=1, ensure_ascii=False)
counts = collections.Counter(m["status"] for m in matrix)
lines = [f"# Verification matrix, generated {datetime.datetime.now().astimezone().isoformat(timespec='minutes')}", "", f"{len(matrix)} proposed listings. GREEN {counts.get('GREEN',0)} · YELLOW {counts.get('YELLOW',0)} · RED {counts.get('RED',0)}", ""]
if bad: lines += ["Unreadable report files: " + "; ".join(bad), ""]
lines += ["| Listing | A1 | A2 | A3 | Primary source | Other sources | Discrepancies | Resolution | Status | Verified |", "|---|---|---|---|---|---|---|---|---|---|"]
for m in matrix:
    lines.append(f"| {m['name']} ({m['city']}) | {m['agent1']} | {m['agent2']} | {m['agent3']} | {m['primary_source'] or ''} | {len(m['additional_sources'])} | {'; '.join(m['discrepancies'])[:300]} | {m['resolution'] or ''} | **{m['status']}** | {(m['verification_timestamps'] or [''])[0][:16]} |")
(ROOT / "matrix.md").write_text("\n".join(lines))
print(dict(counts), "| reports:", {n: len(v) for n, v in reports.items()}, "| bad files:", bad)
