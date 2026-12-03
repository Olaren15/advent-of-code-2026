import type { Answer } from "../lib/runner.ts";

export function part1(input: string): Answer {
  let count = 0;

  const chars = input
    .split("\n")
    .filter((s) => s !== "")
    .map((row) => row.split(""));

  for (let i = 0; i < chars.length - 1; i++) {
    for (let j = 0; j < chars[i].length - 1; j++) {
      if (chars[i][j] !== "#") {
        continue;
      }

      for (let k = j + 1; k < chars[i].length; k++) {
        if (chars[i][k] !== "#") {
          continue;
        }

        const dist = k - j;

        if (chars[i + dist]?.[j] !== "#") {
          continue;
        }

        if (chars[i + dist]?.[k] !== "#") {
          continue;
        }

        count++;
      }
    }
  }

  return count;
}

export function part2(input: string): Answer {
  let count = 0;

  const chars = input
    .split("\n")
    .filter((s) => s !== "")
    .map((row) => row.split(""));

  for (let i = 0; i < chars.length - 1; i++) {
    for (let j = 0; j < chars[i].length - 1; j++) {
      if (chars[i][j] !== "#") {
        continue;
      }

      for (let k = j + 1; k < chars[i].length; k++) {
        for (let l = i; l < chars.length; l++) {
          if (chars[l]?.[k] !== "#") {
            continue;
          }

          const distX = k - j;
          const distY = l - i;

          if (chars[i + distX]?.[j - distY] !== "#") {
            continue;
          }

          if (chars[i + distX + distY]?.[j - distY + distX] !== "#") {
            continue;
          }

          count++;
        }
      }
    }
  }

  return count;
}
