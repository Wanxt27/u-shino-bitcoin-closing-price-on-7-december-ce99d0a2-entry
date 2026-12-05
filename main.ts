import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Buffer } from "node:buffer";

const ENTRY_TEXT =
  "Bitcoin closes 7 December at $42,317 as the breakdown below the $45,433 open and the rejection at $46,172 keep sellers pressing price toward the $40,703 low.\n";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const target = join(outputDir, "entry.txt");

  // Gate: UTF-8 text of 1 to 240 characters, not only whitespace.
  if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 240) {
    throw new Error(`entry length ${ENTRY_TEXT.length} outside 1-240 characters`);
  }
  if (ENTRY_TEXT.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (!/^[\x20-\x7e\n]+$/.test(ENTRY_TEXT)) {
    throw new Error("entry contains non-printable characters");
  }

  mkdirSync(outputDir, { recursive: true });
  // Remove only the entry file itself; never delete the output directory.
  rmSync(target, { force: true });
  writeFileSync(target, ENTRY_TEXT, "utf8");

  const written = readFileSync(target, "utf8");
  if (written !== ENTRY_TEXT) {
    throw new Error("verification failed: written bytes differ from entry text");
  }
  const bytes = Buffer.byteLength(written, "utf8");
  console.log(`wrote ${target}: ${written.length} characters, ${bytes} bytes`);
}

main();
