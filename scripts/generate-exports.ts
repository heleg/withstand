import { join } from "node:path";

import { Glob } from "bun";

const srcDir = join(import.meta.dirname, "../src");

// Each entry maps a source directory to the index.ts it is re-exported from.
// "common" goes to the root entry (`withstand`), the rest become subpath
// entries (`withstand/<dir>`).
// Directories not listed here (e.g. internal) stay out of the public API.
const entries = [
  { sourceDir: "common", indexDir: "" },
  { sourceDir: "react", indexDir: "react" },
];

// Find all TypeScript files, excluding declaration files (*.d.ts) and index.ts files.
// Test files (*.test.ts) are filtered out below.
// See bun docs for glob: https://bun.com/docs/runtime/glob
const glob = new Glob("**/!(*.d|index).ts");

for (const { sourceDir, indexDir } of entries) {
  const files = await Array.fromAsync(
    glob.scan({ cwd: join(srcDir, sourceDir) }),
  );

  const importPrefix = indexDir === sourceDir ? "./" : `./${sourceDir}/`;

  await Bun.write(
    join(srcDir, indexDir, "index.ts"),
    files
      .filter((file) => !file.endsWith(".test.ts"))
      .sort()
      .map((file) => file.replace(/\.ts$/, ""))
      .map((file) => `export * from "${importPrefix}${file}";`)
      .join("\n") + "\n",
  );
}
