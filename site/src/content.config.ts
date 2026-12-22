import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().min(20).max(120),
    // <title> tag; keep under ~60 characters. Falls back to title.
    seoTitle: z.string().max(65).optional(),
    description: z.string().min(70).max(240),
    category: z.enum(['models', 'policy', 'india', 'infrastructure', 'safety', 'business', 'research', 'guides']),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    reviewer: z.string().optional(),
    // Date the named reviewer actually checked the article against its sources. Fill in only from
    // the reviewer's own record; the byline shows it when present.
    reviewedAt: z.coerce.date().optional(),
    // Slug of a real person in src/data/people.ts who wrote the article.
    author: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    takeaways: z.array(z.string()).min(2).max(6),
    // Optional "what we know" panel. Fill it only from claims already sourced in the article body,
    // keeping the [n] source numbers. Mark rows that are open questions with uncertain: true.
    evidence: z.array(z.object({
      label: z.string(),
      items: z.array(z.string()).min(1),
      uncertain: z.boolean().default(false),
    })).optional(),
    // The author's own short opinion, shown under their photo. Only text they wrote themselves:
    // never draft, paraphrase or generate it.
    whyItMatters: z.string().min(40).max(700).optional(),
    type: z.enum(['article', 'guide', 'brief']).default('article'),
    draft: z.boolean().default(false),
    // Keep the page live for readers and internal links, but ask search engines not to index it.
    // It is also left out of the sitemaps and llms.txt.
    noindex: z.boolean().default(false),
  }),
});

export const collections = { articles };
