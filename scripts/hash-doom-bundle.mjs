import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const doom = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "doom",
);

const hash = createHash("sha256");
for (const file of ["doom.jsdos", "ALI.CFG"]) {
  hash.update(readFileSync(join(doom, file)));
}

writeFileSync(
  join(doom, "bundle-version.json"),
  JSON.stringify({ version: hash.digest("hex").slice(0, 12) }) + "\n",
);
