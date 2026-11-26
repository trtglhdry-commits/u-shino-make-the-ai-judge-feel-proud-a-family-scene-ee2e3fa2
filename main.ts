import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SCENE =
  "Grandma calls every video call 'the television phoning me', and Dad answers the doorbell from the garden, shouting.\n" +
  "I came home for one night and stayed the weekend — lumpy spare bed, too-sweet tea, and I have never been prouder to belong to these people.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SCENE + "\n", "utf8");

// The gate (RULES.txt): UTF-8 text of 1 to 280 characters, 1-2 lines,
// not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 280;
const MIN_LINES = 1;
const MAX_LINES = 2;

// Post-write read-back verification against the gate.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
const lines = back.replace(/\n$/, "").split("\n");
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(`entry.txt has ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}
if (lines.length < MIN_LINES || lines.length > MAX_LINES) {
  throw new Error(`entry.txt has ${lines.length} lines, outside the ${MIN_LINES}-${MAX_LINES} line gate`);
}
if (back.trim().length === 0) {
  throw new Error("entry.txt is only whitespace");
}
console.log(`wrote ${outPath} (${chars} characters, ${lines.length} lines)`);
