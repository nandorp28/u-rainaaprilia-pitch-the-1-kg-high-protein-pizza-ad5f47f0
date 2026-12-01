// Pitch the 1 kg High-Protein Pizza — entry program.
// Writes the chosen pitch to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// Protein math (protein per 100 g): Greek yoghurt 10 g, flour 10 g,
// mozzarella 22 g, chicken breast 31 g, parmesan 35 g, tomato sauce ~1 g,
// peppers ~1 g. Build: 200 g yoghurt (20) + 250 g flour (25) +
// 150 g mozzarella (33) + 200 g chicken (62) + 50 g parmesan (17.5) +
// 100 g tomato sauce (1) + 50 g peppers (1) = 1,000 g pizza, ~159 g protein.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This 1 kg high-protein pizza starts with a dough of 200g Greek yoghurt and 250g flour — 45g of protein before a topping touches it. Then 100g tomato sauce, 150g mozzarella, 200g chicken breast and 50g parmesan: 159g of protein in all, baked 12 minutes at 220°C in a home oven. My flatmate swore she would eat only one slice, then ate three and blamed the crust. Shop-bought everything, one bowl, one tray — dinner that eats like a cheat meal and counts like a gym meal.";

if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
