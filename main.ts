import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "The bowl was empty for nine seconds, so I have filed a formal complaint with the entire hallway.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
