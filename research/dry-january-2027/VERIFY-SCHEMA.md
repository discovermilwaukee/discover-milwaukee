# Verification result schema (Dry January 2027 guide)

Write a JSON array to the output path you were given. One object per packet row, in packet order. Use `null` for anything you could not establish. Never copy values from the packet into result fields unless you saw them yourself on a source you cite.

```
{
 "id": "<packet id>",
 "result": "CONFIRMED" | "PARTIAL" | "NOT_CONFIRMED" | "CONTRADICTED" | "CLOSED" | "NOT_FOUND" | "NOT_HAPPENING",
 "operating_status": "open" | "seasonal" | "temporarily closed" | "closed" | "unknown",
 "address": "street address as the business publishes it", "city": "", "zip": "",
 "hours_text": "as published", "open_after_8pm": true|false|null, "latest_close_time": "e.g. 10:00 PM Fri-Sat",
 "offering_confirmed": true|false,        // the non-alcoholic offering (or the activity, for non-drink listings) is on the business's OWN current page
 "na_drinks": [{"name": "", "price": "", "menu_label": "verbatim section label", "abv_statement": "verbatim or null", "possible_alcohol_ingredients": []}],
 "na_beer_brands": [], "na_wine": true|false|null,
 "alcohol_served": true|false|null,       // on the premises generally
 "entirely_alcohol_free": true|false|null,
 "offering_contains_alcohol": true|false,  // true only if something presented as NA is in fact alcoholic (e.g., 2.5% ABV)
 "thc_or_cbd": true|false,                 // the offering itself is a THC/CBD product
 "price_text": "", "min_price_usd": 0, "max_price_usd": 0, "pricing_basis": "per drink | per person | per lane | per hour | free",
 "age_restriction": "", "reservations_required": true|false|null,
 "date": "YYYY-MM-DD (events only)", "start_time": "HH:MM 24h", "end_time": "HH:MM", "availability_status": "open | limited | sold out | cancelled | null",
 "january_2027_special": "text or null", "promo_start": "YYYY-MM-DD|null", "promo_end": "YYYY-MM-DD|null",
 "official_url": "", "menu_url": "", "booking_url": "",
 "sources": [{"url": "", "retrieved_at": "ISO 8601 America/Chicago", "supports": ["fields"], "note": "menu dated..., PDF, image menu read visually, etc."}],
 "contradictions": [{"what": "", "material": true|false}],
 "confirmed_facts": "one or two sentences of what you saw",
 "assumptions_or_gaps": "what you could not see",
 "confidence": "high" | "medium" | "low",
 "notes": "",
 "verified_at": "ISO 8601 America/Chicago"
}
```

Result meanings: CONFIRMED = operating, address and the offering/activity all seen on the business's own current page(s). PARTIAL = operating and address confirmed but the offering only partly (e.g., NA section exists but prices/names unreadable). NOT_CONFIRMED = could not reach a usable source. CONTRADICTED = a material fact in the packet (name, address, date, that an NA offering exists) is contradicted by the business's own page. CLOSED / NOT_FOUND / NOT_HAPPENING as named.

Rules: official pages first (site, menu PDF, booking page, the organizer's event page, the business's own Instagram or Facebook page when it renders); listing/booking platforms (OpenTable, Resy, Tock, Toast, Eventbrite, Untappd venue pages, BeerMenus) are acceptable supporting sources when you read only the public page; aggregators and press count only as secondary. Do not infer 0.0% from "non-alcoholic". Do not order, book, register, log in, or enter any personal data. If a site blocks fetching, say so in notes and mark NOT_CONFIRMED rather than guessing.
