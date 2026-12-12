import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
  }),
});

const fotos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: "./src/content/fotos" }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
  }),
});

const tickets = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: "./src/content/tickets" }),
  schema: z.object({
    title: z.string(),
    cine: z.string().default("Caballito"),
    rating: z.number().min(0.5).max(5),
    sala: z.string().optional(),
    asiento: z.string().optional(),
    review: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
  }),
});

export const collections = { blog, projects, fotos, tickets };
