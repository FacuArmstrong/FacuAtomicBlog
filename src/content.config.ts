import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    type: z.enum(["post", "twitt"]).default("post"),
    title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const fotos = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/fotos" }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
  }),
});

const tickets = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/tickets" }),
  schema: z.object({
    type: z.enum(["cine", "casa"]).default("cine"),
    title: z.string(),
    cine: z.string().default("Caballito"),
    poster: z.string().optional(),
    formato: z.string().optional(),
    rating: z.number().min(0.5).max(5),
    sala: z.string().optional(),
    asiento: z.string().optional(),
    hora: z.string().optional(),
    review: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
  }),
});

const biblioteca = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/biblioteca" }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    cover: z.string().optional(),
    grosor: z.enum(["fino", "medio", "grueso"]).default("medio"),
    lomoColor: z.string().default("azul"),
    formato: z.string().optional(),
    rating: z.number().min(0.5).max(5).optional(),
    review: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
  }),
});

const musica = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/musica" }),
  schema: z.object({
    title: z.string(),
    artist: z.string(),
    cover: z.string().optional(),
    spineImage: z.string().optional(),
    discImage: z.string().optional(),
    spotifyUrl: z.string().optional(),
    rating: z.number().min(0.5).max(5).optional(),
    review: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
  }),
});

export const collections = { blog, fotos, tickets, biblioteca, musica };
