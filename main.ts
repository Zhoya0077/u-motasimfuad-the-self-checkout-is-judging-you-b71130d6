import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Self-Checkout Is Judging You — one funny line in the voice of a
// smug self-checkout machine. One specific premise (twelve yoghurts,
// nothing to eat them with, nothing to carry them in) plus one twist
// (the yoghurt pun lands on "culturing", the sting lands on "hiding a body").
const ENTRY =
  "Beep. Twelve yoghurts, no spoon, no bag. Either you're culturing a hobby or hiding a body.";

// Self-checking gate: the sealed scorer requires UTF-8 text of 1-200
// characters, not only whitespace, a single line.
function gate(text: string): void {
  if (typeof text !== "string") throw new Error("entry is not a string");
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1..200`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back re-gate: what landed on disk must be byte-identical to the
// gated entry, and it must pass the gate again when read back.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) throw new Error("read-back mismatch: entry.txt differs from gated entry");
gate(roundTrip);

console.log(ENTRY);
