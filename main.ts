import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late, I rehearsed this excuse in the mirror for 10 minutes and it absolutely killed in rehearsal.";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

try {
  writeEntry("/output");
} catch {
  writeEntry(join(process.cwd(), "output"));
}
