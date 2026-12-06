// main.ts — writes the hot-take text to /output/entry.txt.
// Entry for make.fun bounty "Hot Take" (u-pucuys-hot-take-adf310bb).
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry.txt must be 1-199 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
// One unhedged sentence: exactly one terminal period, no hedging words.
if (!text.endsWith(".") || (text.match(/\./g) || []).length !== 1) {
  throw new Error("entry.txt must be a single sentence ending with one period");
}
if (/\b(maybe|probably|might|perhaps|possibly)\b/i.test(text)) {
  throw new Error("entry.txt must not hedge");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
