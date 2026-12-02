import { padDay } from "./config.ts";

/** What a solver may return. BigInt is handy for large numeric answers. */
export type Answer = string | number | bigint | boolean;

export type Solver = (input: string) => Answer | Promise<Answer>;

export interface DayModule {
  part1?: Solver;
  part2?: Solver;
}

export interface RunOptions {
  /** Label the output as a sample run. */
  sample?: boolean;
}

/** Run both parts of a day against `input`, printing answers and timings. */
export async function runDay(
  day: number,
  mod: DayModule,
  input: string,
  options: RunOptions = {},
): Promise<void> {
  const title = `Day ${padDay(day)}${options.sample ? " (sample)" : ""}`;
  console.log(`\n${title}\n${"─".repeat(title.length)}`);

  const parts: Array<[label: string, solver: Solver | undefined]> = [
    ["Part 1", mod.part1],
    ["Part 2", mod.part2],
  ];

  for (const [label, solver] of parts) {
    if (!solver) {
      console.log(`${label}: (not implemented)`);
      continue;
    }

    const start = performance.now();
    const answer = await solver(input);
    const elapsed = performance.now() - start;

    console.log(`${label}: ${formatAnswer(answer)} (${elapsed.toFixed(2)} ms)`);
  }

  console.log();
}

function formatAnswer(answer: Answer): string {
  return typeof answer === "bigint" ? `${answer}n` : String(answer);
}
