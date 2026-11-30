# Spectrum Explorer

Interactive chart of US radio frequency allocations from 30 MHz to 3 GHz.

Live: https://spectrum-explorer-omega.vercel.app

![Spectrum Explorer](screenshot.png)


Still in progress. Working now: the log-scale chart, click a band for details, selected-band highlight, and the allocation legend. Next: filter by service, frequency search, and more bands.

## About

The FCC publishes who can use which frequencies as a long table that's hard to read. This turns part of it into a chart you can click through to see what's in a band and whether it's federal, non-federal, or shared.

## Data

From the [FCC Online Table of Frequency Allocations](https://www.fcc.gov/engineering-technology/policy-and-rules-division/radio-spectrum-allocation/general/table-frequency) (47 CFR 2.106). 23 bands are entered into `src/data/bands.json` and checked against the source with AI assistance. Each band's notes include the relevant FCC footnotes and rule parts.

"Shared" means the band has allocations in both the federal and non-federal columns of the table.

## Stack

React, TypeScript, Vite. The chart is plain SVG with no charting library, on a log-scale axis so narrow low-frequency bands stay visible.

## Running locally

```
npm install
npm run dev
```