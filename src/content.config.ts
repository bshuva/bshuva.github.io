import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const otherProjectsCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/otherProjects",
  }),
  schema: z.object({
    thumbnail: z.string(),
    title: z.string(),
    date: z.date(),
    categories: z.array(z.string()),
    archived: z.boolean().default(false),
  }),
});

const uxProjectsCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/uxProjects",
  }),
  schema: z.object({
    thumbnail: z.string(),
    title: z.string(),
    date: z.date(),
    categories: z.array(z.string()),
    archived: z.boolean().default(false),
  }),
});

const journalsCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/journals",
  }),
  schema: z.object({
    date: z.date(),
    title: z.string(),
    author: z.string(),
    excerpt: z.string(),
  }),
});

export const collections = {
  otherProjects: otherProjectsCollection,
  uxProjects: uxProjectsCollection,
  journals: journalsCollection,
};