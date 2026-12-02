import type { Answer } from "../lib/runner.ts";

export function part1(input: string): Answer {
  const freq: Record<string, number> = {};

  input
    .split("\n")
    .filter((id) => id !== "")
    .forEach((id) => {
      if (freq[id] === undefined) {
        freq[id] = 1;
      } else {
        freq[id] = freq[id] + 1;
      }
    });

  return (
    Object.entries(freq)
      .toSorted((a, b) => a[1] - b[1])
      .slice(-3)
      .map((f) => Number(f[0]))
      // eslint-disable-next-line no-useless-assignment
      .reduce((prev, curr) => (curr = curr * prev))
  );
}

export function part2(input: string): Answer {
  const freq: Record<string, number> = {};

  input
    .split("\n")
    .filter((id) => id !== "")
    .forEach((id) => {
      if (freq[id] === undefined) {
        freq[id] = 1;
      } else {
        freq[id] = freq[id] + 1;
      }
    });

  return (
    Object.entries(freq)
      .toSorted((a, b) => a[1] - b[1])
      .slice(0, 3)
      .map((f) => Number(f[0]))
      // eslint-disable-next-line no-useless-assignment
      .reduce((prev, curr) => (curr = curr * prev))
  );
}
