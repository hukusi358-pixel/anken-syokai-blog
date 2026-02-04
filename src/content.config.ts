import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    description: z.string(),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    author: z.string().default("管理人"),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
