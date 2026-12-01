// ai-excuse-20261201: validates the one-line excuse an AI gave for missing a
// deadline and writes it to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision.
// Gate: 1-240 Unicode code points, one standalone line, funny AI excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 240;
const ENTRY =
  "I didn't miss the deadline \u2014 I hallucinated a second one, and it looked far more achievable.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// Even an AI excuse should be typeset cleanly: no doubled spaces.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
if (!/deadline/i.test(ENTRY)) {
  throw new Error("entry should be an excuse about a missed deadline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
