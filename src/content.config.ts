import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  // Keep the old product and partner entries out of the client portfolio.
  loader: glob({ pattern: ['**/*.md', '!membase.md', '!urroz.md'], base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int().default(100),
    role: z.string(),
    status: z.string(),
    credits: z.string(),
    cover: z.literal('storefront').optional(),
    socialImage: z.string(),
    service: z.string(),
    summary: z.string(),
    lead: z.string().optional(),
    url: z.url().optional(),
    testimonial: z.object({ quote: z.string(), author: z.string() }).optional()
  })
});

export const collections = { work };
