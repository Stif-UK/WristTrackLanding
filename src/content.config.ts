import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const showcase = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/showcase' }),
  schema: z.object({
    title: z.string().min(3).max(80),
    author: z.string().min(2).max(60),
    authorUrl: z.string().url().optional(),
    category: z.enum([
      'AI Prompt / MCP',
      'Power BI',
      'Google Sheets',
      'Grafana',
      'Home Assistant',
      'Script / CLI',
      'Web Dashboard',
    ]),
    summary: z.string().min(10).max(260),
    url: z.string().url(),
    repoUrl: z.string().url().optional(),
    tierRequired: z.enum(['API & AI Access', 'Data API', 'Pro (AI Agent)']),
    tags: z.array(z.string().max(24)).max(6).default([]),
    featured: z.boolean().default(false),
    addedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  }),
});

export const collections = {
  showcase,
};
