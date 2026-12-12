// Your Instant Noodles' One-Line Yelp Review of Your Life Choices.
// Writes one instant-noodle-voice Yelp review to /output/entry.txt:
// a two-star verdict on the third 2am packet this week, the mug unwashed
// since Tuesday, and an essay due at 9am — landing on the packet insisting
// it was only meant to be the bad decision, not the whole support system.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★☆☆☆ Third packet this week, boiled at 2am in the mug you haven't washed since Tuesday, essay due at 9am — I was supposed to be the bad decision, not your entire support system.";

// Self-check: the gate accepts 1-199 characters, not only white space,
// on a single line; this entry also carries no link.
const chars = [...LINE].length;
if (
  chars < 1 ||
  chars > 199 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  /https?:\/\//.test(LINE)
) {
  throw new Error(`entry must be one link-free line of 1-199 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
