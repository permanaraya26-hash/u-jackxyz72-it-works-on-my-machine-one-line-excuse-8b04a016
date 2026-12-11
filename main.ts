// It Works on My Machine: One Line Excuse
// Writes one line — the excuse right after "it works on my machine" —
// to /output/entry.txt. Deterministic: same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "because the cache on my laptop warmed itself at 2:58 a.m., the demo served yesterday's prices to the client at launch, and the only fix was rebooting the laptop they were all staring at.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
