# Compass IoT Backend Assessment

## Prerequisites
1. Copy this repository via `git clone https://github.com/compass-iot/assessment`
2. Install [Go](https://go.dev/dl/)
3. Download Go modules via `go mod download`

## Problem
Compass IoT uses connected vehicle data to perform road intelligence analytics. For this purpose, you will write a service that pulls from public bus data called `busdb` into our ingestion service called `harvest`.

Note that the domain model in `busdb` differs from `harvest` so you are encouraged to read `busdb/model.go` and `harvest/model.go`.

## Objectives
1. Correctness: map `busdb` model to `harvest` model, preserving common information between both and discussing any trade-offs in the `harvest` model design.
2. (bonus) Optimise throughput: leverage concurrency to handle sending to Harvest (use goroutines)

You only have to modify the `Ingest()` method in `main.go` without writing a `main()` function.
