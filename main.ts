import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Vowel lookup table: 1 for the ten ASCII vowel bytes, 0 for everything else.
// Counting bytes (not decoded characters) is exact here: every byte of a
// multi-byte UTF-8 sequence is >= 0x80, so it can never be a vowel byte.
const V = new Uint8Array(256);
V[97] = V[101] = V[105] = V[111] = V[117] = 1;
V[65] = V[69] = V[73] = V[79] = V[85] = 1;

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
if (!name) throw new Error("no .in file in " + inDir);
const id = name.slice(0, -3);
const b = readFileSync(inDir + "/" + name);
const n = b.length;

let vowels = 0;
let novowel = 0;
let has = 0;
for (let i = 0; i < n; i++) {
  const c = b[i];
  const v = V[c];
  vowels += v;
  has |= v;
  if (c === 10) {
    if (!has) novowel++;
    has = 0;
  }
}
// A trailing line with no LF is still a line; a final LF starts none.
if (n > 0 && b[n - 1] !== 10 && !has) novowel++;

writeFileSync(outDir + "/" + id + ".out", vowels + "\n" + novowel + "\n");
