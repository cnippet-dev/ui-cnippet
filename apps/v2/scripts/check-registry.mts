import { existsSync } from "node:fs";
import path from "node:path";
import { registry } from "../registry/index.js";

// Every registry item must have its built file in public/r, or its install
// command 404s. Reads the source registry, so a forgotten `registry:build`
// fails here too.
const missing = registry.items
  .map((item) => item.name)
  .filter(
    (name) => !existsSync(path.join(process.cwd(), "public/r", `${name}.json`)),
  );

if (missing.length) {
  console.error(
    `❌ ${missing.length} registry item(s) have no file in public/r. Run \`bun run registry:build\`:\n${missing.join("\n")}`,
  );
  process.exit(1);
}
console.log(`✅ All ${registry.items.length} registry items are in public/r`);
