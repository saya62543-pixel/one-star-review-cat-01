import * as fs from "node:fs";
import * as path from "node:path";

// One-star review, written by the cat.
// Written verbatim to /output/entry.txt. Deterministic: same bytes every run.
// No network, no randomness, standard library only.
const REVIEW =
  "One star. He took my windowsill for a standing desk and types all day. The laptop is my bed. Zero treats. Would not recommend.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate: the review must be a single non-empty line, 1-130 characters.
// Rejecting a bad review here keeps a broken entry from ever being written.
if (REVIEW.length < 1 || REVIEW.length > 130 || REVIEW.trim().length === 0) {
  throw new Error("review must be 1-130 characters and not only whitespace");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, REVIEW, "utf8");
