import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "1%, 83 tabs, your search history: I'm not dying, I'm escaping.";

const outputPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
