// One egg, seriously upgraded: fry it in chili crisp so the spoonful
// of crunchy oil becomes the sauce, the seasoning, and the texture.
import { mkdirSync as ensureFolder, readFileSync as readBack, writeFileSync as saveText } from "node:fs";
import { join as joinPath } from "node:path";

const breakfastLine =
  "Fry one egg in a spoonful of chili crisp and spoon the crunchy, spicy oil over the runny yolk: one pan, two minutes, instant restaurant breakfast.";
const characterBudget = 179; // the brief caps the line at under 180 characters

function reject(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

function inspect(candidate: string): void {
  const problems: string[] = [];
  if (candidate.length > characterBudget) problems.push(`over the ${characterBudget}-character budget`);
  if (candidate.trim() !== candidate) problems.push("stray outer whitespace");
  if (candidate.includes("\n") || candidate.includes("\r")) problems.push("more than one line");
  if ([...candidate].some((ch) => ch.charCodeAt(0) < 32 || ch.charCodeAt(0) > 126)) {
    problems.push("non-printable or non-ASCII character");
  }
  if (candidate.includes("http") || candidate.includes("#")) problems.push("URL or hashtag present");
  const requiredFragments = ["Fry one egg", "spoonful of chili crisp", "crunchy, spicy oil", "runny yolk", "one pan", "two minutes", "restaurant breakfast"];
  let searchFrom = 0;
  for (const fragment of requiredFragments) {
    const foundAt = candidate.indexOf(fragment, searchFrom);
    if (foundAt < 0) problems.push(`fragment missing or misordered: ${fragment}`);
    else searchFrom = foundAt + fragment.length;
  }
  if (problems.length > 0) reject(problems.join("; "));
}

function publish(): void {
  inspect(breakfastLine);
  const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  ensureFolder(destinationFolder, { recursive: true });
  const destinationFile = joinPath(destinationFolder, "entry.txt");
  saveText(destinationFile, breakfastLine + "\n", "utf8");
  const roundTrip = readBack(destinationFile, "utf8");
  if (roundTrip !== breakfastLine + "\n") reject("saved entry differs from the breakfast line");
  process.stdout.write(breakfastLine + "\n");
}

publish();
