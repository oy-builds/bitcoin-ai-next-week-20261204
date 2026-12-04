import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Final entry: Bitcoin makes a loud, specific move while an AI agent quietly
// takes over the mundane human jobs — the deadpan twist is the agent
// remembering Mum's birthday before its owner does.
const ENTRY =
  "Next week Bitcoin reclaims $60,000 while my AI agent files my taxes, books my dentist, and texts my mum Happy Birthday before I even remember she exists.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });

if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-280 non-blank characters, got ${ENTRY.length}`);
}

writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match the entry text");
}
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
