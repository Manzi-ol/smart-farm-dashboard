# Smart Farm Dashboard

> Project #83 - [Manzi's 100 GitHub Projects Roadmap](https://github.com/Manzi-ol)

A farm operations dashboard: plot readings for soil moisture, temperature and rainfall, threshold alerts, trends and a small plot registry.

## Features

['Plot cards with moisture, temperature and rainfall', 'Threshold alerts for dry soil, heat and low rainfall', 'SVG moisture trend for each plot', 'Record a new reading and keep a short history', 'Editable plot list persisted in localStorage', 'Farm-wide averages in the header']

## Stack

Next.js 14 (App Router), React 18, plain CSS. All data is local or seeded; no API key is required to run or test.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Test and build

```bash
npm test
npm run build
```

`npm test` runs the pure logic with `node --test`; no browser or server is needed.

## Layout

| File | Purpose |
|------|---------|
| `app/page.js` | Interactive page |
| `lib/logic.mjs` | Pure, tested business logic |
| `tests/logic.test.mjs` | Tests |

## How it works

`alertFor()` is a pure threshold function, and `addReading()` appends to a capped history array. The page keeps plots in React state and mirrors them to localStorage, so a reload restores the farm. Charts are small hand-built SVGs, not a chart dependency.

---

Built by [Manzi](https://github.com/Manzi-ol) - Phase 5: Flagship & Portfolio-Level.
