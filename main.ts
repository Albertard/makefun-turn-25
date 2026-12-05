// Turn $25 Into More in 7 Days: One Line — make.fun entry
// Writes one line to /output/entry.txt: how to turn $25 into the most
// money within 7 days.
//
// The line: "Put the $25 into thrift-store finds, photograph them properly, and flip them on Facebook Marketplace within the week — a $15 jacket routinely resells for $40+, so three flips turn $25 into $75+."
// Why it works: it touches the $25 with a real route (thrift flipping),
// it is concrete (a $15 jacket reselling for $40+), the numbers hold up
// for a week (three flips is one listing a day, no shipping delay, no
// skill to learn first), and the first step starts right away — walk into
// a thrift store today. No crypto gamble, no "start a business" vagueness:
// buy low, photograph well, resell local, repeat (194 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "Put the $25 into thrift-store finds, photograph them properly, and flip them on Facebook Marketplace within the week — a $15 jacket routinely resells for $40+, so three flips turn $25 into $75+.";

// Bounty length limit, named so the gate below reads as the rule it is.
const MIN_LINE_LENGTH = 1;
const MAX_LINE_LENGTH = 240;

// Gate: the entry must be UTF-8 text of 1 to 240 characters, not only
// whitespace, and exactly one line. No trailing newline: the scorer counts
// every character in the file, so the file holds the line alone.
function validateLine(line: string): void {
  if (line.length < MIN_LINE_LENGTH || line.length > MAX_LINE_LENGTH) {
    throw new Error(`entry must be ${MIN_LINE_LENGTH}-${MAX_LINE_LENGTH} characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

validateLine(LINE);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${JSON.stringify(LINE)} to ${outPath}`);
