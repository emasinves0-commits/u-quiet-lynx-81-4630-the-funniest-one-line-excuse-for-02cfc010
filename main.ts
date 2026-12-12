// The Funniest One-Line Excuse for Being Late — revision 2
// Writes exactly one line (max 120 characters) to entry.txt in the output directory.
// The excuse traps the speaker in an irreversible social role and lands a
// second laugh inside the mechanism: mistaken for the eulogist, he inherits
// the widow's notes, whose first page forbids mentioning Debra.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = fileURLToPath(new URL(".", import.meta.url));

const excuse =
  "Sorry I'm late — mistaken for the eulogist, I got the widow's notes: page one just said 'Don't mention Debra.'";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return join(scriptDir, "out");
}

function main(): void {
  if (excuse.length < 1 || excuse.length > 120) {
    throw new Error(`excuse length ${excuse.length} is outside the 1-120 gate`);
  }
  if (/[\r\n]/.test(excuse)) {
    throw new Error("excuse must be exactly one line");
  }
  if (excuse.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, excuse, "utf8");
  console.log(`wrote ${excuse.length} characters to ${target}`);
}

main();
