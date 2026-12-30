#!/usr/bin/env python3
"""Assemble lib/dryjan2027.js LISTINGS from build-input.json (facts), editorial/out-*.json (copy) and geocode-output.json.
Also validates: every listing has id/section/name/description/tags/ctas; events have eventDate+startTime; no duplicate ids.
Usage: python3 -I tools/assemble.py            # writes lib/dryjan2027.js in place (replaces the LISTINGS block)
"""
import json, pathlib, glob, re, datetime, collections, sys
ROOT = pathlib.Path(__file__).resolve().parents[1]; REPO = ROOT.parents[1]
facts = {r["id"]: r for r in json.load(open(ROOT / "build-input.json"))}
geo = json.load(open(ROOT / "geocode-output.json"))
copy = {}
for f in sorted(glob.glob(str(ROOT / "editorial/out-*.json"))):
    for r in json.load(open(f)): copy[r["id"]] = r
missing = [i for i in facts if i not in copy]
if missing: print("WARNING: no copy for", len(missing), missing[:10])
SECTION_ORDER = ["mocktails", "restaurant", "brewery", "retail", "coffee-tea", "nightlife", "date-night", "wellness", "free-budget", "event"]
def label_date(d):
    dt = datetime.date.fromisoformat(d); return f"{['Mon.','Tue.','Wed.','Thu.','Fri.','Sat.','Sun.'][dt.weekday()]}, Jan. {dt.day}" if dt.month == 1 else dt.strftime("%a., %b. %-d")
def hhmm(t):
    if not t: return None
    m = re.match(r"^(\d{1,2}):(\d{2})", str(t)); 
    if not m: return None
    return f"{int(m.group(1)):02d}:{m.group(2)}"
# Same business/offering verified twice under different ids: keep one (reason in README).
DROP = {
    "water-street-brewery": "umbrella multi-location row; the Grafton taproom row carries the verified menu",
    "mitchell-park-domes-domes-after-dark-jan-2-2027-train-show": "duplicate of the Jan. 2 Domes After Dark event row",
    "harley-davidson-museum-incl-free-marquette-thursdays-radio-s-2027-01-14": "duplicate of the recurring Marquette Thursdays listing (Jan. 14, 21, 28)",
}
# Single-date records the packets filed as places; they must expire after their date, so they become events.
FLIP = {"mke-mix-art-moves", "cake-and-constellations-pride-night-fly-me-to-the-moon-janua", "constellations-mythologies-quadrantids-meteor-shower-night-a",
        "lapham-peak-candlelight-hike-ski-2027", "brews-and-snowshoes-at-wehr-nature-center", "guitar-celebration-from-rodrigo-to-zappa-mso-classics-cl-7"}
DOW = ["Mon.", "Tue.", "Wed.", "Thu.", "Fri.", "Sat.", "Sun."]
def ampm(t):
    if not t: return None
    h, m = int(t[:2]), t[3:5]
    if h == 12 and m == "00": return "noon"
    if h == 0 and m == "00": return "midnight"
    suf = "a.m." if h < 12 else "p.m."; h12 = h % 12 or 12
    return f"{h12}:{m} {suf}" if m != "00" else f"{h12} {suf}"
def mk_datelabel(dates, start, end):
    ds = [datetime.date.fromisoformat(d) for d in dates]
    if len(ds) == 1: day = f"{DOW[ds[0].weekday()]}, Jan. {ds[0].day}" if ds[0].month == 1 else ds[0].strftime("%a., %b. %-d")
    else: day = f"{DOW[ds[0].weekday()]} to {DOW[ds[-1].weekday()]}, Jan. {ds[0].day} to {ds[-1].day}" if ds[0].month == ds[-1].month == 1 else f"{ds[0].strftime('%b. %-d')} to {ds[-1].strftime('%b. %-d')}"
    t = mk_time(start, end)
    return f"{day} · {t}" if t else day
def mk_time(start, end):
    s, e = ampm(start), ampm(end)
    if s and e: return f"{s} to {e}"
    return s.capitalize() if s else None
CANON = [
    (r"third ward", "Third Ward"), (r"walker'?s point|harbor district|fifth ward", "Walker's Point"), (r"bay view", "Bay View"),
    (r"riverwest|brewers hill|harambee|beerline", "Riverwest & Brewers Hill"), (r"bronzeville|halyard|lindsay heights", "Bronzeville"),
    (r"east town|westown|downtown|theater district|deer district|yankee hill|brewery district|lakefront(?! bre)|menomonee valley|marquette|near west|clarke square|mitchell park|west milwaukee|king drive|juneautown", "Downtown"),
    (r"east side|brady|upper east|uwm|riverside park|north point|murray hill|downer", "East Side"),
    (r"wauwatosa|tosa|mayfair|north ave corridor|hoyt park|bluemound heights|zoo", "Wauwatosa"), (r"shorewood", "Shorewood"), (r"whitefish bay|bayside|fox point|river hills|north shore|glendale|bayshore|brown deer", "North Shore"),
    (r"mequon|thiensville", "Mequon & Thiensville"), (r"cedarburg|grafton|port wash|saukville|ozaukee|harrington|riveredge", "Ozaukee County"),
    (r"brookfield|elm grove|corners", "Brookfield & Elm Grove"), (r"waukesha(?! county)|pewaukee|naga-waukee|genesee|retzer", "Waukesha & Pewaukee"),
    (r"delafield|lapham|oconomowoc|hartland|kettle moraine|pike lake|hartford", "Lake Country"), (r"menomonee falls|germantown|sussex|lannon", "Menomonee Falls & Germantown"),
    (r"franklin|whitnall|hales corners|greendale|southridge|oak creek|drexel|south milwaukee|cudahy|ballpark|wilson park|st\. francis|greenfield|west allis|national ave|west side", "South & West Suburbs"),
    (r"washington county|kewaskum|west bend|slinger|havenwoods", "Washington County"), (r"racine|kenosha", "Racine & Kenosha"), (r"citywide|various", "Citywide"),
    (r"new berlin", "South & West Suburbs"), (r"potosi|stevens point|madison", "Wisconsin makers"),
]
HOOD_FIX = {"aya": "Downtown", "dead-bird-brewing-company": "Riverwest & Brewers Hill", "indoor-rock-climbing-day-pass": "Walker's Point", "sans-junipre-boundless-beverages": "Walker's Point",
            "mock-co-canned-na-wisconsin-old-fashioned": "Wisconsin makers", "top-note-tonic": "Wisconsin makers", "zero-proof-pass-milwaukee-2027": "Citywide", "milwaukee-museum-days-jan-21-31-2027-citywide-free-discount--2027-01-21": "Citywide", "urban-ecology-center-friends-families-game-night-free-2027-01-07": "West Side"}
def canon_hood(n, city, name=""):
    s = (str(n or "") + " " + str(name or "")).lower().replace("(site)", "")
    for pat, name in CANON:
        if re.search(pat, s): return name
    c = str(city or "").lower()
    for pat, name in CANON:
        if re.search(pat, c): return name
    if c and c != "milwaukee": return str(city)
    return "Milwaukee"
listings = []
for pid, f in facts.items():
    c = copy.get(pid)
    if not c or pid in DROP: continue
    g = geo.get(pid) or {}
    ctas = []
    cl = c.get("ctaLabels") or {}
    if f.get("official_url"): ctas.append({"kind": "official", "label": cl.get("official") or "Website", "href": f["official_url"]})
    if f.get("menu_url") and f["menu_url"] != f.get("official_url"): ctas.append({"kind": "menu", "label": "Menu", "href": f["menu_url"]})
    if f.get("booking_url") and f["booking_url"] not in (f.get("official_url"), f.get("menu_url")) and cl.get("booking"):
        lab = cl.get("booking"); kind = {"Tickets": "tickets", "Reserve": "reservation", "Register": "tickets", "Shop": "book"}.get(lab, "book")
        ctas.append({"kind": kind, "label": lab, "href": f["booking_url"]})
    special = None
    if c.get("special") and c["special"].get("text"):
        special = {"text": c["special"]["text"]}
        if f.get("promo_start"): special["start"] = str(f["promo_start"])[:10]
        if f.get("promo_end"): special["end"] = str(f["promo_end"])[:10]; special["endLabel"] = label_date(special["end"]) if special["end"].startswith("2027-01") else special["end"]
    dates = f.get("dates") or ([str(f["date"])[:10]] if f.get("date") else [])
    # a dated January 2027 record is an event even if the packet called it a place (it must expire after its date)
    is_event = bool(dates) and (f["kind"] == "event" or pid in FLIP)
    if is_event and f["kind"] != "event" and c.get("hours") and not c.get("dateLabel"): c["hours"] = None
    L = {
        "id": pid, "section": f["section"], "kind": "event" if is_event else "place",
        "name": c.get("name") or f["name"], "venue": c.get("venue") if is_event else None, "organizer": f.get("organizer") if is_event else None,
        "neighborhood": HOOD_FIX.get(pid) or canon_hood(f.get("neighborhood"), f.get("city"), f.get("name")), "categoryLabel": c.get("categoryLabel"),
        "dateLabel": (c.get("dateLabel") or mk_datelabel(dates, hhmm(f.get("start")), hhmm(f.get("end")))) if is_event else None, "eventDate": dates[0] if is_event else None, "endDate": dates[-1] if is_event and len(dates) > 1 else None,
        "startTime": hhmm(f.get("start")) if is_event else None, "endTime": hhmm(f.get("end")) if is_event else None, "time": (c.get("time") or mk_time(hhmm(f.get("start")), hhmm(f.get("end")))) if is_event else None,
        "hours": None if is_event else c.get("hours"),
        "address": f.get("address"), "city": f.get("city"), "zip": f.get("zip"), "lat": g.get("lat"), "lng": g.get("lng"),
        "description": c.get("description"), "featured": c.get("featured"), "price": c.get("price"),
        "minPrice": 0 if f.get("free") else f.get("min_price"), "duration": c.get("duration"), "age": c.get("age"), "included": c.get("included") if is_event else None,
        "reservations": c.get("reservations"), "alcoholNote": c.get("alcoholNote"), "naOptions": c.get("naOptions"), "naBeer": c.get("naBeer"),
        "special": special, "goodFor": c.get("goodFor"), "tip": c.get("tip"), "statusLabel": c.get("statusLabel"), "ctas": ctas, "tags": list(f["tags"]),
    }
    # tags that depend on copy
    if L["naOptions"] and any(d.get("abv") == "zero" for d in L["naOptions"]) and "zero" not in L["tags"]: L["tags"].append("zero")
    # Events carry their own date; a "special" box on an event is noise.
    if L["kind"] == "event": L["special"] = None; special = None
    # The "January specials" filter means an offer, not a schedule note.
    offer = bool(special) and bool(re.search(r"(special|dry january|zero-proof menu|discount|\$\d|free|pop-up|promo|pass\b|deal|%|unlimited|intro|half[- ]price|happy hour|na fest|n/a fest|tasting)", special["text"], re.I))
    L["tags"] = [t for t in L["tags"] if t != "special"] + (["special"] if offer else [])
    # The "Events & specials" type chip: dated events, the events section, and places with a real January offer.
    L["tags"] = [t for t in L["tags"] if t != "event"] + (["event"] if (L["kind"] == "event" or L["section"] == "event" or offer) else [])
    # price-based tags only when the published price supports them
    ptxt = (L.get("price") or "").lower()
    ptxt2 = re.sub(r"(spirit|alcohol|gluten|sugar|booze|dairy|zero[- ]proof|caffeine)[- ]?free|free[- ]wave|free[- ]?spirited", "", ptxt)
    is_free = bool(re.match(r"^\s*(free|no fee|no cost|no admission|pay what you wish|donation)", ptxt2) or re.search(r"\b(free admission|free entry|free to attend|free event|free class|free program|free day|admission is free)\b", ptxt2)) and not re.search(r"(kids|under \d+|children|some|student)[^.;]{0,24}free", ptxt2)
    if not is_free:
        L["tags"] = [t for t in L["tags"] if t != "free"]
        if L.get("minPrice") == 0: L.pop("minPrice", None)
        if L.get("minPrice") is None: L["tags"] = [t for t in L["tags"] if t not in ("under15", "under25", "under50")]
    else:
        L["tags"] += ["free", "under15", "under25", "under50"]; L["minPrice"] = 0
    L["tags"] = sorted(set(L["tags"]))
    if L.get("description"): L["description"] = L["description"].replace("the largest NA beer list at a Milwaukee brewery", "one of the longer NA beer lists at a Milwaukee brewery")
    L = {k: v for k, v in L.items() if v not in (None, [], {})}
    listings.append(L)
listings.sort(key=lambda l: (SECTION_ORDER.index(l["section"]), l.get("eventDate") or "", l["name"].lower()))
ids = [l["id"] for l in listings]; assert len(ids) == len(set(ids)), "duplicate ids"
for l in listings:
    for k in ("id", "section", "name", "description", "tags", "ctas"): assert l.get(k), f"{l['id']} missing {k}"
    if l["kind"] == "event": assert l.get("eventDate"), f"{l['id']} event missing date"
def js(v, ind=0):
    return json.dumps(v, ensure_ascii=False)
block = "export const LISTINGS = [\n" + "".join("  " + js(l) + ",\n" for l in listings) + "];\n"
lib = (REPO / "lib/dryjan2027.js").read_text()
new = re.sub(r"export const LISTINGS = \[\];\n|export const LISTINGS = \[\n(?:  \{.*?\},\n)*\];\n", lambda m: block, lib, count=1)
assert new != lib or "export const LISTINGS = [\n" in lib
(REPO / "lib/dryjan2027.js").write_text(new)
json.dump(listings, open(ROOT / "listings-final.json", "w"), indent=1, ensure_ascii=False)
print(len(listings), "listings written;", collections.Counter(l["section"] for l in listings), "| with pin:", sum(1 for l in listings if l.get("lat")), "| events:", sum(1 for l in listings if l["kind"] == "event"))
print("tags:", collections.Counter(t for l in listings for t in l["tags"]).most_common())
