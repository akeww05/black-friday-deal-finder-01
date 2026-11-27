# Friday Finds — Black Friday deals, checked today

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/akeww05/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01/leaderboard)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/akeww05/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01/leaderboard)

A static deal-finder site of real Black Friday 2026 deals, built for the
make.fun competition "Build the best real Black Friday deal finder".

## What it is

Friday Finds lists 58 real Black Friday deals from 11 stores — Amazon,
Best Buy, Walmart, Target, Kohl's, Newegg, B&H, Dell, HexClad, Away and the
Google Store — across 9 categories: Audio, Computing, TVs, Gaming, Smart
home, Home & kitchen, Toys & games, Fashion & travel, and Phones.

Every deal shows the product, the store, a link to the product at that store,
the sale price, the usual price, the time the price was checked (27 November
2026), the source the price was read in, and a verdict on whether the cut is
really a deal. The list is searchable and filterable by category, store and
discount, and sortable by discount, dollars saved, or price — all of it
working in the browser, with no network requests: the deals live in
`app/data.js`.

## How the "really a deal?" verdict works

The verdict comes only from the size of the cut, so it can never flatter a
shallow markdown:

- **50% off or more** — Real deal, deep cut
- **30–49% off** — Real deal, solid saving
- **20–29% off** — Worth a look (a real discount, but modest)
- **Under 20% off** — Small cut, check before buying

Every price was checked on Friday 27 November 2026 against the source named
on the deal's own page: the store's own site, the store's own Black Friday
release, or a deals roundup that showed the price live that day. Two deals
were verified directly on the store's own site that day: the HexClad 12-piece
set ($599 vs $999) and the Away Bigger Carry-On ($221 vs $295).

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no dependencies. `node main.ts` writes the hand-in to
`/output` (or `$MAKEFUN_OUTPUT_DIR`): `app/`, `screenshots/` and
`dossier.json`.

## Files

- `main.ts` — the hand-in program (Node 22)
- `app/index.html`, `app/style.css`, `app/main.js`, `app/views.js` — the site
- `app/data.js` — the 58 verified deals
- `screenshots/` — 4 real renders of the site (desktop list, filtered list,
  deal page, phone list)
- `DOSSIER.md` — the entry dossier: deal counts, sources, verification
- `vendor/makefun-frontend.ts` — the kit's vendored make.fun library, unchanged
- `LICENSE` — MIT

## License

MIT. See `LICENSE`.
