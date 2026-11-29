# ⛰ Trailhead

Find your next hike. Trailhead ranks trails by rating, distance and climb,
and runs anywhere Node.js does, with no dependencies.

## Run it

```sh
npm run dev      # http://localhost:3000
npm test         # 5 tests with node:test
npm run stats    # trail statistics
```

## How trails are ranked

Each trail's score is its star rating, weighted by difficulty, minus a
little for every hour it takes. Hiking time uses **Naismith's rule**:
3 mph on the flat, plus an hour for every 2,000 ft of climb.

| Difficulty | Weight |
| ---------- | ------ |
| Easy       | 0.90   |
| Moderate   | 1.00   |
| Hard       | 1.15   |

## Project

- `server.js`: the web server and the `/api/trails` endpoint
- `src/rank.ts`: ranking and time estimates
- `public/`: the site
- `data/trails.json`: 12 trails across the West
