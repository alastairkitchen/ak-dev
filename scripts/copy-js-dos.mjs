import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const from = join(root, "node_modules", "js-dos", "dist");
const to = join(root, "public", "js-dos");

const files = [
  "js-dos.js",
  "js-dos.css",
  "emulators/emulators.js",
  "emulators/wdosbox.js",
  "emulators/wdosbox.wasm",
  "emulators/wlibzip.js",
  "emulators/wlibzip.wasm",
];

for (const file of files) {
  mkdirSync(dirname(join(to, file)), { recursive: true });
  cpSync(join(from, file), join(to, file));
}
