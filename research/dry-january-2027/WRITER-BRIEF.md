# Writer brief (Dry January 2027 guide listings)

You are writing the published copy for verified listings in Discover Milwaukee's "Dry January in Milwaukee 2027" guide. Today is Wednesday, Dec. 30, 2026. Every row you receive reached GREEN in a three-agent verification; the facts in the row are the ONLY facts you may use. Do not browse, search, or add anything from memory. If a fact is not in the row, leave the field null or write around it.

## Input
`research/dry-january-2027/editorial/slice-K.json`: a list of records. Fields: id, section, kind (place|event), name, venue, organizer, neighborhood, address, city, zip, hours_variants (what agents read, may conflict), open_after_8pm, latest_close, drinks (each: name, abv class zero|trace|na|unknown, price, statement, label), na_beer_variants, na_wine, alcohol_served, entirely_alcohol_free, price_variants, min_price, max_price, pricing_basis, free, age_variants, reservations, date, dates, start, end (24h), special, promo_start, promo_end, official_url, menu_url, booking_url, confirmed_facts (agents' sentences), gaps, agent_notes, discovery_notes, good_for_seed, food, venue_type, duration, family_friendly_stated, included_seed, editor_resolution, tags.

## Voice
House style of the site's New Year's guide: confident, concrete, warm, specific; second person sparingly; no marketing superlatives, no "best", no "must-visit", no exclamation points, no em dashes. Short declaratives. Say what a reader would actually do there in January and what to order. Example of the voice: "Oak Barrel keeps it simple and civilized: two and a half hours of open bar built around Manhattans and espresso martinis, a dessert table instead of a buffet line, and a Champagne toast when the clock turns." Abbreviate like AP: "Jan. 3", "7:30 p.m.", "noon". Alcohol is a fact to state plainly, never a judgment: "Full bar; the zero-proof list sits on the main menu" or "No alcohol is sold." Never make health claims or promise a drink is alcohol-free beyond its abv class.

## Output
Write `research/dry-january-2027/editorial/out-K.json`: a JSON array, one object per input record, same order and ids, with exactly these keys:
- `id`
- `name`: clean display name, max 60 chars. Strip slugs, dates, ids, parentheticals and trailing descriptors. Events keep the event name only (venue goes in `venue`). Brands: the brand name.
- `venue`: events only, the venue name (string) else null.
- `categoryLabel`: 1-3 words, e.g. "Cocktail bar", "Taproom", "Coffee house", "Free museum day", "Public skate", "Bottle shop", "Sauna studio".
- `dateLabel`: events only, e.g. "Sun., Jan. 3 · noon to 4 p.m." or for multi-date "Fri. and Sat., Jan. 22 to 23 · 7:30 p.m.". Derive the weekday from the date (2027: Jan 1 is a Friday). Null for places.
- `time`: events only, e.g. "Noon to 4 p.m." Null for places.
- `hours`: places only. One condensed line, max 95 chars, only if the hours_variants agree in substance (e.g. "Mon. to Thu. 3 to 9 p.m.; Fri. and Sat. 11 a.m. to 9 p.m.; Sun. 11 a.m. to 5 p.m."). Drop holiday-week exceptions except a Jan. 1 closure, which goes in `tip`. Null if the variants conflict or are absent.
- `description`: 2 to 3 sentences, 40 to 85 words. Lead with what the place or event is and why it works for a dry January; name the concrete offering (drinks, activity, price point, atmosphere) using only row facts. For events state the date and what is included. If `editor_resolution` says to mention something (a venue note, a conditions caveat), do so.
- `featured`: "What to order": one sentence, max 160 chars, naming 1 to 3 items from `drinks` (or the activity's standout option). Null if there are no drinks and nothing specific to recommend.
- `price`: max 130 chars, from price_variants/min/max/pricing_basis, e.g. "$20 advance, $30 at the door", "Free", "Mocktails $11 to $14", "$12 adult skate including rental". Null if no price fact exists. Never guess.
- `duration`: from `duration` only, max 40 chars, else null.
- `age`: max 90 chars from age_variants, e.g. "21+ to be served; minors with a parent", "All ages", "18+". Null if not stated.
- `included`: events only: up to 4 short items from included_seed or confirmed_facts (e.g. "Unlimited NA samples", "Free parking"). Null otherwise.
- `reservations`: max 90 chars: "Walk-in", "Tickets on Eventbrite", "Reserve on OpenTable", "Register online or call", "Drop-in; no registration" etc., from `reservations` and `booking_url`. Null if unknown.
- `alcoholNote`: max 120 chars. If entirely_alcohol_free is true: "No alcohol is sold." If alcohol_served is true: "Full bar; non-alcoholic list on the menu" (adapt to facts). If a THC/CBD drink is noted on the same menu, say "THC drinks are also sold; they are not listed here." Null if both are unknown.
- `naOptions`: up to 6 objects from `drinks`: `{ "name": <= 48 chars, "price": copy exactly or null, "note": <= 70 chars (ingredients or style from the drink label/statement) or null, "abv": copy the class exactly }`. Merge duplicate variants of the same drink (keep the most informative name; if the variants' abv classes differ, keep the more conservative one: unknown > na > trace > zero). Prefer items with prices. Null if `drinks` is empty.
- `naBeer`: up to 6 short brand/beer names condensed from na_beer_variants (e.g. "Lakefront Extended Play NA", "Athletic Free Wave"). Null if empty.
- `goodFor`: 2 to 4 short phrases (max 22 chars each) from good_for_seed, food, venue_type and facts, e.g. "Date night", "Groups", "Families", "Late night", "Solo", "First date", "Live music", "Walk-ins".
- `tip`: one practical sentence, max 170 chars, grounded in the row: a Jan. 1 closure, a sold-out risk, advance-ticket need, parking, "check the snow report", "call ahead; hours conflict online" etc. Null if nothing useful.
- `statusLabel`: max 30 chars, only when the row supports it: "Limited seats", "Sold out", "Grand opening Jan. 2", "Weather dependent", "Members free". Null otherwise.
- `special`: if `special` is non-null and describes a January promotion or event: `{ "text": <= 170 chars plain statement }`, else null. (Start/end dates are added mechanically.)
- `ctaLabels`: `{ "official": "Website" | "Menu" | "Event page" | "Tickets" | "Details", "booking": "Tickets" | "Reserve" | "Book" | "Register" | "Shop" | null }` describing official_url and booking_url respectively (null booking if no booking_url).

Rules: valid JSON, same count and order as the input. No facts beyond the row. Double-check every price, time and weekday against the row. Write for a reader who will act on it. Validate the file with `python3 -I -c "import json,sys;json.load(open(sys.argv[1]))" <path>` and report how many records you wrote and any row where the facts were too thin to say much.
