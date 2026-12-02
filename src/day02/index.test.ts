import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

describe("day 02", () => {
  it("solves part 1 on the sample 1", () => {
    expect(part1("roygbv")).toBe(11);
  });

  it("solves part 1 on the sample 2", () => {
    expect(part1("vbgyor")).toBe(30);
  });

  it("solves part 1 on the sample 3", () => {
    expect(part1("vvvvvv")).toBe(35);
  });

  it("solves part 2 on the sample 1", () => {
    expect(part2("vrvbvg")).toBe(33);
  });

  it("solves part 2 on the sample 2", () => {
    expect(part2("groovyyoyo")).toBe(55);
  });

  it("solves part 2 on the sample 3", () => {
    expect(part2("roygbvroygbvroygbv")).toBe(103);
  });
});
