import type { Answer } from "../lib/runner.ts";

const pattern = ["r", "o", "y", "g", "b", "v"];

export function part1(input: string): Answer {
  let count = 0;
  let curr = 0;

  input
    .split("")
    .filter((a) => a != "\n")
    .forEach((color) => {
      const idx = findIndex(color, curr);

      if (idx <= curr) {
        count += pattern.length - (curr - idx);
      } else {
        count += idx - curr;
      }

      curr = idx;
    });

  return count;
}

function findIndex(color: string, curr: number) {
  let i = curr;
  while (true) {
    if (pattern[i] === color) {
      return i;
    }

    if (i === pattern.length - 1) {
      i = 0;
    } else {
      i++;
    }
  }
}

export function part2(input: string): Answer {
  let max = 0;
  const freq: Record<string, number> = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };

  input
    .split("")
    .filter((a) => a != "\n")
    .forEach((color) => {
      freq[color]++;
    });

  let curr = 0;
  ["r", "v", "b", "g", "y", "o"].forEach((color) => {
    if (freq[color] == 0) {
      return;
    }

    const idx = findIndex(color, curr);

    if (idx <= curr) {
      max += pattern.length - (curr - idx);
    } else {
      max += idx - curr;
    }

    curr = idx;

    if (freq[color] > 1) {
      max += 6 * (freq[color] - 1);
    }
  });

  return max;
}
