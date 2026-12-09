import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "I'm done covering your 'five minutes away' lie from this couch — you need me to find the party, and I'm ratting you out for a charger.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
