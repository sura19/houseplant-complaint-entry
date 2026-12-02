// The Houseplant's Complaint, One Line
// Writes the plant's single text message to /output/entry.txt.
//
// The line: a fern texts its owner after a week without water. The owner
// watered the cactus twice this week and never touched the fern, so the
// fern answers with a deadpan accusation and leaves the question hanging.
//
// The file holds the line and nothing else: no trailing newline, so the
// bytes on disk are exactly the entry the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const LINE =
  "You watered the cactus twice this week. I'm a fern. Explain.";

// The gate: UTF-8 text, 1-140 characters, not only whitespace, one line
// of at most 20 words. Fail loudly here instead of shipping a bad entry.
function validateEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters, outside 1-140`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`entry has ${words} words, over the 20-word limit`);
  }
}

function writeEntry(line: string, outputPath: string): void {
  validateEntry(line);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
}

writeEntry(LINE, OUTPUT_PATH);
