import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const casos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/casos' }),
  schema: z.object({
    titulo: z.string(),
    bajada: z.string(),
    ficha: z.array(z.object({ etiqueta: z.string(), valor: z.string() })),
    pendientes: z.array(z.string()).default([]),
  }),
});

const casosSimple = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/casos-simple' }),
});

export const collections = { casos, casosSimple };
