import { existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { ROOT, YEAR, padDay } from "../src/lib/config.ts";
import { loadInput } from "../src/lib/input.ts";
import { runDay, type DayModule } from "../src/lib/runner.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    sample: { type: "boolean", short: "s", default: false },
  },
});

const rawDay = positionals[0];
const day = Number(rawDay);

if (rawDay === undefined || !Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run solve -- <day 1-25> [--sample]");
  process.exit(1);
}

const padded = padDay(day);
const entry = path.join(ROOT, "src", `day${padded}`, "index.ts");

if (!existsSync(entry)) {
  console.error(`No solution found at src/day${padded}/index.ts.`);
  console.error(`Create it with: npm run new-day -- ${day}`);
  process.exit(1);
}

const mod = (await import(pathToFileURL(entry).href)) as DayModule;

let input: string;
try {
  input = await loadInput(day, { sample: values.sample });
} catch (error) {
  console.error((error as Error).message);
  process.exit(1);
}

console.log(`Advent of Code ${YEAR}`);
await runDay(day, mod, input, { sample: values.sample });
