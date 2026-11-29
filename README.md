# Spectrum Explorer

Interactive chart of US radio frequency allocations from 30 MHz to 3 GHz.

Live: https://spectrum-explorer-omega.vercel.app

Still in progress.

## About

The FCC publishes who can use which frequencies as a long table that's hard to read. This turns part of it into a chart you can click through to see what's in a band, whether it's federal or non-federal, and what's at a given frequency.

## Data

From the [FCC Online Table of Frequency Allocations](https://www.fcc.gov/engineering-technology/policy-and-rules-division/radio-spectrum-allocation/general/table-frequency) (47 CFR 2.106). Bands are entered by hand into `src/data/bands.json`.

## Stack

React, TypeScript, Vite. The chart is plain SVG with no charting library.

## Running locally

```
npm install
npm run dev
```