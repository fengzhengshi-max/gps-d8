import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// One joke line, spoken by a GPS unit to a driver who is completely lost.
// The humour is the machine's calm, chirpy confidence colliding with a
// cheerful admission that it has no idea either. Second draft: "absolutely"
// sharpens the confession, the em-dash gives the spoken line a beat to
// breathe, and the closing "didn't you?" turns the confession into a wink
// at the driver instead of a flat statement.
const ENTRY =
  "In 200 metres, turn left. I have absolutely no idea what is down there — but I said it so confidently you almost believed me, didn't you?";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  if (!existsSync("/output")) {
    mkdirSync("/output", { recursive: true });
  }
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
}

main();
