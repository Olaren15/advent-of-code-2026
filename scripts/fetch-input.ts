import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { ROOT, YEAR, padDay } from "../src/lib/config.ts";

const envFile = path.join(ROOT, ".env");

if (existsSync(envFile)) {
  try {
    process.loadEnvFile(envFile);
  } catch (error) {
    console.warn(`Could not read .env: ${(error as Error).message}`);
  }
}

const { positionals } = parseArgs({ allowPositionals: true });

const rawDay = positionals[0];
const day = Number(rawDay);

if (rawDay === undefined || !Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run fetch-input -- <day 1-25>");
  process.exit(1);
}

const session = process.env.AOC_SESSION?.trim();

if (!session) {
  console.error("Missing AOC_SESSION.");
  console.error("Copy .env.example to .env and paste your session cookie into it.");
  process.exit(1);
}

const url = `https://adventofcode.com/${YEAR}/day/${day}/input`;
console.log(`Fetching ${url} ...`);

const response = await fetch(url, {
  headers: {
    cookie: `session=${session}`,
    "user-agent": `advent-of-code-${YEAR}-fetch (personal use)`,
  },
});

if (!response.ok) {
  console.error(`Request failed: HTTP ${response.status} ${response.statusText}`);
  console.error(statusHint(response.status));
  process.exit(1);
}

const input = await response.text();
const destination = path.join(ROOT, "inputs", `day${padDay(day)}.txt`);

await mkdir(path.dirname(destination), { recursive: true });
await writeFile(destination, input);

console.log(`Saved ${input.length} bytes to ${path.relative(ROOT, destination)}`);
console.log(`Run it with: npm run solve -- ${day}`);

function statusHint(status: number): string {
  switch (status) {
    case 400:
      return "This usually means the puzzle or its input is not available yet.";
    case 404:
      return `Check the day and year (currently ${YEAR}, set with AOC_YEAR).`;
    case 500:
    case 502:
    case 503:
      return "Advent of Code may be having trouble; try again later.";
    default:
      return "Check that AOC_SESSION is valid, or open the URL in a browser.";
  }
}
