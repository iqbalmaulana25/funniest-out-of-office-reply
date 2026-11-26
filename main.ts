// Funniest One-Line Out-of-Office Reply
// A one-line away message that reads like a real auto-reply, with a sting.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I'm away until Monday, and so is my inbox's will to live. Your email has been filed under 'Read Never.'";

if (line.length > 160) {
  throw new Error(`entry is ${line.length} chars, over the 160 limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
