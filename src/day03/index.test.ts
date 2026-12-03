import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

describe("day 03", () => {
  it("solves part 1 on the sample 1", () => {
    expect(
      part1(
        `#...#
.....
.....
.....
#...#`,
      ),
    ).toBe(1);
  });

  it("solves part 1 on the sample 2", () => {
    expect(
      part1(
        `#.###
.##.#
##.##
.#.#.
.##.#`,
      ),
    ).toBe(1);
  });

  it("solves part 1 on the sample 3", () => {
    expect(
      part1(
        `#..#
.##.
.##.
#..#`,
      ),
    ).toBe(2);
  });

  it("solves part 1 on the sample 4", () => {
    expect(
      part1(
        `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
      ),
    ).toBe(2);
  });

  it("solves part 1 on the sample 5", () => {
    expect(
      part1(
        `#.#.#
.....
#.#.#
.....
#.#.#`,
      ),
    ).toBe(5);
  });

  it("solves part 1 on the sample 6", () => {
    expect(
      part1(
        `#####
#####
#####
#####
#####`,
      ),
    ).toBe(30);
  });

  it("solves part 2 on the sample 1", () => {
    expect(
      part2(`#...#
.....
.....
.....
#...#`),
    ).toBe(1);
  });

  it("solves part 2 on the sample 2", () => {
    expect(
      part2(`.#...
....#
.....
#....
...#.`),
    ).toBe(1);
  });

  it("solves part 2 on the sample 3", () => {
    expect(
      part2(`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`),
    ).toBe(6);
  });

  it("solves part 2 on the sample 4", () => {
    expect(
      part2(
        `..#....
 ....#..
 .#....#
 ...#...
 #....#.
 ..#....
 ....#..`,
      ),
    ).toBe(6);
  });

  it("solves part 2 on the sample 5", () => {
    expect(
      part2(`#.###
.##.#
##.##
.#.#.
.##.#`),
    ).toBe(5);
  });

  it("solves part 2 on the sample 6", () => {
    expect(
      part2(`#######
#######
#######
#######
#######
#######
#######`),
    ).toBe(196);
  });
});
