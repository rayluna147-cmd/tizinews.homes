import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    brandId: z.string(),
    brandName: z.string(),
    slug: z.string().optional(),
    displayRank: z.number(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    quickAnswer: z.string(),
    keywords: z.array(z.string()).default([]),
    author: z.string().default('TIZINEWS 编辑部'),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['recommend', 'clients', 'routes', 'guides', 'news']),
    subcategory: z.string().default('综合'),
    publishedAt: z.string(),
    updatedAt: z.string(),
    quickAnswer: z.string(),
    keywords: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    author: z.string().default('TIZINEWS 编辑部'),
    sources: z.array(z.object({
      label: z.string(),
      note: z.string(),
    })).default([]),
  }),
});

export const collections = { reviews, articles };
