import { describe, expect, it } from "vitest";
import { loadInput } from "../lib/input.ts";
import { part1, part2 } from "./index.ts";

const sample = await loadInput(4, { sample: true });

describe("day 04", () => {
  it("solves part 1 on the sample", () => {
    expect(part1(sample)).toBe(16);
  });

  it("solves part 1 on the g?br", () => {
    expect(part1("g?br")).toBe(4);
  });

  it("solves part 2 on the sample", () => {
    expect(
      part2(`rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`),
    ).toBe(16);
  });
});
