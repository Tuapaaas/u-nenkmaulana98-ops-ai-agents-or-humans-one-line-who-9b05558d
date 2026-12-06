// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes one original line picking a side, with a concrete reason.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, AI agents will earn more than humans: a thousand of them work 24/7 for less than one junior's salary — and none ever asks for a raise.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
