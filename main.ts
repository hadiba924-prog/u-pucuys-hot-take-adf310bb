// Hot Take bounty entry — writes the final one-line hot take to entry.txt.
// Node 22, standard library only. No dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every permission prompt you click through is a code review you refused to do.";

// Gate: the entry must be 1-199 characters, a single sentence on one line.
// Character count is unicode-aware (code points, not UTF-16 units), and the
// line must carry no leading or trailing whitespace — the gate counts those
// characters too, so a padded line could pass locally and fail in the judge.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry must be 1-199 characters, got ${charCount}`);
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
const stops = (LINE.match(/[.!?]/g) ?? []).length;
if (stops !== 1 || !/[.!?]$/.test(LINE)) {
  throw new Error("entry must be exactly one sentence ending in one terminal stop");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
