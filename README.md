# Advent of Code 2026

Solutions for advent of code 2026 in typescript

## Setup

```sh
npm install
cp .env.example .env
```

## Commands

| Command                        | What it does                         |
| ------------------------------ | ------------------------------------ |
| `npm run new-day -- <day>`     | Scaffold `src/dayNN/` from templates |
| `npm run solve -- <day>`       | Run a day on `inputs/dayNN.txt`      |
| `npm test`                     | Test day solutions on sample inputs  |
| `npm run fetch-input -- <day>` | Download the puzzle input            |
| `npm run format`               | Format / verify formatting           |
| `npm run lint` / `lint:fix`    | Lint / auto-fix                      |

## Adding a day


```sh
npm run new-day -- 3
npm run fetch-input -- 3
# code solutions
npm run test
npm run solve -- 3
```

## License

[Unlicense](LICENSE)
