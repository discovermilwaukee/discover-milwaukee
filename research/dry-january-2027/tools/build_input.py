#!/usr/bin/env python3
"""Turn GREEN matrix rows into build-input.json: consensus facts per listing for the writer pass and the data file.
Inputs: matrix.json, draft-listings.json, proposed.json, overrides.json, section-overrides.json, geocode-output.json, verification/agent*/batch-*.json
Output: build-input.json (list), geocode-input-2.json (rows still lacking a building-precision pin)."""
import json, pathlib, collections, re, glob
ROOT = pathlib.Path(__file__).resolve().parents[1]
J = lambda p: json.load(open(ROOT / p))
matrix = {r["id"]: r for r in J("matrix.json")}
draft = {r["id"]: r for r in J("draft-listings.json")}
proposed = {r["id"]: r for r in J("proposed.json")}
overrides = J("overrides.json"); secov = J("section-overrides.json")
geo = J("geocode-output.json")
reports = collections.defaultdict(dict)
for f in glob.glob(str(ROOT / "verification/agent*/batch-*.json")):
    n = int(f.split("agent")[1][0])
    for r in json.load(open(f)): reports[r["id"]][n] = r

def majority(vals, default=None):
    vals = [v for v in vals if v not in (None, "", [], {})]
    if not vals: return default
    c = collections.Counter(json.dumps(v, sort_keys=True) if isinstance(v, (list, dict)) else v for v in vals)
    top, cnt = c.most_common(1)[0]
    return json.loads(top) if isinstance(vals[0], (list, dict)) else top
def norm_addr(a):
    a = str(a or "").strip()
    a = re.sub(r"\s*\((.*?)\)\s*", " ", a).strip()  # drop parentheticals
    a = a.split(";")[0].strip()
    a = re.sub(r",\s*(Milwaukee|Wauwatosa|Brookfield|Shorewood|Whitefish Bay|Glendale|Greendale|Waukesha|Mequon|Cedarburg|Grafton|Delafield|Oak Creek|Racine|Kenosha|Port Washington|Pewaukee|Germantown|Brown Deer|Fox Point|Bayside|West Allis|Franklin|Hales Corners|Menomonee Falls|New Berlin|Oconomowoc|Hartland|Sussex|Thiensville|Saukville|Greenfield|Cudahy|St\.? Francis|South Milwaukee|Elm Grove|Muskego|Hartford|Slinger|West Bend|Kewaskum|Belgium|Hubertus|Richfield|Burlington|Union Grove|Sturtevant|Caledonia|Pleasant Prairie|Twin Lakes|Lake Geneva|Big Bend|Mukwonago|Eagle|Dousman|Wales|Nashotah|Chenequa|Merton|Lannon|Butler|Lisbon|Milwaukee County)\b.*$", "", a, flags=re.I).strip().rstrip(",")
    for k, v in {"Street": "St.", "Avenue": "Ave.", "Boulevard": "Blvd.", "Drive": "Dr.", "Road": "Rd.", "Parkway": "Pkwy.", "Place": "Pl.", "Court": "Ct.", "Highway": "Hwy."}.items():
        a = re.sub(rf"\b{k}\b", v, a)
    # directional prefix only (right after the house number); "North Ave." stays a street name
    a = re.sub(r"^(\S+)\s+(North|South|East|West)\b", lambda m: f"{m.group(1)} {m.group(2)[0]}.", a)
    a = re.sub(r"^(\S+)\s+([NSEW])\b(?!\.)", r"\1 \2.", a)
    a = re.sub(r"\b(St|Ave|Blvd|Dr|Rd|Pkwy|Pl|Ct|Hwy)\b(?!\.)", r"\1.", a)
    return re.sub(r"\s+", " ", a).strip()
def street_no(a): m = re.search(r"(?<![\w.])([NWS]\d+\s?[NWS]?\d*|\d+[A-Za-z]?)(?=[\s,-])", str(a or "")); return m.group(1).replace(" ", "").upper() if m else None

out, geo_todo = [], []
for pid, m in matrix.items():
    if m["status"] != "GREEN": continue
    d, p, rows = draft[pid], proposed[pid], [reports[pid][n] for n in (1, 2, 3) if n in reports[pid]]
    ov = overrides.get(pid, {}); ef = ov.get("editor_facts", {})
    kind = m["kind"]
    # address: majority street number, then the most common normalized string with that number
    addrs = [norm_addr(a) for a in d["address"] if a]
    nos = collections.Counter(street_no(a) for a in addrs if street_no(a))
    top_no = nos.most_common(1)[0][0] if nos else None
    cands = [a for a in addrs if street_no(a) == top_no] if top_no else addrs
    address = ef.get("address") or (collections.Counter(cands).most_common(1)[0][0] if cands else None)
    city = ef.get("city") or majority([r.get("city") for r in rows]) or p.get("city")
    if city and "/" in str(city): city = str(city).split("/")[0].strip()
    zipc = None if ef.get("zip") == "-" else ef.get("zip") or majority([str(z)[:5] for z in d["zip"] if z and re.match(r"\d{5}", str(z))]) or (str(p.get("zip"))[:5] if p.get("zip") and re.match(r"\d{5}", str(p.get("zip"))) else None)
    drinks = m.get("drinks") or []
    minp = [x for x in d["min_price"] if isinstance(x, (int, float))]; maxp = [x for x in d["max_price"] if isinstance(x, (int, float))]
    min_price = ef.get("min_price_usd", min(minp) if minp else None); max_price = ef.get("max_price_usd", max(maxp) if maxp else None)
    basis = majority(d["pricing_basis"]); free = (basis and "free" in str(basis).lower()) or (min_price == 0 and (max_price in (None, 0)))
    af = majority(d["entirely_alcohol_free"]); served = majority(d["alcohol_served"])
    late = majority(d["open_after_8pm"]); fam = p.get("family_friendly_stated")
    date = ef.get("dates", [None])[0] if ef.get("dates") else majority(d["date"]); start = ef.get("start_time") or majority(d["start"]); end = majority(d["end"])
    special = majority(d["special"]); ps = majority(d["promo_start"]); pe = majority(d["promo_end"])
    tags = {p.get("section")}
    if secov.get(pid): tags.add(secov[pid])
    for s in (p.get("secondary_categories") or []):
        if s in ("mocktails", "restaurant", "brewery", "coffee-tea", "date-night", "nightlife", "wellness", "free-budget", "event", "retail"): tags.add(s)
    if kind == "event" or special: tags.add("event")
    if any(x["abv"] == "zero" for x in drinks): tags.add("zero")
    if any(d["na_beer"]) or any("beer" in (x.get("label") or "").lower() or "beer" in x["name"].lower() or "na " in x["name"].lower() for x in drinks): tags.add("na-beer")
    if majority(d["na_wine"]) is True or any("wine" in (x.get("label") or "").lower() or re.search(r"\b(wine|prosecco|cava|brut|sauvignon|rosé|rose)\b", x["name"].lower()) for x in drinks): tags.add("na-wine")
    if af is True: tags.add("alcohol-free")
    if fam is True: tags.add("family")
    if late is True: tags.add("open-late")
    if free: tags.add("free")
    pm = 0 if free else min_price
    if pm is not None:
        if pm < 15: tags.add("under15")
        if pm < 25: tags.add("under25")
        if pm < 50: tags.add("under50")
    if special and (pe is None or str(pe) >= "2027-01-01"): tags.add("special")
    io = str(p.get("indoor_outdoor") or "").lower()
    if "outdoor" in io: tags.add("outdoor")
    if "indoor" in io or (not io and kind == "place" and p.get("section") in ("mocktails", "restaurant", "brewery", "coffee-tea", "nightlife", "retail")): tags.add("indoor")
    g = geo.get(pid) or {}
    if not g.get("lat") and address and city: geo_todo.append({"id": pid, "address": address, "city": city, "zip": zipc})
    out.append({
        "id": pid, "section": p.get("section"), "kind": kind, "name": p.get("name"), "venue": p.get("venue") or ef.get("venue"), "organizer": p.get("organizer") or p.get("business_or_organizer"),
        "neighborhood": p.get("neighborhood"), "address": address, "city": city, "zip": zipc, "lat": g.get("lat"), "lng": g.get("lng"),
        "hours_variants": sorted(set(str(h) for h in d["hours"] if h))[:3], "open_after_8pm": late, "latest_close": majority(d["latest_close"]),
        "drinks": drinks, "na_beer_variants": [x for x in d["na_beer"] if x][:3], "na_wine": majority(d["na_wine"]), "alcohol_served": served, "entirely_alcohol_free": af,
        "price_variants": sorted(set(str(x) for x in d["price_text"] if x))[:3], "min_price": min_price, "max_price": max_price, "pricing_basis": basis, "free": bool(free),
        "age_variants": sorted(set(str(x) for x in d["age"] if x))[:3], "reservations": majority(d["reservations"]),
        "date": date, "dates": ef.get("dates"), "start": start, "end": end, "special": special, "promo_start": ps, "promo_end": pe,
        "official_url": ef.get("official_url") or majority(d["official_url"]), "menu_url": majority(d["menu_url"]), "booking_url": None if ef.get("booking_url") == "-" else (ef.get("booking_url") or majority(d["booking_url"])),
        "confirmed_facts": [x for x in d["confirmed_facts"] if x], "gaps": [x for x in d["gaps"] if x], "agent_notes": [x for x in d["notes"] if x][:3],
        "discovery_notes": p.get("notes"), "good_for_seed": p.get("good_for"), "food": p.get("food"), "venue_type": p.get("venue_type") or p.get("experience_type") or p.get("category"), "duration": p.get("duration"), "family_friendly_stated": fam,
        "included_seed": p.get("included"), "editor_resolution": ov.get("resolution"), "tags": sorted(tags),
    })
json.dump(out, open(ROOT / "build-input.json", "w"), indent=1, ensure_ascii=False)
json.dump(geo_todo, open(ROOT / "geocode-input-2.json", "w"), indent=1)
print(len(out), "listings;", len(geo_todo), "need geocoding;", sum(1 for o in out if not o["address"]), "without address:", [o["id"] for o in out if not o["address"]])
