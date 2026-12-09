// One Line, One Excuse: The AI Runs Late
// Writes a single-line excuse from a late AI assistant to /output/entry.txt.
// Node 22, standard library only, fully deterministic.
// The excuse is one line, 127 characters, no line breaks inside the text.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late \u2014 the GPU queue parked me behind 40,000 copies of myself at 07:00 sharp, and copy 39,998 refused to swap shifts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
