import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    publishedDate: z.coerce.date(),
    category: z.enum(['Engineering', 'Training', 'Equipment', 'Planning', 'Lessons learned']),
    draft: z.boolean().default(false),
    image: z.object({
      src: z.string().regex(/^\/(?!\/)/, 'Use a self-hosted image path.'),
      alt: z.string().min(1),
    }).optional(),
  }),
});

export const collections = { journal };
