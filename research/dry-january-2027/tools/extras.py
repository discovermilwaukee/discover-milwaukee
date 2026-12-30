#!/usr/bin/env python3
"""Write TOP_PICKS, THIRTY_ONE and ITINERARIES into lib/dryjan2027.js from editor-authored content below.
Every referenced id must exist in listings-final.json (prefix match allowed, must be unique). Walking times: OSRM road distance / 80 m per minute."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parents[1]; REPO = ROOT.parents[1]
L = json.load(open(ROOT / "listings-final.json")); ids = [l["id"] for l in L]
def rid(prefix):
    m = [i for i in ids if i == prefix] or [i for i in ids if i.startswith(prefix)]
    assert len(m) == 1, (prefix, m); return m[0]
walks = {(w["from"], w["to"]): w for w in json.load(open(ROOT / "walk-output.json"))}
def walk(a, b):
    w = walks.get((rid(a), rid(b)))
    if not w or not w.get("meters"): return None
    mins = max(1, round(w["meters"] / 80)); return f"About {mins} min walk ({w['meters']/1000:.1f} km)" if w["meters"] >= 950 else f"About {mins} min walk"

TOP_PICKS = [
 {"id": "cactus-club", "label": "Deepest NA menu", "why": "Seven mocktails, Leitz NA wines, six NA beers and weekly NA specials on a Bay View music-bar menu, all with prices listed."},
 {"id": "the-bar-at-saint-kate", "label": "Downtown zero-proof", "why": "A hotel bar with a dedicated zero-proof section and 0.0% options, steps from the Theater District."},
 {"id": "honeybee-sage-wellness-apothecary-cafe", "label": "Alcohol-free cocktails", "why": "An 11-drink alcohol-free craft cocktail list, $11 to $14, in a Bronzeville wellness cafe with no alcohol on the menu."},
 {"id": "lakefront-brewery", "label": "Brewery night, no buzz", "why": "Three year-round house NA beers, all stated under 0.5% ABV, poured in the beer hall; the tour offers root beer instead of beer."},
 {"id": "black-husky-brewing", "label": "NA beer list", "why": "An eight-item non-alcoholic beer section at a Riverwest taproom, $5.50 to $6.50 a pour."},
 {"id": "n-a-day-2027-a-dry-january-beverage-festival", "label": "The event", "why": "Sunday, Jan. 3 at The Cooperage: unlimited non-alcoholic samples, $20 in advance or $30 at the door."},
 {"id": "the-annual-spirit-free-dinner-at-lupi-iris", "label": "The splurge", "why": "Lupi & Iris's spirit-free pairing dinner on Saturday, Jan. 23, $110 plus tax and service."},
 {"id": "tabletop-bookshelf", "label": "Late and alcohol-free", "why": "A Walker's Point board-game cafe where alcohol is not allowed on the premises; $5 day pass."},
 {"id": "milwaukee-art-museum-thursday-nights-at-mam", "label": "Free night out", "why": "Thursday, Jan. 7 from 4 to 8 p.m. is pay what you wish at the Milwaukee Art Museum."},
]
THIRTY_ONE = [
 ("Order a zero-proof cocktail at a hotel bar", "the-bar-at-saint-kate"),
 ("Drink a Milwaukee-brewed non-alcoholic beer in the brewery that made it", "lakefront-brewery"),
 ("Skate at Slice of Ice; it is free if you bring skates", "slice-of-ice-outdoor-skating"),
 ("Taste your way through N/A Day on Sunday, Jan. 3", "n-a-day-2027-a-dry-january-beverage-festival"),
 ("Take a First Day Hike on Jan. 1", "first-day-hike-lapham-peak-ice-age-trail-alliance"),
 ("Sit down to a spirit-free pairing dinner", "the-annual-spirit-free-dinner-at-lupi-iris"),
 ("Spend a Thursday night at the art museum and pay what you wish", "milwaukee-art-museum-thursday-nights-at-mam"),
 ("Meet a friend at a coffee house that stays open past 8 p.m.", "canary-coffee-bar"),
 ("Play board games at a cafe where alcohol is not allowed", "tabletop-bookshelf"),
 ("See stand-up with no drink minimum", "the-laughing-tap"),
 ("Learn to build a mocktail at the Public Market demo", "zero-proof-maximum-flavor-the-art-of-non-alcoholic-cocktails"),
 ("Take the NA wine class at Villa Terrace", "na-wines-for-dry-january-wine-101-na-study-of-styles"),
 ("Book a sauna and cold-plunge session", "awell-aesthetically-well-contrast-therapy-infrared-sauna"),
 ("Sing karaoke in a private suite", "amped-private-suite-karaoke"),
 ("Walk Winter Gallery Night on Friday, Jan. 15", "winter-gallery-night-mke-night-day-jan-15-16-2027"),
 ("Visit a museum on a free day", "grohmann-museum-msoe-free-days-in-january-20"),
 ("Volunteer a sorting shift at a food bank", "hunger-task-force-volunteer-shifts-warehouse"),
 ("Go snow tubing", "crystal-ridge-snow-tubing-skiing-glow-tubing"),
 ("Order a mocktail at a supper club", "joey-gerard-s-a-bartolotta-supper-club"),
 ("Try an alcohol-free craft cocktail in Bronzeville", "honeybee-sage-wellness-apothecary-cafe"),
 ("Stock the fridge from a bottle shop's NA aisle", "ray-s-wine-spirits"),
 ("Climb indoors on a day pass", "indoor-rock-climbing-day-pass"),
 ("Catch a show at a music bar and order off the NA list", "cactus-club"),
 ("Take a hands-on cooking class", "braise-basics-hands-on-cooking-classes-janua"),
 ("Lie down for a sound bath", "sound-bath-and-restorative-yoga-w-jordan-sar"),
 ("See a play downtown", "john-proctor-is-the-villain"),
 ("Go to the Onesto mocktail dinner on Wednesday, Jan. 20", "4th-annual-mocktail-dinner-at-onesto"),
 ("Get frozen custard after 9 p.m.", "kopp-s-frozen-custard"),
 ("Hike by candlelight at Lapham Peak on Saturday, Jan. 30", "lapham-peak-candlelight-hike-ski-2027"),
 ("Sample at MobCraft's NA Fest on Saturday, Jan. 9", "mobcraft-beer"),
 ("Buy a Zero Proof Pass and use it all year", "zero-proof-pass-milwaukee-2027"),
]
ITIN = [
 {"id": "third-ward", "title": "Third Ward: market, mocktails, a show", "summary": "Saturday evening, four stops within three blocks", "cost": "$60 to $120", "costNote": "a glass of NA wine, mocktails with dinner, an escape room at $35 and a theater ticket",
  "stops": [("thief-wine-shop-bar-milwaukee-public-market", "4 p.m.", "a glass of NA wine at the Public Market"), ("onesto", "5:30 p.m.", "dinner and the mocktail list"), ("escape-rooms-the-apartment-the-dig-the-agenc", "7:30 p.m.", "book a 60-minute room"), ("dear-evan-hansen", "or a show", "Skylight Music Theatre, Jan. 22 to Feb. 14")]},
 {"id": "walkers-point", "title": "Walker's Point Saturday", "summary": "Coffee, a taproom, dinner, improv", "cost": "$45 to $70", "costNote": "coffee, an NA pour, dinner with a zero-proof cocktail and a $12 ComedySportz ticket",
  "stops": [("anodyne-coffee-walker-s-point-roastery", "2 p.m.", "coffee at the roastery"), ("mobcraft-beer", "3:30 p.m.", "the expanded Dry January NA menu; NA Fest is Jan. 9"), ("odd-duck", "6 p.m.", "dinner, menu updated Dec. 29; closed Jan. 1 to 4"), ("comedysportz-match-improv", "7:30 p.m.", "Saturday match, all ages")]},
 {"id": "downtown-date", "title": "Downtown date night on foot", "summary": "Skating, two hotel bars, a play", "cost": "$40 to $90", "costNote": "skate rental $11, two mocktails each, Rep tickets from $15",
  "stops": [("slice-of-ice-outdoor-skating", "4 p.m.", "Red Arrow Park; free with your own skates"), ("lobby-lounge-the-pfister-hotel", "5:30 p.m.", "a mocktail under the lobby ceiling"), ("the-bar-at-saint-kate", "6:30 p.m.", "the zero-proof section"), ("john-proctor-is-the-villain", "7:30 p.m.", "Milwaukee Rep, opens Jan. 12")]},
 {"id": "bay-view", "title": "Bay View dry crawl", "summary": "Four bars with real NA lists, all walkable", "cost": "$35 to $60", "costNote": "four non-alcoholic drinks and a shared plate",
  "stops": [("centraal-grand-caf-tappery", "5 p.m.", "NA Belgian beers and zero-proof wines"), ("goodkind", "6:30 p.m.", "the NO/LOW ABV list with dinner"), ("cactus-club", "8:30 p.m.", "a show and the deepest NA menu in the neighborhood"), ("palomino", "late", "NA beer and wine until close")]},
 {"id": "riverwest", "title": "Riverwest brewery night, no buzz", "summary": "Two taprooms with NA lists, then a nightcap", "cost": "$25 to $45", "costNote": "two NA beers, a zero-proof cocktail and a snack",
  "stops": [("black-husky-brewing", "6 p.m.", "eight NA beers on the list"), ("amorphic-beer", "7:30 p.m.", "the Sans Alcool section; closed Jan. 1"), ("foundation", "9 p.m.", "zero-proof tiki"), ("bar-centro-centro-cafe", "or", "the Verginale list, Jan. 7 Jazz Jam")]},
]
tp = [{"id": rid(p["id"]), "label": p["label"], "why": p["why"]} for p in TOP_PICKS]
t31 = [{"n": i + 1, "text": t, **({"id": rid(i_)} if i_ else {})} for i, (t, i_) in enumerate(THIRTY_ONE)]
assert len(t31) == 31
itins = []
for it in ITIN:
    stops = []
    for k, (sid, when, note) in enumerate(it["stops"]):
        st = {"id": rid(sid), "when": when, "note": note}
        if k + 1 < len(it["stops"]):
            w = walk(sid, it["stops"][k + 1][0])
            if w: st["walk"] = w + " to the next stop"
        stops.append(st)
    itins.append({"id": it["id"], "title": it["title"], "summary": it["summary"], "stops": stops, "cost": it["cost"], "costNote": it["costNote"]})
lib = (REPO / "lib/dryjan2027.js").read_text()
def put(name, val, lib):
    pat = re.compile(rf"export const {name} = \[\];\n|export const {name} = \[\n(?:  \{{.*?\}},\n)*\];\n")
    body = f"export const {name} = [\n" + "".join("  " + json.dumps(v, ensure_ascii=False) + ",\n" for v in val) + "];\n"
    assert pat.search(lib), name; return pat.sub(lambda m: body, lib, count=1)
for name, val in (("TOP_PICKS", tp), ("THIRTY_ONE", t31), ("ITINERARIES", itins)): lib = put(name, val, lib)
lib = lib.replace("// Each business appears exactly once, under its primary `section`;", "// Each business or offering appears once, under its primary `section` (a venue may also carry a dated event or a class as its own listing);")
(REPO / "lib/dryjan2027.js").write_text(lib)
print(len(tp), "top picks;", len(t31), "checklist;", len(itins), "itineraries")
