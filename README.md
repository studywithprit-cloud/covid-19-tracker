# COVID-19 Dashboard Layout

A dashboard layout that combines statistic cards, a country selector, a chart area and a map area.

**React · CSS**

## How it works

`src/App.js` composes the interface. The components can be developed independently before connecting a data provider.

## Run locally

Use Node.js 22 and npm from the repository root. Open the local URL printed by the development server.

```powershell
npm ci
npm start
```

## What to check

Open `src/components/StatsCards.js` and compare its placeholder values with the page. Check the layout at narrow and wide screen widths.

## Verification

Run from the project root.

```powershell
npm run build
```

## Scope and limitations

The displayed totals are placeholders. They do not represent current or historical health statistics.
