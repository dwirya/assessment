# React (Front-End)

## Prerequisites
1. Install [NPM](https://nodejs.org/en/download/package-manager)
2. (optional) Install [PNPM](https://pnpm.io/installation)
3. Run `pnpm install` or `npm install`
4. Run `pnpm dev` or `npm run dev`

## Problem
Compass IoT focuses on delivering road intelligence insights and one of the visualisations we do is rendering point data. In this exercise, you will be consuming data from our mock `gateway` service via [async iterable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of).

One of the challenges in visualising big data is balancing the trade-off between visual latency and throughput. 
- Optimising latency means rendering everytime we get new data but we may over-render and hurt FPS.
- Optimising throughput means we don't render as often but that means we need to wait over a period of time until there's visual feedback to user. 

## Task
Your job as a front-end engineer is to implement the logic to read from the stream while considering the aforementioned tradeoffs. For simplicity we won't be rendering the points and instead measure based on these statistics:
- Number of points: must be exactly 5000 (statically set)
- Render count: metric for optimising throughput
- Time since last render: metric for optimising latency

You should only need to modify `src/hooks/index.ts@useLiveStreamData`
