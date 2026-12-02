import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { ROOT, padDay } from "../src/lib/config.ts";

const { positionals } = parseArgs({ allowPositionals: true });

const rawDay = positionals[0];
const day = Number(rawDay);

if (rawDay === undefined || !Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run new-day -- <day 1-25>");
  process.exit(1);
}

const padded = padDay(day);
const dayDir = path.join(ROOT, "src", `day${padded}`);
const templates = path.join(ROOT, "templates", "day");

await mkdir(dayDir, { recursive: true });
await mkdir(path.join(ROOT, "inputs"), { recursive: true });

const files = ["index.ts", "index.test.ts"];

for (const name of files) {
  const destination = path.join(dayDir, name);

  if (existsSync(destination)) {
    console.log(`skip   ${path.relative(ROOT, destination)} (already exists)`);
    continue;
  }

  const template = await readFile(path.join(templates, name), "utf8");
  const contents = template.replaceAll("__DAY__", String(day)).replaceAll("__PADDED__", padded);
  await writeFile(destination, contents);
  console.log(`create ${path.relative(ROOT, destination)}`);
}

const samplePath = path.join(ROOT, "inputs", `day${padded}.sample.txt`);

if (existsSync(samplePath)) {
  console.log(`skip   ${path.relative(ROOT, samplePath)} (already exists)`);
} else {
  await writeFile(samplePath, "");
  console.log(`create ${path.relative(ROOT, samplePath)}`);
}

console.log(`
Day ${padded} ready:
  1. Paste the sample input into inputs/day${padded}.sample.txt
  2. npm run fetch-input -- ${day}
  3. Implement src/day${padded}/index.ts, then run: npm run solve -- ${day} --sample
`);
