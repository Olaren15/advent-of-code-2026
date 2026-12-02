import { readFile } from "node:fs/promises";
import path from "node:path";
import { ROOT, padDay } from "./config.ts";

export interface LoadInputOptions {
  /** Read `inputs/dayNN.sample.txt` instead of `inputs/dayNN.txt`. */
  sample?: boolean;
}

/** Absolute path of the input file for a day. */
export function inputPath(day: number, options: LoadInputOptions = {}): string {
  const name = `day${padDay(day)}.${options.sample ? "sample." : ""}txt`;
  return path.join(ROOT, "inputs", name);
}

/** Read the puzzle input (or its sample) for a day. */
export async function loadInput(day: number, options: LoadInputOptions = {}): Promise<string> {
  const file = inputPath(day, options);

  try {
    return await readFile(file, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;

    const relative = path.relative(ROOT, file);
    const hint = options.sample
      ? `Create ${relative} with the sample input from the puzzle page.`
      : `Run "npm run fetch-input -- ${day}" or save your puzzle input there.`;

    throw new Error(`Missing input file: ${relative}\n${hint}`, { cause: error });
  }
}
