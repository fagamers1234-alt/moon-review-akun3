// One Line: The Moon's Review of Earth — entry for
// make.fun competition u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e
//
// Writes ONE line (<= 140 characters) in the voice of the Moon reviewing
// Earth to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four billion years of pulling your tides, and all I get is craters named after your exes. Five stars — would orbit again.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-140`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
