// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SPF 1000 sunscreen, vampire: join the family photo, not just the family legend.";

// Kit contract: one line, at most 199 chars, sunscreen and vampire explicit.
if ([...ENTRY].length > 199 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line of at most 199 characters");
}
if (!/sunscreen/i.test(ENTRY) || !/vampire/i.test(ENTRY)) {
  throw new Error("entry must name both sunscreen and vampire");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
