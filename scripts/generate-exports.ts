import { join } from "node:path";

import { Glob } from "bun";

const srcDir = join(import.meta.dirname, "../src");

// Find all TypeScript files, excluding declaration files (*.d.ts) and index.ts files.
// Test files (*.test.ts) are filtered out below.
// Internal helpers and drafts are excluded from the public API.
// See bun docs for glob: https://bun.com/docs/runtime/glob
const glob = new Glob("**/!(*.d|index).ts");

const files = await Array.fromAsync(glob.scan({ cwd: srcDir }));

const excludedDirs = ["internal/", "drafts/"];

await Bun.write(
  join(srcDir, "index.ts"),
  files
    .filter((file) => !excludedDirs.some((dir) => file.startsWith(dir)))
    .filter((file) => !file.endsWith(".test.ts"))
    .sort()
    .map((file) => file.replace(/\.ts$/, ""))
    .map((file) => `export * from "./${file}";`)
    .join("\n") + "\n",
);
