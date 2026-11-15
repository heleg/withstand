import { docsSchema } from "@astrojs/starlight/schema";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

import { PAGE_PATTERNS, REPO_ROOT, SOURCE_PATTERNS, toPageId } from "./paths";

export const collections = {
  docs: defineCollection({
    loader: glob({
      base: REPO_ROOT,
      pattern: [...SOURCE_PATTERNS, ...PAGE_PATTERNS],
      generateId: ({ entry }) => toPageId(entry),
    }),
    schema: docsSchema({
      extend: z.object({
        tags: z.array(z.string()).optional(),
      }),
    }),
  }),
};
