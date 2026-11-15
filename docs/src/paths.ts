// Docs pages are collected from the whole repository (paths are relative to it):
// API pages live next to the source files, site-only pages live in docs/content.
export const REPO_ROOT = "..";

export const SOURCE_PATTERNS = ["src/common/*/*.md", "src/react/*.md"];
export const PAGE_PATTERNS = ["docs/content/**/*.{md,mdx}"];

// src/common/array/oneOf.md -> array/oneof
// src/react/cssVars.md      -> react/cssvars
// docs/content/index.mdx    -> index
export const toPageId = (path: string) =>
  path
    .replace(/\.mdx?$/, "")
    .replace(/^src\/common\//, "")
    .replace(/^src\//, "")
    .replace(/^docs\/content\//, "")
    .toLowerCase();
