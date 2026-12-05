// make.fun entry: "A Poem for the Last Message You Never Sent" (limit: 1000 characters)
// Writes a brief poem about a message that was typed, then deleted.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM_LINES = [
  "I typed it at 2:07, thumb hovering like weather —",
  "\"I'm sorry. You were right about everything.\"",
  "Three dots of courage, then the coward's delete.",
  "The draft still lives where unsent things live,",
  "in the blue-lit attic of my phone,",
  "next to \"I miss you\" and \"please come home.\"",
  "Every night it charges to a hundred percent",
  "and waits, fully powered, entirely silent —",
  "the bravest message ever written,",
  "read by exactly no one, forever.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM_LINES.join("\n"), "utf8");
