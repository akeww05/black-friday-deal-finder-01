# Dossier — Friday Finds (black-friday-deal-finder-01)

Entry: a static Black Friday deal-finder site, `app/`, with its deals in
`app/data.js`, 4 screenshots in `screenshots/`, and `dossier.json` written by
`main.ts` from the vendored make.fun library.

## Deals: 58, checked 27 November 2026

All prices were checked on Friday 27 November 2026 (Black Friday), 14:45 UTC
(21:45 WIB). Every deal carries the product, store, category, sale price,
usual price, a link to the product at the store, the check time, the source
the price was read in, and a short note.

### By category

| Category | Deals |
| --- | --- |
| Audio | 7 |
| Computing | 8 |
| TVs | 7 |
| Gaming | 4 |
| Smart home | 7 |
| Home & kitchen | 10 |
| Toys & games | 7 |
| Fashion & travel | 5 |
| Phones | 3 |
| **Total** | **58** |

### By store

| Store | Deals |
| --- | --- |
| Amazon | 23 |
| Best Buy | 8 |
| Walmart | 10 |
| Target | 7 |
| Kohl's | 2 |
| HexClad | 2 |
| Away | 2 |
| Newegg | 1 |
| B&H | 1 |
| Dell | 1 |
| Google Store | 1 |
| **Total** | **58** |

(Counts verified by running the data file; see "Verification" below.)

### Discount spread

- 50% off or more ("Real deal — deep cut"): 21 deals, including the
  Rubbermaid set (82% off), Beats Studio Pro (67%), Gourmia air fryer (67%),
  Sony XM5 (58%) and the TCL 65-inch TV (51%).
- 30–49% off ("Real deal — solid saving"): 23 deals, including AirPods Pro 3
  (40%), the Hisense 65-inch TV (43%) and the Breville Barista Express (29% —
  just under the line, so it shows "Worth a look").
- 20–29% off ("Worth a look"): 10 deals.
- Under 20% off ("Small cut — check first"): 4 deals — the MacBook Air M5
  (19%), the DualSense controller (13%), the Meta Quest S3 (17%, plus a $50
  gift card) and the Switch 2 bundle (9%). They stay on the board because
  the products themselves almost never discount, and each note and verdict
  says so plainly instead of dressing them up.

## Sources

Prices were read from, in order of preference:

1. The store's own site, read live on 27 November 2026 — HexClad
   (12-piece set $599 vs $999; 6-piece fry pan set $299 vs $532) and Away
   (Bigger Carry-On $221 vs $295; Softside Bigger Carry-On $147 vs $245).
2. The store's own Black Friday release — Best Buy's corporate release
   (MacBook Air M5, HP OmniBook 5, TCL 65-inch TV, Sony XM5, Insignia
   40-inch TV, Galaxy S26 FE).
3. Deals roundups that showed the price live on 27 November 2026 —
   Benzinga via TradingView, CNN Underscored, WIRED, 9to5Google, USA Today,
   and the Walmart / Amazon / Kohl's / Target Black Friday roundups.

Each deal's `source` field names exactly which one. No product, store, price
or link was invented: anything that could not be verified was left out.
Amazon's own site refused the fetcher with a 403, so Amazon prices come from
the roundups above, which showed them live that day; the Amazon links are
Amazon's own search URLs for the product, the same form the kit starter uses.

## How the "real deal" signal works

The verdict is computed from the discount depth alone, in `app/views.js`:

- 50%+ → "Real deal — deep cut"
- 30–49% → "Real deal — solid saving"
- 20–29% → "Worth a look"
- under 20% → "Small cut — check first"

The deal's own page shows the verdict, the saving in dollars, the source the
price was read in, and a note. The site also warns on every page that Black
Friday prices move during the day and the price at checkout is the price
that counts.

## The site

- `app/index.html` — the shell; loads `style.css` and `main.js` only.
- `app/style.css` — the whole look, system fonts only, no images, no
  network requests.
- `app/main.js` — hash router (`#/` list, `#/deal/<id>` detail) and the
  search / filter / sort wiring.
- `app/views.js` — rendering, the verdict, and the filter/sort logic.
- `app/data.js` — the 58 deals.
- Search matches product name, store and category. Filters: category,
  store, minimum discount (any / 20%+ / 30%+ / 50%+). Sort: biggest % off,
  biggest $ saving, price low-to-high, price high-to-low.

## Screenshots

Four real renders of the site's own code, taken with headless Chromium:

1. `1-list-desktop.jpg` — the full list, desktop 1280×800
2. `2-filtered-desktop.jpg` — the list filtered to 50% off or more, desktop 1280×800
3. `3-deal-desktop.jpg` — one deal's page (AirPods Pro 3), desktop 1280×800
4. `4-list-phone.jpg` — the list at phone size, 390×844

## Verification

- Deal counts above were produced by importing `app/data.js` in Node and
  counting by category and store.
- The site was served locally and opened in headless Chromium at desktop
  (1280×800) and phone (390×844) sizes; search, all three filters and the
  sort were exercised, and the console was checked for errors.
- `node main.ts` was run with `MAKEFUN_OUTPUT_DIR` set, and the produced
  `dossier.json` was checked against the build.
