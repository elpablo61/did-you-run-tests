import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "I ran the tests in my head at 3 a.m. — all green, so I shipped before reality could file a complaint.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
