# China in Numbers

[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/PFAN17/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/PFAN17/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**China in Numbers** — China's official statistics for 2024, read at a glance: output, people, prices, trade, regions and incomes, every figure with its source and year.

## What it is

A static, fully offline website built from the National Bureau of Statistics of China's *Statistical Communiqué on the 2024 National Economic and Social Development* (February 28, 2025) and related NBS releases. Five pages, all linked from the navigation:

- **Overview** — 2024 at a glance, GDP 2020–2024 with a year picker, and what makes up GDP
- **Economy** — Output, trade and demand, with working tabs
- **People** — Population 2020–2024, age structure (counts/shares toggle), jobs and incomes
- **Regions** — GDP by region, a sortable and filterable regional table, economic belts, grain
- **Sources** — Where every figure comes from, and how to read the figures

No network requests, no build step, no framework. Charts are hand-drawn SVG.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `buildDossier`.

## Licence

MIT — see [LICENSE](LICENSE).
