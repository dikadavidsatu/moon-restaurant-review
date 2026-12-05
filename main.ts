// A one-sentence review of the Moon as a restaurant, written as a diner
// who has just eaten there. The verdict comes first, then the one reason
// to go (Earthrise and food that literally floats), then the complaints
// that earn only two stars: paying extra for air, lunar dust passed off
// as seasoning, and service that disappears for the Moon's long night.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "Two stars: come for Earthrise and a soufflé that floats off your fork, skip the bottled-oxygen upsell and dust sold as 'house seasoning,' and don't expect our waiter back before the 14-day night ends.";

const LIMIT = 240;

function assertReview(text: string): void {
  if (text.trim().length === 0) throw new Error("review is blank");
  if (text.includes("\n")) throw new Error("review must be one line");
  if ([...text].length > LIMIT) {
    throw new Error(`review is ${[...text].length} characters, over ${LIMIT}`);
  }
  // One sentence: a single full stop, and it must be the last character.
  const stops = [...text].filter((ch) => ch === ".").length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("review must be exactly one sentence");
  }
}

assertReview(REVIEW);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, REVIEW, "utf8");
console.log(REVIEW);
console.log(`(${[...REVIEW].length}/${LIMIT} characters)`);
