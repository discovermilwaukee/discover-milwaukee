# Agent 1 (Official Source Verification) - Batch 3 Report

Verified Wednesday, December 30, 2026, approx. 08:30-08:55 America/Chicago. 45 packet rows; one result object per row in `batch-3.json` (packet order, validated with `python3 -I`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 37 |
| PARTIAL | 6 |
| NOT_CONFIRMED | 2 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL: Hot Spell Sauna (no hours/season published), PufferFish (no hours; spiritless menu only on linked SinglePlatform page), Meta House campaign page (partner list only, no year/dates/drinks), The Mothership (no hours or prices), Morel (NA beer only, no mocktails, no prices), Bacchus (one NA prosecco on wine list, no mocktails).
NOT_CONFIRMED: Boone & Crockett "Dry January NA drink specials" (no such special on any official page; standing mocktail list is confirmed in the separate `boone-crockett` row), Agency Cocktail Lounge (no official site reachable; only a Resos booking page).

## Method

1. Fetched every starting URL with WebFetch, then the business's own menu/hours/contact/booking pages (56 official-page fetches, plus a few platform pages: Eventbrite, OpenTable, Tock, Resos, SinglePlatform, Acuity).
2. Menu PDFs (Odd Duck, Blu, Lobby Lounge, Saint Kate, Goodkind, Sanford, Birch, Third Coast) downloaded with curl into an isolated scratch folder and text-extracted with pypdf in a scratch venv (`python3 -I`). Goodkind's PDF uses a scrambled font encoding, so page 1 was rendered to PNG (qlmanage) and read visually.
3. Image-only menus (Lost Whale "Recession Menu" x2, Foundation x2, Zarletti cocktail menu PNG) were downloaded and read visually; sources say "image menu read visually".
4. For each NA drink I recorded name, price, verbatim section label and any ABV text; 0.0% was never inferred from "non-alcoholic"/"zero proof". Bitters were logged as `possible_alcohol_ingredients`.
5. Events: date confirmed only when the organizer's own page printed 2027 (all six event rows do). Weekdays were cross-checked (Jan 3 Sun, Jan 11 Mon, Jan 20 Wed, Jan 23 Sat, Jan 14 Thu).
6. WebSearch used twice (of the 3 allowed): Agency Cocktail Lounge official site (none found) and MOTOR Bar & Restaurant official page (found).

## Tool limitations / blocked hosts

- OpenTable experience page (Onesto Mocktail Dinner): timed out twice -> price and seat availability not read.
- Tock (Lupi & Iris Spirit-Free Dinner): HTTP 403 -> availability not read.
- hotelmetro.com: HTTP 403 (PufferFish hours).
- Acuity Scheduling (Hot Spell Sauna, MKE Wine Academy): JS shells, no readable slots.
- Milwaukee Public Market storefront: JS shell; sold-out status taken from the class-list page only.
- www.dubbeldutchhotel.com and www.agencymke.com: DNS failures; www.dubbeldutch.com returned a shell.
- Harley-Davidson MOTOR menus page: Bar Menu tab contents not in extracted text (food menu only).
- Mothership and PufferFish publish no weekly hours anywhere I could read.

## Notable findings for the editor

- Alcohol in "NA" items (per the venues' own ABV prints): Movida lists Codorniu Zero and Old Milwaukee NA at "0.5% ABV"; Cafe Benelux and Cafe Hollander print Athletic Free Wave at "0.5%" (others <0.4%/0.0%); Hollander footnotes its Zero Proof Wines as "<0.5%". Bridgewater's N/A Old Fashioned carries the footnote "Bitters contain a trace amount of alcohol." Goodkind's section is literally "NO/LOW ABV". Flagged with `offering_contains_alcohol: true` only where a menu prints 0.5% or more.
- THC on NA menus: Boone & Crockett (Wynk, Canni under the Non-Alcoholic section), Movida (5mg THC seltzer inside the alcohol-free section), Saint Kate (separate THC/CBD page), Mothership (Mango THC Seltzer). The mocktails themselves are not THC; rows note it.
- Public Market "Zero Proof, Maximum Flavor" (Jan 20, 2027, $59): class list shows "Sold Out!" - but every January class shows the same label; verify by hand. Alcohol is sold during the class.
- Lost Whale's posted menu is the pre-December "Recession Menu" (says Elf menu returned Nov 27); NA trio may not be current.
- Stale/undated menus: Saint Kate beverage PDF July 2026; Zarletti cocktail menu image April 2025; Burnhearts bottle list page (2016 copyright, homepage says list changed); Sanford menu labeled a sample; Blu PDF filename "fall".
- Closures in January: Odd Duck closed Jan 1-4 (reopens Jan 5); Bacchus, Pasta Tree, Sanford closed New Year's Day; Lakefront "Friday 1/1 CLOSED"; Schlitz Audubon closed Jan 1. No permanent closures found.
- Address corrections/notes: aya is 700 E. Kilbourn Ave, Suite #100, 53202 (packet had none); Schlitz Audubon prints Milwaukee 53217 (packet said Bayside); MOTOR's own page says 401 W. Canal St (museum page 400); Meta House page shows two different addresses; Goodkind prints "Bay View, Wisconsin".
- Hours conflicts (minor): Central Standard homepage "Fri-Sat 11:00am to 1:00pm" (typo for 1am); Third Coast 4:00 vs 5:00 opening; Zarletti 4:45 vs 5:00; Movida structured data vs visible hours.
- Boone & Crockett: no Dry January special on its site; its /menu "Mocktails & N/A" heading renders empty while /mocktails has the full list.
- Meta House page names 23 partners but no year, dates or drinks; Odd Duck, Sanford and Third Coast menus show NA sections but no Dry January special.
- Onesto Mocktail Dinner: date confirmed on two organizer pages; price must be pulled from OpenTable by hand.
