// Standup Alibi Sprint — make.fun bounty entry.
// Writes one sentence: the funniest excuse for missing the morning standup.
// Deterministic, no network, no trailing newline in the output file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ALIBI =
  "I missed standup because the barista wrote 'see you at 9' on my cup and I treated it as a legally binding meeting invite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ALIBI, "utf8");

// Read-back verification: the file on disk must hold exactly the line above,
// and the gate requires UTF-8 text of 1–180 characters, not only whitespace.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ALIBI) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry line");
}
if (written.length < 1 || written.length > 180 || written.trim().length === 0) {
  throw new Error(`gate check failed: entry is ${written.length} characters`);
}
