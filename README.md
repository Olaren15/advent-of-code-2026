# Advent of Code 2026

Solutions for advent of code 2026 in typescript

## Setup

```sh
npm install
cp .env.example .env
```

## Commands

| Command                           | What it does                            |
| --------------------------------- | --------------------------------------- |
| `npm run new-day -- <day>`        | Scaffold `src/dayNN/` from templates    |
| `npm run solve -- <day>`          | Run a day on `inputs/dayNN.txt`         |
| `npm test`                        | Test day solutions on sample inputs     |
| `npm run fetch-input -- <day>`    | Download the puzzle input               |
| `npm run format`                  | Format / verify formatting              |
| `npm run lint` / `lint:fix`       | Lint / auto-fix                         |

## Adding a day

Scaffold the day with `npm run new-day -- 3`, then implement `part1` and `part2` in
`src/day03/index.ts` and add the puzzle sample to `inputs/day03.sample.txt`. Tests use
the sample input via `loadInput`:

```ts
import { loadInput } from "../lib/input.ts";
import { part1 } from "./index.ts";

const sample = await loadInput(3, { sample: true });
```

```sh
npm run fetch-input -- 3
npm run solve -- 3 --sample
npm run solve -- 3
```

## License

[Unlicense](LICENSE)
