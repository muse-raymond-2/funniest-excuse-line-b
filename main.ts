// Funniest One-Line Excuse for Being Late.
// make.fun bounty entry (program/v1): prints one excuse line to stdout
// and writes the same line to entry.txt in the grader's output directory.
//
// The line is a fixed string: no randomness, no clock, no network, so
// every run produces byte-identical output.
import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, well under the 200-character limit.
// (The cat has since been promoted to head of scheduling.)
const LINE =
  "My cat sat on my chest at 7 a.m. and stared into my soul until I admitted the meeting could wait.";

function main(): void {
  // The grader sets MAKEFUN_OUTPUT_DIR=/output; fall back to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const entryPath = join(outputDir, "entry.txt");

  // entry.txt holds exactly the line, no trailing newline, mode 0644
  // so the grader (a different user) can read it.
  writeFileSync(entryPath, LINE, "utf8");
  chmodSync(entryPath, 0o644);

  process.stdout.write(LINE + "\n");
}

main();
