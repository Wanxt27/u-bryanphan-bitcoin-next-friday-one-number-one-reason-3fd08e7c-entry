import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One exact number, one concrete reason: the whole entry is this line.
// Spot was about $47,680 on 13 Dec after a roughly 29% monthly washout,
// so the call is a squeeze toward the round $50k level into expiry,
// not a fresh breakout claim.
const LINE = "BTC $49,640 next Friday, Dec 18: after a 29% monthly washout to $47.7k, short covering into quarterly expiry squeezes price toward $50k resistance.";

function assertGateShape(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) throw new Error(`entry must be 1-160 chars, got ${chars}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("entry must be one line");
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (!text.includes("$49,640")) throw new Error("entry must keep its exact number");
  if (!text.includes("Dec 18")) throw new Error("entry must keep its Friday date");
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
