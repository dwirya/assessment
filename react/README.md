# React (Front-End)

## Prerequisites
1. Install [NPM](https://nodejs.org/en/download/package-manager)
2. (optional) Install [PNPM](https://pnpm.io/installation)
3. Run `pnpm install` or `npm install`
4. Run `pnpm test` or `npm run test`

## Problem
Compass IoT focuses on delivering road intelligence insights and one of the visualisations we do is rendering point data. Given the large dataset that we ingest, we cannot render every single point as there's too much data. However, it's important to display the most relevant data to our users.

The target audience of this task is concerned only with Brakepoint dots, which are <strong>g-force</strong> points with <strong>speed</strong> to see if drivers are speeding / braking in an unsafe manner.

## Task
For this exercise, your task as a front-end engineer is two-fold: 
1. Map `PositionEvent` data we receive from `HarvestService` into `Brakepoint`
2. Render the least possible number of `Brakepoint` without reducing information.

You should only need to modify `src/hooks.ts` and run `pnpm test`. 

The goal of the test is to ensure the number of points rendered is fewer than number of points received from Harvest.

There is no perfect solution and you will be assessed mostly on your thought process and the trade-offs that you may identify.

## (Bonus) Slippy Tile

While the data we receive from `HarvestService` contains longitude and latitude, we rarely use these values when rendering on the map. Instead we use a mapping called [slippy tile](https://chrishewett.com/blog/slippy-tile-explorer/?). Each point is assigned to a tile (with `X` and `Y`) and inside that tile, the point gets assigned the point `X` and `Y`.

One possible optimisation is to reduce overlapping points at a certain zoom level, which you can clarify with us if you are stuck.
