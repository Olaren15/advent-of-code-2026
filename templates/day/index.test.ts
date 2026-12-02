import { describe, expect, it } from "vitest";
import { loadInput } from "../lib/input.ts";
import { part1, part2 } from "./index.ts";

const sample = await loadInput(__DAY__, { sample: true });

describe("day __PADDED__", () => {
  it("solves part 1 on the sample", () => {
    expect(part1(sample)).toBe(0);
  });

  it("solves part 2 on the sample", () => {
    expect(part2(sample)).toBe(0);
  });
});
