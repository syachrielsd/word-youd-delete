// The Word You'd Delete From the Dictionary.
// Writes exactly one word — "literally" — to /output/entry.txt.
//
// Why this word: delete "literally" and every exaggerator loses their
// favourite amplifier at a stroke. The joke lands the moment the word is
// gone — "I literally died" becomes impossible — and the humour comes from
// the word itself, from a decade of hyperbolic misuse, not from shock.
// It is a real word everyone recognises, instantly understood, and fresher
// than the field's first thought ("moist").
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "literally";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output otherwise.
// An empty value counts as unset, so a stray empty variable can never
// redirect the write into the current directory.
const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = rawDir !== undefined && rawDir !== "" ? rawDir : "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

// Self-check: read back what was written and hold it to the sealed gate
// (UTF-8 text, 1-77 characters, not only whitespace). Fail loudly instead
// of shipping an entry the gate would refuse.
const written = readFileSync(outPath, "utf8");
if (
  written !== WORD ||
  written.length < 1 ||
  written.length > 77 ||
  written.trim().length === 0
) {
  throw new Error(`entry.txt failed the gate check: ${JSON.stringify(written)}`);
}
