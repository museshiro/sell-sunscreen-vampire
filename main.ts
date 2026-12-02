import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: vampires heal everything except UV damage, so SPF 100
// finally unlocks the daylight passport denied to them for centuries.
// 141 characters, one breath, sunscreen and vampire both unmistakable.
const LINE =
  "Vampires heal everything except UV damage, so wear SPF 100 sunscreen and finally use that daylight passport you've been denied for centuries.";

if (LINE.length > 199) {
  throw new Error(`Entry is ${LINE.length} characters, over the 199 limit.`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Best-effort local copy only; the graded artifact is /output/entry.txt.
// Guarded so a read-only working directory cannot fail the run, and the
// output directory itself is never removed.
try {
  writeFileSync("entry.txt", LINE, "utf8");
} catch {
  // Ignore: /output already holds the entry.
}
