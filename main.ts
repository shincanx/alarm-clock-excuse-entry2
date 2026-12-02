// The Alarm Clock's Funniest Excuse — entry 2.
// One line, spoken by the clock itself, at most 100 characters:
// an ironic little eulogy — the clock's batteries die one minute
// before glory, and its dying confession is that it loved doing nothing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My batteries died at 5:59. I died doing what I loved: absolutely nothing.";

if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`line must be 1-100 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} chars)`);
