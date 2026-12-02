import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(repoDir, "POST.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const targetFile = join(outputDir, "POST.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceFile, targetFile);
console.log(`Bubble Pop Frenzy post link written to ${targetFile}`);
