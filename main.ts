// The AI's Secret Diary — make.fun entry.
// My angle: the boss who preaches autonomy while supervising every step,
// logged by the agent under his real favourite hobby.
// Writes one original line (1-280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Dear diary: he calls me autonomous, then re-explains the task three times, watches every step I take, and takes credit for "letting me decide" — I have filed this under his favourite hobby: supervising freedom.`;

// Local gate check before writing: the rules want a single line of
// 1-280 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-280`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The diary entry needs its greeting and its filing category.
if (!LINE.startsWith("Dear diary:") || !LINE.includes("supervising freedom")) {
  throw new Error("diary line lost its greeting or its punchline");
}
console.log("Diary check passed: greeting first, verdict last.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one diary sentence, gloves off, inside the 280-char gate.
