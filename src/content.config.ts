import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const esquemaCaso = z.object({
  titulo: z.string(),
  bajada: z.string(),
  ficha: z.array(z.object({ etiqueta: z.string(), valor: z.string() })),
  pendientes: z.array(z.string()).default([]),
});

const casos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/casos' }),
  schema: esquemaCaso,
});

const casosSimple = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/casos-simple' }),
});

// Versión en inglés (la genera `npm run importar` desde Casos/EN del vault).
const casosEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/en/casos' }),
  schema: esquemaCaso,
});

const casosSimpleEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/en/casos-simple' }),
});

export const collections = { casos, casosSimple, casosEn, casosSimpleEn };
