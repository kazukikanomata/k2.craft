import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIES, type CategoryName } from "./constants/index.ts";

const blog = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/blog",
    // 記事は公開年のフォルダ(blog/<yyyy>/<slug>.md)に置くが、URLは/blog/<slug>のままにするため年をidに含めない
    generateId: ({ entry }) => entry.replace(/^.*\/|\.md$/g, ""),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(120),
    category: z.array(z.enum(Object.keys(CATEGORIES) as [CategoryName, ...CategoryName[]])).default([]),
    icon: z.emoji(),
    publishedAt: z.coerce.date(),
    published: z.boolean().default(true),
  }),
});

export const collections = { blog };
