#!/usr/bin/env python3
"""Editorial triage of candidates.json -> proposed listings for verification.

PROPOSE: id -> (section, merged alternate ids...)   excluded ids get a reason.
Anything not listed in PROPOSE or EXCLUDE is reported so nothing falls through silently.
Writes proposed.json, excluded.json, verification-packet.json (pointers only, no proposed values).
"""
import json, pathlib, datetime

ROOT = pathlib.Path(__file__).resolve().parents[1]
cands = {r["id"]: r for r in json.load(open(ROOT / "candidates.json"))}

# section ids: parties | upscale | dinners | entertainment | budget | family | unique | plunge | brunch | nyd | weekend | practical
P = {}
def propose(section, *ids):
    P[ids[0]] = {"section": section, "merge": list(ids[1:])}

X = {}
def exclude(reason, *ids):
    for i in ids: X[i] = reason

# ---------------- NYE parties & upscale ----------------
propose("upscale", "new-year-s-eve-in-blu-2026-12-31")
propose("parties", "new-year-s-eve-at-the-bar-2026-12-31")
propose("upscale", "gatsby-nye-at-the-bradley-symphony-center-2026-12-31", "gatsby-nye-at-the-bradley-symphony-center-milwaukee-jazz-orchestra-djs-benefits-")
propose("parties", "new-year-s-eve-bond-ball-at-safehouse-2026-12-31", "new-year-s-eve-party-at-safehouse-masquerade-bond-ball-2026-12-31")
propose("parties", "new-year-s-eve-at-the-vig-2026-12-31")
propose("budget", "harlem-nights-in-bronzeville-a-new-year-s-eve-experience-2026-12-31-2", "harlem-nights-in-bronzeville-a-new-year-s-eve-experience-2026-12-31")
propose("parties", "ring-in-2027-new-year-s-eve-party-for-adults-ages-45-epic-events-by-holly-2026-1", "epic-events-by-holly-s-new-year-s-eve-party-ages-45-2026-12-31")
propose("parties", "annual-new-year-s-gala-2026-2026-12-31")
propose("parties", "nye-rock-n-roll-dance-party-with-the-do-wa-wa-2026-12-31")
propose("parties", "the-seafood-shack-southside-new-year-eve-event-2026-12-31")
propose("parties", "roll-in-the-new-year-at-mana-tap-2026-12-31")
propose("parties", "new-years-eve-toast-around-the-world-2026-12-31")
propose("parties", "brass-monkey-new-year-s-eve-masquerade-ball-2026-12-31", "masquerade-ball-new-year-s-eve-party-2026-12-31")
propose("parties", "new-year-s-eve-gala-at-american-legion-post-449-2026-12-31")
propose("budget", "paulie-s-pub-eatery-early-shift-new-year-s-eve-with-brett-the-dandy-s-2026-12-31")
propose("parties", "manhattan-meets-milwaukee-new-year-s-eve-open-bar-2026-12-31")
propose("parties", "leather-lace-nye-party-2026-12-31", "leather-lace-nye-party-live-band-dj-2026-12-31", "leather-and-lace-new-year-s-eve-party-2026-12-31")
propose("parties", "the-nye-boiler-room-afterparty-2027-01-01")
propose("budget", "nye-at-high-dive-w-3manydjs-asher-gray-greyhound-richard-galling-2026-12-31", "nye-at-high-dive-with-the-3manydjs-crew-asher-gray-greyhound-richard-galling-clu")
propose("parties", "mad-planet-new-year-s-eve-bash-2026-12-31", "mad-planet-new-year-s-eve-bash-with-dj-don-black-2026-12-31")
propose("parties", "the-glitter-ball-2026-12-31", "the-glitter-ball-2026-12-31-2")
propose("budget", "new-year-s-eve-party-2026-12-31")  # Woody's
propose("unique", "last-call-new-year-s-eve-at-5-points-art-gallery-2026-12-31")
propose("upscale", "new-year-s-eve-at-bryant-s-2026-12-31")
propose("budget", "upper-bar-new-year-s-eve-party-2026-12-31")
propose("parties", "nye-2027-at-mcgillycuddy-s-2026-12-31")
propose("budget", "nye-karaoke-at-mo-s-irish-pub-downtown-2026-12-31")
propose("parties", "milwaukee-new-year-s-eve-bar-crawl-2027-pubcrawls-com-2026-12-31")
propose("parties", "new-years-eve-milwaukee-nye-bar-crawl-all-access-party-pass-10-venues-nasstive-2")
propose("unique", "roll-into-2027-nye-ball-drop-bash-and-daytime-sessions-2026-12-31")
propose("unique", "pop-a-cork-pop-off-nye-private-karaoke-suites-2026-12-31")
propose("unique", "new-year-s-eve-at-dave-buster-s-late-night-celebration-2026-12-31", "new-year-s-eve-late-night-celebration-at-dave-buster-s-2026-12-31")
propose("nyd", "sweat-the-regret-2027-new-year-s-weekend-sauna-party-2027-01-01")
propose("unique", "nye-34-hours-of-nonstop-fun-3-am-pasta-bar-late-night-feast-2026-12-31")
propose("upscale", "the-outsider-turns-into-studio-87-for-nye-live-music-by-ring-of-music-2026-12-31")
propose("upscale", "let-s-go-dancing-nye-on-the-21st-floor-city-lights-at-the-vue-rooftop-ballroom-2")
propose("upscale", "heaven-hell-black-sabbath-dio-tribute-potawatomi-nye-free-show-2026-12-31", "potawatomi-nye-dj-sets-dj-bizzon-bar-360-dj-whyte-nite-the-annex-sportsbook-dj-g")
exclude("Superseded: Gatsby NYE appears to have moved to the Bradley Symphony Center; Trade Hotel listing not confirmed for 2026", "gatsby-mke-new-year-s-eve-dinner-and-party-trade-hotel-listing-2026-12-31")
exclude("Bar crawl with every venue still 'TBA' two days out; cannot describe what a ticket buys", "milwaukee-new-year-s-eve-bar-crawl-2027-the-countdown-crawl-2026-12-31")
exclude("Third-party promoter reselling cover waivers at Mo's; Mo's own karaoke event is listed instead", "mo-s-irish-pub-milwaukee-nye-party-2027-midnight-kiss-2026-12-31")
exclude("Not re-announced for 2026 anywhere; 2025 edition only (unverified recurring event)", "la-merenda-new-year-s-celebration-at-engine-company-no-3-unconfirmed-for-2026-20")
exclude("Duplicate of the Argo Daft Disko entertainment record", "daft-disko-new-year-s-eve-2026-12-31")
exclude("No price, time or details; minor suburban afternoon listing", "nye-funday-bash-at-schmidty-s-with-the-american-graffiti-band-2026-12-31")
exclude("Teaser post only: no time, cover or performers", "nye-at-d-i-x-2026-12-31")
exclude("Recurring weekly show that happens to fall on Jan 1; not a New Year's event", "theme-queens-drag-show-new-year-s-day-edition-2027-01-01")
exclude("Generic 'call to inquire' promo with no details", "new-year-s-eve-at-trinity-three-irish-pubs-2026-12-31")
exclude("Closes at 10 p.m. per source; no countdown on site and details unclear", "new-year-s-eve-celebration-at-mo-s-irish-pub-wauwatosa-2026-12-31")
exclude("No details beyond a date", "new-year-s-eve-celebration-at-monarch-lounge-2026-12-31", "new-year-s-eve-celebration-at-on-tap-2026-12-31", "new-year-s-eve-dance-party-cosmic-social-club-2026-12-31")

# ---------------- NYE dinners ----------------
for i in ["new-year-s-eve-three-course-menu-at-bacchus-2026-12-31", "new-year-s-eve-three-course-menu-at-lake-park-bistro-2026-12-31", "new-year-s-eve-three-course-dinner-at-harbor-house-2026-12-31", "new-year-s-eve-four-course-dining-experience-at-ristorante-bartolotta-2026-12-31", "new-year-s-eve-three-course-menu-at-the-commodore-2026-12-31", "new-year-s-eve-four-course-dinner-at-lupi-iris-2026-12-31", "new-year-s-eve-dinner-in-the-studio-2026-12-31", "new-year-s-eve-omakase-at-the-dark-room-2026-12-31", "new-year-s-eve-three-course-prix-fixe-at-il-ponte-2026-12-31", "bonne-annee-2027-prix-fixe-at-le-reve-2026-12-31", "new-year-s-eve-three-course-dinner-at-aya-2026-12-31", "new-year-s-eve-six-course-tasting-menu-at-birch-2026-12-31", "holiday-five-course-prix-fixe-at-esterev-dec-30-jan-2-2026-12-31", "new-year-s-eve-prix-fixe-at-il-cervo-deer-district-fireworks-view-2026-12-31", "new-year-s-eve-five-course-prix-fixe-at-sanford-2026-12-31", "new-year-s-eve-three-course-prix-fixe-at-saffron-2026-12-31", "new-year-s-eve-portugal-inspired-a-la-carte-menu-at-amilinda-2026-12-31", "new-year-s-eve-unlimited-tapas-dinner-at-movida-2026-12-31", "new-year-s-eve-four-course-prix-fixe-at-braise-2026-12-31", "new-year-s-eve-4-course-dinner-at-the-diplomat-2026-12-31", "a-gatsby-new-year-s-eve-at-shakers-cigar-bar-prix-fixe-champagne-tables-2026-12-", "new-year-s-eve-four-course-dinner-at-moxie-food-drink-2026-12-31", "new-year-s-eve-at-the-pasta-tree-a-la-carte-specials-2026-12-31", "new-year-s-eve-buffet-at-avli-2026-12-31", "new-year-s-eve-specials-at-the-bridgewater-modern-grill-2026-12-31", "new-year-s-eve-specials-at-the-edison-2026-12-31", "new-year-s-eve-specials-at-onesto-2026-12-31", "new-year-s-eve-25-smoked-turkey-dinner-at-the-smoke-shack-2026-12-31", "new-year-s-eve-at-five-o-clock-steakhouse-confirmed-hours-live-jazz-no-special-m", "new-year-s-eve-dinner-at-nadi-plates-2026-12-31"]:
    propose("dinners", i)
propose("dinners", "new-year-s-eve-five-course-menu-at-cassis-2026-12-31", "new-year-s-eve-late-night-bar-menu-2026-12-31")
propose("dinners", "new-year-s-eve-a-la-carte-supper-club-dinner-at-joey-gerard-s-2026-12-31", "new-year-s-eve-dinner-chef-connor-mcneil-2026-12-31")
propose("dinners", "new-year-s-eve-a-la-carte-dinner-at-mr-b-s-brookfield-2026-12-31", "new-year-s-eve-a-la-carte-specials-2026-12-31")
propose("dinners", "new-year-s-eve-specials-at-mr-b-s-mequon-2026-12-31")
propose("dinners", "one-last-indulgence-2026-new-year-s-eve-wine-dinner-at-tofte-s-table-2026-12-31", "new-year-s-eve-wine-dinner-2026-12-31")
propose("dinners", "new-year-s-eve-at-relish-supper-club-2026-12-31", "new-year-s-day-dinner-hours-2027-01-01")
propose("dinners", "new-year-s-eve-bar-open-until-1-am-2026-12-31")  # Mason Street Grill
propose("dinners", "new-year-s-eve-four-course-dinner-with-elvis-2026-12-31")
exclude("Restaurant page says 'Menu and Hours to Come'; nothing to publish", "new-year-s-eve-at-high-stakes-by-bartolotta-menu-and-hours-tba-2026-12-31")
exclude("Teaser only; menu and price unknown", "new-year-s-eve-celebration-at-morel-details-tbd-2026-12-31")
exclude("No official URL and third-party only", "new-year-s-eve-at-the-inn-2026-12-31", "new-year-s-smokin-eve-gala-2026-12-31", "new-year-s-eve-at-travieso-latin-fusion-the-clarke-hotel-2026-12-31")

# ---------------- entertainment & sports ----------------
exclude("Dec 29 (today); outside the Dec 30-Jan 3 window", "salute-to-vienna-new-year-s-concert-milwaukee-symphony-orchestra-strauss-symphon", "kwik-trip-holiday-face-off-presented-by-toyota-college-hockey-semifinal-doublehe")
propose("entertainment", "kwik-trip-holiday-face-off-presented-by-toyota-third-place-game-championship-gam")
propose("entertainment", "milwaukee-admirals-vs-chicago-wolves-princess-night-potawatomi-cowbell-giveaway-")
propose("entertainment", "doss-with-digital-maddie-mowiah-nicci-2026-12-30")
propose("entertainment", "spafford-new-year-s-at-the-vivarium-nye-3-sets-of-spafford-2026-12-31", "spafford-new-year-s-at-the-vivarium-night-2-with-hot-like-mars-2026-12-30")
propose("entertainment", "seven-lions-stellar-spark-new-year-s-eve-with-andrew-bayer-rad-cat-nate-derus-20")
propose("entertainment", "heated-rivalrave-new-year-s-eve-club-90-s-presents-2026-12-31")
propose("family", "harlem-globetrotters-rivalry-tour-noon-game-2026-12-31")
propose("family", "milwaukee-wave-vs-san-diego-sockers-masl-indoor-soccer-2026-12-31", "new-year-s-eve-with-the-milwaukee-wave-vs-san-diego-sockers-2026-12-31")
propose("entertainment", "greg-warren-impulse-buy-comedy-tour-nye-two-shows-2026-12-31", "greg-warren-impulse-buy-comedy-tour-new-year-s-day-2027-01-01", "greg-warren-impulse-buy-comedy-tour-saturday-two-shows-2027-01-02", "greg-warren-impulse-buy-comedy-tour-nye-and-nyd-shows-2026-12-31")
propose("entertainment", "new-year-s-eve-with-carmen-morales-2026-12-31", "carmen-morales-2027-01-02")
propose("entertainment", "comedysportz-new-year-s-eve-match-early-bird-8-pm-sold-out-10-30-pm-match-availa")
propose("entertainment", "when-harry-met-sally-1989-season-s-screenings-nye-2026-12-31", "phantom-thread-2017-season-s-screenings-2026-12-31")
propose("weekend", "severin-new-year-s-takeover-night-one-devil-fish-cruel-jaws-shark-night-double-f", "severin-new-year-s-takeover-night-two-the-crippled-masters-the-dragon-lives-agai")
propose("budget", "nye-2027-blacklight-glow-party-ft-goth-barge-subspace-catgoat-dj-saling3r-dj-fer", "nye-2027-blacklight-glow-party-goth-barge-subspace-2026-12-31")
propose("entertainment", "transport-dreamscape-nye-2026-12-31")
propose("nyd", "uranium-club-with-hair-skin-cone-earth-2027-01-01")
propose("weekend", "primitive-broadcast-service-with-or-does-it-explode-resurrectionists-2027-01-02")
propose("weekend", "offtide-with-gun-metal-grey-safekeeping-hiking-journal-2027-01-03")
propose("weekend", "candy-cigarette-with-fakeout-nothing-of-consequence-2027-01-02")
propose("entertainment", "jp-coletta-s-rock-n-roll-piano-man-milwaukee-rep-final-week-of-run-2026-12-31")
propose("entertainment", "miramar-nye-ft-artifakts-okayjake-shanghai-doom-more-ab-baby-drew-birch-koobz-fo")
propose("entertainment", "la-gozadera-social-mke-new-year-s-eve-at-the-cooperage-latin-social-dance-2026-1")
propose("entertainment", "rightwards-mural-hall-tiny-vamp-chapped-lips-hi-score-nye-five-band-bill-2026-12")
propose("weekend", "brew-city-boogie-bash-disco-party-dj-don-black-paul-h-tjk-2027-01-02")
propose("entertainment", "noche-latina-nye-2027-winter-wonderland-2026-12-31")
propose("entertainment", "daft-disko-nye-2027-french-house-disco-party-2026-12-31")
propose("budget", "irish-new-year-s-eve-with-paddygrass-toast-at-6-pm-irish-midnight-2026-12-31", "irish-new-year-s-eve-with-paddygrass-6-p-m-toast-2026-12-31", "new-year-s-eve-day-hours-all-three-brewpubs-2027-01-01")
propose("nyd", "new-year-s-party-at-club-timbuktu-new-year-s-day-night-2027-01-01")
propose("nyd", "milwaukee-bucks-vs-philadelphia-76ers-new-year-s-day-2027-01-01", "milwaukee-bucks-vs-philadelphia-76ers-2027-01-01")
propose("weekend", "milwaukee-bucks-vs-charlotte-hornets-2027-01-03")
propose("weekend", "milwaukee-admirals-vs-grand-rapids-griffins-winter-hat-giveaway-pat-mccurdy-perf", "milwaukee-admirals-vs-grand-rapids-griffins-2027-01-02")
propose("weekend", "marquette-women-s-basketball-vs-seton-hall-2027-01-03")
propose("weekend", "deer-district-prep-showcase-high-school-boys-basketball-6-games-2027-01-02")
exclude("Sold out pre-sale-only event", "la-fete-joyeuses-nye-with-professor-pinkerton-s-irrelevant-orchestra-sold-out-20")
exclude("Low-priority regular Saturday show", "comedysportz-saturday-matches-7-30-pm-and-10-00-pm-first-of-2027-2027-01-02")

# ---------------- free / family / Noon Year's ----------------
propose("family", "new-year-s-eve-at-noon-beach-ball-dance-bash-2026-12-31", "betty-brinn-children-s-museum-closed-jan-1-per-nsfa-nye-at-noon-dec-31-2027-01-0")
propose("budget", "deer-district-new-year-s-eve-fireworks-cheer-district-finale-2026-12-31", "cheer-district-holiday-lights-city-christmas-tree-30-lit-trees-2026-11-20")
propose("family", "wild-lights-zoo-year-s-eve-2026-12-31", "wild-lights-regular-nights-dec-26-30-lead-in-2026-12-26", "wild-lights-at-the-milwaukee-county-zoo-ended-dec-31-2026-not-operating-jan-1-3-")
propose("family", "frosty-free-week-free-daytime-zoo-admission-2026-12-26")
propose("family", "swedish-new-year-2026-12-31")
propose("family", "kid-boogie-down-noon-year-s-eve-dance-party-2026-12-31")
propose("family", "new-year-s-eve-pajama-party-noon-balloon-drop-2026-12-31")
propose("family", "noon-year-s-eve-balloon-drop-jordaan-room-2026-12-31")
propose("family", "new-year-s-eve-for-kids-countdown-with-greece-2026-12-31")
propose("family", "british-new-year-countdown-at-6-p-m-2026-12-31")
propose("budget", "new-year-s-eve-at-the-hoan-presented-by-miller-lite-bridge-light-countdowns-2026", "holiday-lites-on-the-hoan-free-shows-dec-30-lead-in-2026-12-23")
propose("budget", "2nd-annual-new-year-s-eve-sobriety-pow-wow-2026-12-31")
propose("budget", "new-year-s-eve-mass-5-15-p-m-and-new-year-s-day-mass-9-a-m-2026-12-31")
propose("family", "winter-walk-at-wehr-2026-12-31")
propose("nyd", "milwaukee-holiday-lights-festival-final-nights-through-jan-1-2026-11-19", "milwaukee-holiday-lights-festival-final-night-fri-jan-1-2027-2027-01-01", "ornament-trail-milwaukee-holiday-lights-festival-through-jan-17-2027-2027-01-01")
propose("nyd", "slice-of-ice-outdoor-skating-holiday-hours-2026-12-26", "slice-of-ice-at-red-arrow-park-2027-01-01")
propose("nyd", "pettit-national-ice-center-public-skating-olympic-oval-2027-01-01", "public-skating-on-the-olympic-oval-dec-30-and-dec-31-2026-12-30")
propose("nyd", "mitchell-park-domes-holiday-show-through-jan-3-2026-11-21", "mitchell-park-domes-holiday-floral-show-season-of-the-bells-final-days-jan-1-3-2")
propose("nyd", "milwaukee-public-museum-final-days-open-dec-31-and-jan-1-last-day-jan-3-2027-202", "milwaukee-public-museum-final-weekend-at-wells-street-open-jan-1-last-day-sun-ja")
propose("family", "milwaukee-art-museum-open-dec-31-10-3-closed-jan-1-2026-12-31", "milwaukee-art-museum-closed-new-year-s-day-2027-01-01")
propose("nyd", "discovery-world-holiday-break-hours-dec-28-jan-3-2026-12-28", "discovery-world-open-jan-1-3-holiday-break-hours-2027-01-01")
propose("budget", "pulaski-indoor-pool-open-swim-3-december-special-2026-12-30")
propose("family", "paint-a-fairy-door-enchanted-woodland-free-drop-in-dec-30-2026-12-30")
propose("family", "noon-year-s-eve-party-dec-30-balloon-drop-2026-12-30", "noon-year-s-eve-party-library-2026-12-30")
propose("family", "noon-year-s-eve-dec-30-countdown-at-11-55-2026-12-30", "noon-year-s-eve-library-countdown-2026-12-30")
propose("family", "noon-year-s-eve-eve-dec-30-2026-12-30")
propose("family", "noon-year-s-eve-eve-dec-30-ages-5-and-under-2026-12-30")
propose("family", "family-new-year-s-eve-games-2027-crafts-special-countdown-2026-12-31")
propose("family", "noon-year-s-eve-run-free-kiddos-1k-noon-ball-drop-2026-12-31", "noon-year-s-eve-5k-run-ruck-1-5-mile-walk-kiddos-1k-and-noon-ball-drop-2026-12-3")
propose("unique", "run-into-the-new-year-5k-10k-2026-12-31")
propose("nyd", "cool-fool-kite-snow-carving-festival-new-year-s-day-2027-01-01", "cool-fool-kite-snow-carving-festival-40th-annual-2027-01-01")
exclude("Hours unconfirmed by the museum; needs a phone check", "harley-davidson-museum-open-daily-10-5-holiday-hours-unconfirmed-2026-12-31", "harley-davidson-museum-jan-1-hours-unconfirmed-2027-01-01")
exclude("Craft table only, not a New Year's event", "new-year-s-eve-craft-drop-in-while-supplies-last-2026-12-31")
exclude("Covered in the practical/transport section", "free-mcts-bus-rides-on-new-year-s-eve-molson-coors-2026-12-31")

# ---------------- New Year's Day / weekend ----------------
propose("plunge", "milwaukee-polar-bear-plunge-new-year-s-day-dip-2027-01-01")
propose("plunge", "gentlemen-of-shorewood-polar-plunge-shorewood-chili-cookoff-2027-01-01", "shorewood-polar-plunge-and-chili-cook-off-2027-01-01", "new-year-s-day-kitchen-hours-shorewood-chili-cookoff-aggregator-only-2027-01-01")
propose("plunge", "kenosha-polar-bear-swim-diver-dan-s-2027-01-01", "kenosha-january-1st-polar-plunge-2027-01-01")
propose("plunge", "racine-dash-and-splash-5k-north-beach-polar-plunge-2027-01-01", "racine-splash-and-dash-new-year-s-day-plunge-optional-5k-2027-01-01")
propose("plunge", "highwater-polar-plunge-benefits-ms-just-keep-moving-2027-01-01", "highwater-new-year-s-day-polar-plunge-2027-01-01")
for i in ["first-day-hikes-havenwoods-state-forest-two-guided-hikes-2027-01-01", "first-day-hike-kettle-moraine-state-forest-lapham-peak-unit-2027-01-01", "first-day-hike-kettle-moraine-state-forest-southern-unit-self-guided-2027-01-01", "first-day-hike-kettle-moraine-state-forest-pike-lake-unit-2027-01-01", "first-day-hike-harrington-beach-state-park-2027-01-01", "first-day-hike-richard-bong-state-recreation-area-2027-01-01", "riveredge-nature-center-new-year-s-day-excursion-luncheon-ozaukee-washington-bir", "wilson-ice-arena-holiday-public-skate-2027-01-01", "crystal-ridge-formerly-the-rock-snowpark-ski-snowboard-snow-tubing-2027-01-01"]:
    propose("nyd", i)
propose("nyd", "little-switzerland-ski-area-holiday-week-hours-2027-01-01", "new-year-s-eve-party-tinker-boys-torchlight-parade-and-fireworks-2026-12-31")
propose("nyd", "alpine-valley-resort-holiday-hours-2027-01-01", "new-year-s-eve-live-music-the-cheap-shots-and-carmyn-free-2026-12-31")
propose("weekend", "schlitz-audubon-nature-center-closed-jan-1-open-jan-2-3-winter-sound-waves-conce")
propose("weekend", "milwaukee-county-zoo-closed-jan-1-family-free-day-sat-jan-2-wild-lights-ended-de")
propose("nyd", "country-christmas-drive-through-light-display-final-nights-fri-jan-1-and-sat-jan", "country-christmas-drive-through-light-show-final-nights-2026-12-31")
propose("family", "east-troy-new-year-s-eve-ball-drop-kid-drop-8-pm-midnight-party-2026-12-31")
exclude("Outside the ~45-minute radius", "sheboygan-polar-bear-club-new-year-s-day-plunge-2027-01-01", "first-day-hike-kohler-andrae-state-park-2027-01-01", "first-day-hike-kettle-moraine-state-forest-northern-unit-mauthe-lake-2027-01-01", "first-day-hike-horicon-marsh-state-wildlife-area-winter-bird-walk-2027-01-01", "dip-for-dave-benefits-kisses-from-friends-2027-01-01", "williams-bay-community-plunge-2027-01-01", "enchanted-forest-a-magical-new-year-s-eve-at-maxwell-mansion-2026-12-31", "new-year-s-eve-dining-and-parties-at-grand-geneva-resort-spa-2026-12-31", "lake-lawn-resort-new-year-s-eve-midnight-at-the-lake-package-full-party-experien", "the-abbey-resort-new-year-s-eve-gala-celebration-package-and-abbeywood-family-pa", "noon-year-s-eve-party-at-lakeland-park-2026-12-31", "geneva-lake-new-year-s-day-plunges-dip-for-dave-boat-house-and-williams-bay-comm", "sunburst-winter-sports-park-snow-tubing-and-skiing-2027-01-01", "new-year-s-eve-fireworks-2026-12-31", "last-call-for-2026-beek-s-nye-bash-2026-12-31")
exclude("No official source; third-party listing only", "port-washington-polar-bear-plunge-2027-01-01", "foolery-s-new-year-s-polar-plunge-2027-01-01", "foolery-s-new-year-s-polar-plunge-2027-01-01-2")
exclude("Weather-dependent natural ice; county says rinks need 6 inches of ice and the lake outlook is warm", "milwaukee-county-parks-natural-ice-rinks-and-sledding-hills-conditions-permittin")
exclude("Closure or non-event record used only for the FAQ, not a listing", "urban-ecology-center-all-branches-closed-dec-31-and-jan-1-open-sat-jan-2-9-3-202", "wehr-nature-center-whitnall-park-jan-3-programs-visitor-center-closed-dec-31-202", "grohmann-museum-msoe-closed-dec-24-jan-1-reopens-sat-jan-2-2027-01-02", "jewish-museum-milwaukee-closed-fri-jan-1-sun-jan-3-12-4-2027-01-03", "haggerty-museum-of-art-marquette-closed-dec-20-2026-jan-3-2027-2027-01-01", "villa-terrace-decorative-arts-museum-closed-new-years-weekend-2027-01-01", "charles-allis-art-museum-closed-nye-nyd-sat-jan-2-docent-tours-2027-01-02", "milwaukee-public-library-all-locations-closed-dec-31-through-jan-3-2027-01-01", "driftwood-sauna-club-temporarily-closed-fire-2027-01-01", "marquette-men-s-basketball-no-home-game-jan-1-3-at-creighton-dec-31-home-vs-prov", "uw-milwaukee-panthers-men-s-basketball-no-home-game-jan-1-3-at-detroit-mercy-dec", "green-bay-packers-no-game-jan-1-3-monday-night-football-vs-houston-texans-at-lam", "college-football-playoff-quarterfinals-on-new-year-s-day-tv-cotton-bowl-peach-bo", "wisconsin-badgers-in-the-citrus-bowl-vs-oklahoma-tv-sat-jan-2-11-00-am-ct-abc-20")
exclude("Unconfirmed for 2027 / no official posting", "pabst-mansion-jan-1-status-unconfirmed-2027-01-01", "molson-coors-miller-brewery-tour-and-best-place-at-the-historic-pabst-brewery-cl", "bayshore-mayfair-brookfield-square-new-year-s-day-hours-not-confirmed-2027-01-01", "milwaukee-recreation-yoga-fest-2027-new-year-s-day-date-tba-2027-01-01", "everyday-bliss-new-year-s-day-candlelight-yoga-sankalpa-annual-2027-unconfirmed-", "awell-infrared-sauna-and-cold-plunge-third-ward-jan-1-hours-unconfirmed-2027-01-", "holiday-mile-a-national-tradition-racine-jan-1-2027-2027-01-01", "boerner-botanical-gardens-winter-wonders-not-found-for-2026-27")
exclude("Ended before the New Year's window", "candy-cane-lane-west-allis-ended-dec-25-2026-2026-12-25", "enchantment-in-the-park-west-bend-ended-dec-24-2026-2026-12-24", "christmas-in-the-ward-historic-third-ward-one-night-dec-4-2026-ended-2026-12-04")

# ---------------- New Year's Day brunch & food ----------------
propose("brunch", "new-years-brunch-manhattan-meets-milwaukee-the-morning-after-2027-01-01")
propose("brunch", "new-year-s-day-brunch-at-the-studio-kitchen-cocktails-2027-01-01")
propose("nyd", "nye-encore-2027-01-01")
propose("brunch", "new-year-s-day-brunch-buffet-2027-01-01")
propose("brunch", "new-year-s-day-brunch-regular-greek-brunch-menu-2027-01-01")
propose("brunch", "new-year-s-day-extended-brunch-2027-01-01", "new-year-s-day-brunch-2027-01-01-2")
propose("brunch", "new-year-s-day-brunch-2027-01-01")  # LuLu
propose("brunch", "new-year-s-day-all-day-brunch-2027-01-01")
propose("brunch", "new-year-s-day-pajama-brunch-2027-01-01")
propose("brunch", "open-new-year-s-eve-and-new-year-s-day-2027-01-01")  # Comet
propose("brunch", "new-year-s-day-hours-2027-01-01")  # Cafe at the Plaza
propose("brunch", "new-year-s-day-hours-2027-01-01-2")  # OPH Brookfield
propose("brunch", "open-new-year-s-day-2027-01-01")  # Breakfast Place
propose("brunch", "new-year-s-day-brunch-with-bottomless-mimosas-bloody-marys-walker-s-point-pub-cr")
propose("budget", "new-year-s-eve-party-regular-nyd-hours-2027-01-01")  # Blue Hour Coffee NYE party
exclude("Regular hours only; holiday not addressed by the restaurant (cannot be presented as confirmed holiday hours)", "new-year-s-eve-regular-thursday-late-hours-2026-12-31", "new-year-s-eve-late-delivery-regular-hours-2026-12-31", "new-year-s-eve-regular-thursday-hours-2026-12-31", "new-year-s-eve-regular-hours-2027-01-01", "new-year-s-day-regular-friday-hours-holiday-not-addressed-2027-01-01", "new-year-s-day-regular-hours-holiday-not-addressed-2027-01-01", "new-year-s-day-regular-friday-hours-holiday-not-addressed-2027-01-01-2", "new-year-s-day-aggregator-kitchen-11-3-bar-11-midnight-2027-01-01", "open-new-year-s-eve-day-aggregator-hours-missing-2027-01-01", "new-year-s-day-regular-friday-hours-historically-open-nyd-2027-01-01", "new-year-s-day-regular-hours-holiday-not-addressed-2027-01-01-2", "new-year-s-day-regular-hours-only-christmas-closure-posted-2027-01-01", "new-year-s-day-dim-sum-brunch-tradition-2027-not-posted-2027-01-01", "weekend-bottomless-brunch-not-scheduled-fri-jan-1-per-regular-hours-2027-01-01", "new-year-s-day-taproom-hours-unverified-2027-01-01", "closed-new-year-s-day-aggregator-market-site-silent-2027-01-01")
exclude("Confirmed closed Jan 1 (kept for the FAQ)", "closed-new-year-s-day-2027-01-01", "closed-for-winter-break-dec-25-jan-1-2027-01-01", "closed-new-year-s-day-2027-01-01-2", "closed-new-year-s-day-2027-01-01-3")
exclude("Chain restaurant open regular-style hours; not a New Year's offering", "new-year-s-eve-day-hours-2027-01-01")

# ---------------- suburbs ----------------
for i in ["new-year-s-eve-masquerade-ball-2026-12-31", "a-rock-n-roll-tribute-from-elvis-to-the-beatles-featuring-the-neverly-brothers-2", "new-year-s-eve-at-house-of-guinness-2026-12-31", "one-more-spin-a-new-year-s-eve-experience-2026-12-31", "rustbucket-new-year-s-eve-at-maddy-s-2026-12-31", "casino-royale-new-year-s-eve-gala-2026-12-31", "new-year-s-eve-masquerade-party-2026-12-31"]:
    propose("parties", i)
exclude("Regular hours, closes 3 p.m.; no event", "new-year-s-eve-hours-no-special-event-2026-12-31")

# ---------------- practical ----------------
for r in cands.values():
    if r.get("_kind") == "practical":
        propose("practical", r["id"])

# ---------------- reconcile ----------------
all_ids = set(cands)
covered = set(P) | {m for v in P.values() for m in v["merge"]} | set(X)
missing = sorted(all_ids - covered)
bogus = sorted(covered - all_ids)
if bogus:
    print("!! ids not in candidates:", *bogus, sep="\n  ")
if missing:
    print("!! not triaged:", *missing, sep="\n  ")

proposed = []
for pid, v in P.items():
    r = dict(cands[pid]); r["section"] = v["section"]; r["merged_from"] = v["merge"]
    r["merged_records"] = [cands[m] for m in v["merge"] if m in cands]
    proposed.append(r)
json.dump(proposed, open(ROOT / "proposed.json", "w"), indent=1, ensure_ascii=False)
json.dump([{"id": i, "name": cands[i].get("name"), "venue": cands[i].get("venue"), "date": cands[i].get("date") or cands[i].get("date_range"), "source_file": cands[i]["_source_file"], "reason": why} for i, why in X.items() if i in cands], open(ROOT / "excluded-at-triage.json", "w"), indent=1, ensure_ascii=False)

# Verification packet: identity + pointers only. No proposed times, prices, inclusions or statuses.
packet = []
for r in proposed:
    pointers = []
    for rec in [r] + r["merged_records"]:
        for k in ("official_url", "ticket_url", "reservation_url", "menu_url"):
            u = rec.get(k)
            if u and u not in pointers: pointers.append(u)
    packet.append({
        "id": r["id"], "name": r.get("name"), "venue": r.get("venue"), "city": r.get("city"),
        "intended_date": r.get("date") or r.get("date_range"), "kind": r.get("_kind"), "section": r["section"],
        "starting_urls": pointers,
    })
json.dump(packet, open(ROOT / "verification-packet.json", "w"), indent=1, ensure_ascii=False)
print(f"proposed {len(proposed)} (from {len(P)} primaries + {sum(len(v['merge']) for v in P.values())} merged); excluded {len(X)}; packet {len(packet)} items; generated {datetime.datetime.now().astimezone().isoformat(timespec='minutes')}")
