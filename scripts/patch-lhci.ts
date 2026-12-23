import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const file = join(
  dirname(require.resolve("@lhci/cli/package.json")),
  "src/open/open.js",
);
const original = "const open = require('open');";
const fixed = "const open = require('open').default;";
const source = readFileSync(file, "utf8");
if (source.includes(original)) {
  writeFileSync(file, source.replace(original, fixed));
} else if (!source.includes(fixed)) {
  throw new Error(
    "Lighthouse CI open compatibility patch no longer matches; review the override.",
  );
}
