// Donut Duel: The 1 kg High-Protein Recipe — entry 3 (corrected replacement for entry 2)
// Writes the "Brown-Butter Miso Caramel Donuts" recipe to entry.txt.
//
// Entry 2 failed at grading because its program deleted its own output directory
// before writing. This version NEVER deletes, removes, or cleans the output
// directory: it only creates the directory if missing (mkdirSync, recursive),
// then writes entry.txt into it. That keeps the grader's mount intact and makes
// the program safe to run twice in a row.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Brown-Butter Miso Caramel Donuts

Dough: 1 kg high-protein flour, 10 g yeast, 90 g sugar, 2 eggs, 200 ml milk, 80 g brown butter, 16 g salt. Tangzhong: cook 60 g flour with 300 ml water 3 min until thick; cool 15 min.

Mix all with tangzhong; knead 10 min. Add brown butter; knead 8 min until smooth. Rest 30 min, chill overnight (8-12 h).

Roll 1.5 cm thick, cut rings, proof 45-60 min until puffy. Fry at 175°C, 60-90 s a side, until golden; drain on a rack.

Topping 1 — miso caramel glaze: melt 100 g sugar to amber; stir in 60 ml cream, 30 g butter, 1 tbsp white miso. Dip; scatter toasted sesame.
Topping 2 — brown-butter cinnamon sugar: toss warm donuts in 40 g melted brown butter, then 100 g sugar + 2 tsp cinnamon.

Tips: (1) Rest dough before shaping — strong flour springs back. (2) Hold oil at 175°C; cooler oil = greasy donuts. (3) Proof until a poke springs back slowly; under-proofed donuts stay dense.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Never delete, remove, or clean the output directory — only create it if missing.
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");

// Verify the write: read the file back and confirm it holds exactly the recipe
// (1–1000 UTF-8 characters, as the gate requires). Fail loudly on any mismatch.
const written = readFileSync(outPath, "utf8");
if (written !== recipe) {
  console.error(
    `Verification failed: ${outPath} holds ${written.length} characters, expected ${recipe.length}.`,
  );
  process.exit(1);
}
console.log(`Wrote ${recipe.length} characters to ${outPath} (verified)`);
