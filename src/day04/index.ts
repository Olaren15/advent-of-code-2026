import type { Answer } from "../lib/runner.ts";

const colors = ["r", "o", "y", "g", "b", "v"];

export function part1(input: string): Answer {
  const barcodes = input.trim().split("\n");
  let length = 0;

  for (const barcode of barcodes) {
    for (let i = 1; i <= barcode.length; i++) {
      const substr = barcode.substring(0, i);

      const patterns = findPatterns(substr, 0);
      const matches = patterns.filter((p) => patternMatches(p, barcode));

      if (matches.length > 0) {
        length += matches[0].length;
        break;
      }
    }
  }

  return length;
}

function findPatterns(substr: string, idx: number): string[] {
  let chars: string[] = [substr[idx]];

  if (substr[idx] === "?") {
    chars = colors;
  }

  if (idx === substr.length - 1) {
    return chars.map((char) => substr.substring(0, idx) + char);
  }

  let patterns: string[] = [];
  for (const char of chars) {
    const newSubstr = substr.substring(0, idx) + char + substr.substring(idx + 1);

    patterns = [...patterns, ...findPatterns(newSubstr, idx + 1)];
  }

  return patterns;
}

function patternMatches(pattern: string, code: string): boolean {
  let patternIdx = 0;

  for (const char of code) {
    if (pattern[patternIdx] !== char && char !== "?") {
      return false;
    }

    patternIdx++;
    if (patternIdx == pattern.length) {
      patternIdx = 0;
    }
  }

  return true;
}

export function part2(input: string): Answer {
  input = input.trim().replace(/\n/g, "");

  for (let length = 1; length <= input.length; length++) {
    let pattern = "";

    for (let i = 0; i < length; i++) {
      let found = false;

      for (let j = i; j < input.length && pattern.length < length; j += length) {
        if (input[j] !== "?") {
          pattern = pattern + input[j];
          found = true;
          break;
        }
      }

      if (!found) {
        pattern = pattern + "r";
      }
    }

    if (patternMatches(pattern, input)) {
      return pattern.length;
    }
  }

  return 0;
}
