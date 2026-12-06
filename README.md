# Spectrum Explorer

![CI](https://github.com/spencer-gordo22/spectrum-explorer/actions/workflows/ci.yml/badge.svg)

Interactive chart of US radio frequency allocations from 30 MHz to 3 GHz.

Live: https://spectrum-explorer-omega.vercel.app

![Spectrum Explorer](screenshot.png)

Working now: the log-scale chart, filter by service, frequency search, click a band for details, selected-band highlight, and the allocation legend, Tested with Vitest. Next: parsing the full FCC table automatically.
## About

The FCC publishes who can use which frequencies as a long table that's hard to read. This turns part of it into a chart you can click through to see what's in a band, whether it's federal, non-federal, or shared, and what's at a given frequency.

## How it works

- `src/types/band.ts` defines the shape of a band, so bad entries fail at compile time.
- `src/data/bands.json` holds the bands, entered from the FCC table.
- `src/utils/scale.ts` maps a frequency to a position on a log-scale axis, so each 10x range gets equal width.
- `src/App.tsx` holds the selected band and active filter in state and passes them down to the chart, filter bar, search, and details panel.

## Data

From the [FCC Online Table of Frequency Allocations](https://www.fcc.gov/engineering-technology/policy-and-rules-division/radio-spectrum-allocation/general/table-frequency) (47 CFR 2.106). 23 bands are entered into `src/data/bands.json` and checked against the source with AI assistance. Each band's notes include the relevant FCC footnotes and rule parts.

"Shared" means the band has allocations in both the federal and non-federal columns of the table.

## Stack

React, TypeScript, Vite. The chart is plain SVG with no charting library.

## Running locally

```
npm install
npm run dev
```