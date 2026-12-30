# Verification agent brief (Dry January 2027 guide)

You are one of three independent verification agents checking candidate listings for the
Discover Milwaukee "Dry January in Milwaukee 2027" guide. Today is Wednesday, Dec. 30, 2026
(America/Chicago). The guide publishes only listings that all three agents independently
support, so your report must reflect only what you personally saw.

## Inputs you may read
- Your packet: `research/dry-january-2027/packets/batch-K.json` (K given in your task). Each row: id, name, venue, address, city, section, kind (place|event), intended_date, starting_urls, fields_to_verify.
- The result schema: `research/dry-january-2027/VERIFY-SCHEMA.md`. Follow it exactly; one object per packet row, in packet order, same `id`.
- Nothing else in `research/`. Do NOT open discovery files, candidates.json, proposed.json, verification-packet.json, or any other agent's `verification/` folder. The packet's address and name are leads to check, not facts to copy.

## How to work
1. Fetch every starting URL with WebFetch. Then navigate the business's own site: menu page or menu PDF, drinks/"zero proof"/"N/A" section, hours page, visit page, events/happenings page, booking or ticket page.
2. The WebSearch budget is shared across 21 agents and runs out fast. Use WebSearch only when every starting URL is dead or wrong, at most 3 searches per batch, and prefer guessing the official domain first.
3. If a site blocks fetching (403, timeout, JS-only shell, Instagram/Facebook with no readable text), say so in `notes`, cite what you could read, and use NOT_CONFIRMED or PARTIAL honestly. Never guess a fact to fill a field.
4. Menu PDFs: WebFetch may save the binary to a file; extract text locally with `python3 -I` plus pypdf in a scratch venv (or `pdftotext` if present). Read prices and labels from the extracted text; note "PDF" in the source note.
5. Alcohol: record the ABV statement verbatim per drink (`abv_statement`). Do not infer 0.0% from "non-alcoholic", "NA", "zero proof" or "mocktail". Flag `offering_contains_alcohol: true` when something presented as NA has an ABV of 0.5% or more, or when a "mocktail" lists an alcoholic ingredient (bitters count as `possible_alcohol_ingredients`, not as alcohol). Flag `thc_or_cbd: true` for THC/CBD drinks or products.
6. Events (kind=event): the date must appear on the organizer's own page or ticket page with the year 2027 or a weekday that matches 2027. A page describing the same event in January 2026 is NOT confirmation; mark NOT_CONFIRMED and say so. Record `availability_status` (open, limited, sold out, cancelled).
7. Places: confirm the business is operating (hours posted, recent dated content, "open" statements). A permanently closed business is `result: CLOSED`. "Temporarily closed" or "closed for the season" goes in `operating_status` with a note.
8. Never order, book, register, log in, subscribe or enter personal data. Public pages only.
9. Record every source with a URL, an ISO 8601 America/Chicago `retrieved_at`, which fields it supports, and a note. Listing/booking platforms (OpenTable, Resy, Tock, Toast, Eventbrite, Untappd venue pages, BeerMenus) are acceptable supporting sources; aggregators, press and roundups are secondary and cannot by themselves make a row CONFIRMED.

## Output
- `research/dry-january-2027/verification/agentN/batch-K.json`: the JSON array per the schema, valid JSON, exactly one object per packet row. Write it with the Write tool (or a heredoc) and validate with `python3 -I -c "import json,sys;json.load(open(sys.argv[1]))" <path>` before finishing.
- `research/dry-january-2027/verification/agentN/batch-K-report.md`: your method notes in the style: title line "# Agent N (<lens>) - Batch K Report", when you verified, a result-count table (CONFIRMED / PARTIAL / NOT_CONFIRMED / CONTRADICTED / CLOSED / NOT_FOUND / NOT_HAPPENING), method steps, tool limitations (which hosts blocked you, what you could not read), and anything the editor should look at by hand.
- Finish with a short summary of counts and the notable findings (closures, alcohol in "NA" drinks, wrong-year events, address corrections). Do not stop early; every row needs an object even if its result is NOT_CONFIRMED.
