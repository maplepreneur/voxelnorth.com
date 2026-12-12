import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    role: z.string(),
    summary: z.string(),
    url: z.url().optional(),
    testimonial: z.object({ quote: z.string(), author: z.string() }).optional()
  })
});

export const collections = { work };
