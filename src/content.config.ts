import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    keywords: z.string().optional(),
    category: z.enum([
      'recommendations',
      'budget',
      'clients-guides',
      'tech-unlock',
      'wiki-safety',
    ]),
    tags: z.array(z.string()).default([]),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('老王测评'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    readingTime: z.string().optional(),
    wordCount: z.string().optional(),
    badgeLabel: z.string().optional(),
    legacyPath: z.string().optional(),
  }),
});

export const collections = { posts };
