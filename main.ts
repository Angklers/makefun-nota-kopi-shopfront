import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Nota & Kopi, No. 65 — one original shopfront picture (600x800), copied to entry.png in the output dir for the judge: giant receipt facade with red checkmark stamp, coffee cup on the roof, name on the sign, 65 at the door.
const description =
  "Shopfront of Nota & Kopi, number 65 on The Street: a warm teal-and-cream corner shop whose facade unrolls into a giant paper receipt stamped with a red checkmark, a steaming coffee cup on the roof, coffee-bean sacks and stacked delivery notebooks in the window. It audits corner-shop receipts and serves coffee.";

console.log(description);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
writeFileSync(join(outDir, "entry.txt"), description + "\n", "utf8");
