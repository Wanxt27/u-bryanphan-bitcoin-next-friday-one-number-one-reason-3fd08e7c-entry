import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One exact number, one concrete reason: the whole entry is this line.
const LINE = "BTC $49,500 next Friday: oversold bounce after a steep monthly drop.";

function assertGateShape(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) throw new Error(`entry must be 1-160 chars, got ${chars}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("entry must be one line");
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
}

function main(): void {
  assertGateShape(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== LINE + "\n") throw new Error("read-back mismatch");
  console.log(`wrote ${[...LINE].length} chars to ${target}`);
}

main();
