import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "After your last edit, rerun the verification: a green result from before your final change proves nothing, so report only what the final run showed.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
