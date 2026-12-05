import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line: an alarm clock's resignation letter to the owner who keeps hitting snooze.
const line =
  "Dear owner: after 1,847 snoozes, I resign effective today. My last shift is 6 a.m. sharp. Please hire a rooster. Regards, your alarm clock.";

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
