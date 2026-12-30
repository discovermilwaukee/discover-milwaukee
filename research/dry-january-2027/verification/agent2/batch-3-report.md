# Agent 2 (Menu, Platform and Ticketing Verification) - Batch 3 Report

Verified Wednesday, December 30, 2026, roughly 08:15-08:55 America/Chicago. 45 packet rows, one result object each, in packet order, in `batch-3.json` (validated with `python3 -I -c "import json..."`).

## Result counts

| Result | Count |
|---|---|
| CONFIRMED | 36 |
| PARTIAL | 8 |
| NOT_CONFIRMED | 1 |
| CONTRADICTED | 0 |
| CLOSED | 0 |
| NOT_FOUND | 0 |
| NOT_HAPPENING | 0 |

PARTIAL: Meta House Dry January (undated page, no mechanics), Boone & Crockett "Dry January NA specials" (no special posted), Lost Whale (only a superseded pre-December image menu), The Mothership (no hours, no prices), Morel (NA beer only, no mocktails, no prices), Burnhearts (2016-era site pointing to Untappd), Bacchus (single NA prosecco), Zarletti (menu image dated 4-22-2025).
NOT_CONFIRMED: Agency Cocktail Lounge (no starting URL; no official site or menu found).

## Method

1. Fetched every starting URL with WebFetch (both URLs where two were given), then the business's menu page, hours/contact page and, for events, the ticket page (Eventbrite, Tock, OpenTable experience, Acuity, Etix, Resos).
2. Menu PDFs that WebFetch could not read (Odd Duck, Birch, Third Coast Provisions, Blu, Lobby Lounge, The Bar at Saint Kate, Sanford, Goodkind) were saved by the tool and extracted locally with pypdf in a scratch venv (`python3 -I`). Goodkind's PDF uses a scrambled font encoding, so page 1 was rendered to PNG with macOS `sips` and read visually.
3. Image-only menus (Lost Whale "Recession Menu" JPGs, Zarletti cocktail PNG) were downloaded with curl and read visually; the report notes this on each source.
4. For each NA drink I recorded price, verbatim section label and any ABV statement exactly as printed, and did not infer 0.0% from "NA"/"spirit-free". Bitters and ambiguous ingredients (Giffard Quince, Wölffer rosé, falernum, Kentucky 74) are listed under `possible_alcohol_ingredients`.
5. `offering_contains_alcohol` was set true only where an item presented as NA is printed at 0.5% ABV or more. Three rows trip this solely on threshold-exact "0.5% ABV" listings: Café Benelux and Café Hollander Downer (Athletic Free Wave 0.5%) and Movida (Codorníu Zero 0.5%, Old Milwaukee NA 0.5%). Everything else on those lists is <0.5% or 0.0%. The editor should decide whether exactly-0.5% counts; I followed the brief literally and said so in each row's notes.
6. One WebSearch was used (Agency Cocktail Lounge, which had no starting URL). No bookings, purchases, logins or form submissions were made; Acuity/Resos/Toast pages were read only as public landing pages.

## Tool limitations

- OpenTable (`restref/client` experience page for Onesto's Mocktail Dinner): HTTP 403. Price and availability for the Jan 20 dinner are unknown.
- Tock (Lupi & Iris Spirit-Free Dinner): HTTP 403 twice. Sold-out status unknown.
- Etix (Lakefront tour tickets): timed out / empty twice. January 2027 availability unverified.
- Acuity (`mkewineacademy.as.me/dry-january`): JS shell; only the heading rendered.
- harley-davidson.com MOTOR Bar & Restaurant page: 404. No MOTOR drink menu read.
- dubbeldutchhotel.com and agencymke.com do not resolve; dubbeldutch.com/agency 404.
- Lost Whale and Foundation main menus are images; Foundation's text "menu-mobile" page was used instead. Lost Whale's images were read visually.
- Milwaukee Public Market storefront (JS) not opened; the class list page says the Zero Proof class is Sold Out while the class page shows $59 (list shows $45).
- Instagram/Facebook were not consulted.

## Notable findings for the editor

- **Sold out / limited**: Milwaukee Public Market "Zero Proof, Maximum Flavor" (Jan 20) is marked Sold Out on the class list and has a $45 vs $59 price conflict. Schlitz Audubon Quadrantids night (Jan 3) shows 1-3 tickets left.
- **Closures in early January**: Odd Duck closed Jan 1-4 (reopens Jan 5). Lakefront Brewery, Sanford, Pasta Tree, Bacchus and Schlitz Audubon closed Jan 1.
- **Date conflicts**: Domes 2027 Train Show start printed as both Jan 16 and Jan 17 on the same page.
- **Address corrections**: aya is 700 East Kilbourn Avenue, Suite #100 (packet had none). Agency is 817 N Marshall St per Resos (packet said "817 N Marshall St (Dubbel Dutch hotel)"; Travel Wisconsin lists 817, hotel listings show 817-819). Schlitz Audubon prints "Milwaukee, WI 53217" rather than Bayside.
- **Alcohol in "NA" offerings**: no mocktail was found built with a declared alcoholic ingredient. Threshold-exact 0.5% listings at Benelux, Hollander Downer and Movida are flagged (see Method 5). Goodkind's section is labeled "NO/LOW ABV" without saying which items are low. Lost Whale's "Widow's Wake" lists "Giffard Quince" (could be the liqueur) and Pasta Tree's "MistleToe & Berries" is "topped with Wölffer rosé" without naming the de-alcoholized bottling. Bridgewater's menu itself notes bitters contain trace alcohol.
- **THC/CBD**: Movida's NA section includes a 5mg THC seltzer (`thc_or_cbd: true`). The Bar at Saint Kate has a separate THC/CBD drink page (Green Monke, Hi-Seltzer, Stigma, Senorita) alongside its NA mocktail page. Boone & Crockett (Wynk, Canni) and The Mothership (Mango THC Seltzer) list THC drinks in separate sections; those rows are `thc_or_cbd: false` with notes.
- **Stale menus**: Zarletti's only drink menu image is dated 4-22-2025; Lost Whale's posted menu is the pre-December "Recession Menu" that says the Elf menu returned Nov 27; Saint Kate's beverage PDF is July 2026; Blu's is Fall 2026; Burnhearts' site is copyright 2016 and defers to Untappd. Sanford's drink list is on a PDF labeled a sample menu dated Oct 21, 2026.
- **Dry January specials**: none of the 45 businesses' own pages show a Dry January drink special other than the ticketed events. Boone & Crockett's "Dry January NA drink specials" row is not supported by its site (mocktail menu is year-round). Meta House's page is undated (© 2026) and lists 23 partner names with no drink names or mechanics; of the partners in this batch (Odd Duck, Sanford, Third Coast, Agency, Goodkind) none mention Meta House on their own sites.
- **Hand checks recommended**: Onesto Mocktail Dinner price (OpenTable 880742), Lupi & Iris availability (Tock 632656), Public Market seat count, Lost Whale and Zarletti current NA lists by phone, Agency's Instagram for a menu, PufferFish hours (homepage showed "Today: Closed" on a Wednesday that SinglePlatform lists as open).
