// The Houseplant's Complaint, One Line
// Writes the single text a thirsty houseplant sends its owner after a week
// without water to /output/entry.txt. Deterministic: no network, no clock,
// no randomness — the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been drinking my own condensation. Tastes like abandonment, with notes of dust.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
