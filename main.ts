import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Sorry I'm late — mistaken for the eulogist, I got the widow's notes: page one just said 'Don't mention Debra.'";

// The grader reads entry.txt from MAKEFUN_OUTPUT_DIR when set,
// otherwise from the current working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
const outputPath = join(outputDir, "entry.txt");

writeFileSync(outputPath, entryLine + "\n", { encoding: "utf8" });
chmodSync(outputPath, 0o644);
