import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Tidak — yang sudah 4 miliar tahun keliling dunia kalah sombong sama yang baru 2 menit dari keran.";

const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140 || LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error(`entry line fails gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
