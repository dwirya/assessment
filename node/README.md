# Go (Backend)

## Prerequisites
1. Install [Node](https://nodejs.org/en/download/package-manager)
2. Install packages via `npm install` or `pnpm install`

## Problem
Compass IoT uses connected vehicle data to perform road intelligence analytics. For this purpose, you will write a service that pulls from public bus data called `busdb` into our ingestion service called `harvest`.

Note that the domain model in `busdb` differs from `harvest` so you are encouraged to read `src/busdb.ts` and `src/harvest.ts`.

## Objectives
1. Correctness: map `busdb` model to `harvest` model, preserving common information between both and discussing any trade-offs in the `harvest` model design.
2. (bonus) Optimise throughput: leverage concurrency to handle sending to Harvest

You only have to modify the `ingest()` method in `src/index.ts`.
