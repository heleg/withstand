import { globSync } from "node:fs";

import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

import { REPO_ROOT, SOURCE_PATTERNS, toPageId } from "./src/paths";

// One sidebar group per source folder that has at least one .md page.
// Starlight's `autogenerate` can't be used: it matches pages by their path
// inside src/content/docs, and these pages live next to the source files.
const groups = Map.groupBy(
  globSync(SOURCE_PATTERNS, { cwd: REPO_ROOT }).map(toPageId).sort(),
  (id) => id.split("/")[0]!,
);

const capitalize = (text: string) => text[0]!.toUpperCase() + text.slice(1);

export default defineConfig({
  site: "https://heleg.github.io",
  // GitHub Pages serves the site from /withstand, locally it lives at the root
  base: process.env.DOCS_BASE,
  integrations: [
    starlight({
      title: "withstand",
      description: "Lightweight, zero-dependency TypeScript utilities",
      logo: {
        light: "./src/assets/logo-light.svg",
        dark: "./src/assets/logo.svg",
      },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/custom.css"],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/heleg/withstand",
        },
      ],
      sidebar: [
        { label: "Getting started", slug: "index" },
        ...[...groups].map(([group, ids]) => ({
          label: capitalize(group),
          items: ids.map((id) => ({ slug: id })),
        })),
      ],
    }),
  ],
});
