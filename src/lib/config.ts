import path from "node:path";
import { fileURLToPath } from "node:url";

const envYear = Number(process.env.AOC_YEAR);

/** Puzzle year. Override with the AOC_YEAR environment variable. */
export const YEAR = Number.isInteger(envYear) && envYear >= 2015 ? envYear : 2026;

/** Absolute path to the project root. */
export const ROOT = path.resolve(fileURLToPath(new URL("../..", import.meta.url)));

/** `1` -> `01`, used for folder and file names. */
export function padDay(day: number): string {
  return String(day).padStart(2, "0");
}
