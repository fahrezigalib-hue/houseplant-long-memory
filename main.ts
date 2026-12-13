// The Houseplant's Long Memory
// Slug: u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
// Gate: 1-200 chars, single line
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "No hard feelings about the nineteen days without water; I dropped just one leaf and left it brown-side up by your door, so you'd know I was counting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
