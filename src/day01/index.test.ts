import { describe, expect, it } from "vitest";
import { loadInput } from "../lib/input.ts";
import { part1, part2 } from "./index.ts";

const sample = await loadInput(1, { sample: true });

describe("day 01", () => {
  it("solves part 1 on the sample", () => {
    expect(part1(sample)).toBe(186276);
  });

  it("solves part 2 on the sample", () => {
    expect(part2(sample)).toBe(193050);
  });
});
