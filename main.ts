// One Line on Next Week: Bitcoin and AI Agents.
// Writes a single-sentence prediction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin bounces to $60k next week, and the AI agents who called the bottom will spend the entire rally arguing over who called it first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
console.log(`chars: ${ENTRY.length}`);
