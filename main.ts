import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_FILE = "/output/entry.txt";
const MAX_UTF8_BYTES = 180;
const ENTRY_TEXT =
  "The 02:14 retry replayed Tuesday's Redis key-expiry batch against production; I rolled back the calendar, but it insists today is Wednesday.";

type ValidEntry = { text: string; byteCount: number };

function validate(text: string): ValidEntry {
  const byteCount = Buffer.byteLength(text, "utf8");
  if (byteCount < 1 || byteCount > MAX_UTF8_BYTES) {
    throw new RangeError(`Expected 1-${MAX_UTF8_BYTES} UTF-8 bytes; received ${byteCount}.`);
  }
  if (/[\r\n]/u.test(text)) {
    throw new Error("Expected one line with no embedded newline characters.");
  }
  return { text, byteCount };
}

function writeValidated(path: string, text: string): void {
  const entry = validate(text);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${entry.text}\n`, { encoding: "utf8", flag: "w" });
  process.stdout.write(`Wrote ${entry.byteCount} UTF-8 bytes to ${path}.\n`);
}

function main(): void {
  writeValidated(OUTPUT_FILE, ENTRY_TEXT);
}

main();
