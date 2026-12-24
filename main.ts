// One plain-text line, under 180 characters: upgrade one egg with one trick.
// Chili crisp does three jobs at once: frying fat, heat, and crunch on top.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fry one egg in a spoonful of chili crisp and spoon the crunchy, spicy oil over the runny yolk: one pan, two minutes, instant restaurant breakfast.";
const MAX_CHARS = 179; // brief says under 180 characters

function fail(message: string): never {
  throw new Error(message);
}

function validate(line: string): void {
  if (line.length === 0) fail("line is empty");
  if (line.length > MAX_CHARS) fail(`line exceeds ${MAX_CHARS} characters`);
  if (line !== line.trim()) fail("line has leading or trailing whitespace");
  if (/[\r\n]/.test(line)) fail("line must be a single line");
  if (!/^[\x20-\x7e]+$/.test(line)) fail("line must be plain ASCII");
  if (/https?:|www\.|#/.test(line)) fail("no URLs or hashtags allowed");
  if (!/\bone egg\b/.test(line)) fail("must start from one egg");
  if (!line.includes("chili crisp")) fail("must name the one smart addition");
  if (!line.includes("runny yolk")) fail("must keep the yolk runny");
  // Beats in order: the egg, the addition, the payoff.
  const beats = ["one egg", "chili crisp", "runny yolk", "restaurant breakfast"];
  let cursor = -1;
  for (const beat of beats) {
    const at = line.indexOf(beat);
    if (at === -1) fail(`missing required beat: ${beat}`);
    if (at <= cursor) fail(`beat out of order: ${beat}`);
    cursor = at;
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  if (readFileSync(target, "utf8") !== LINE + "\n") {
    fail("entry.txt does not match the line");
  }
  console.log(LINE);
}

main();
