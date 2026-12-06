import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roastLine =
  "We shipped one cron job in 2021 to clean a table; it now deletes 40,000 rows a night, has a fan club in Slack, and nobody remembers which table.";

const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outFolder, { recursive: true });
const targetFile = join(outFolder, "entry.txt");
writeFileSync(targetFile, roastLine);
