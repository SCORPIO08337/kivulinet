import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(['Networking', 'Cybersecurity', 'Linux', 'Certifications']),
  lang: z.enum(['sw', 'en']),
  pubDate: z.coerce.date(),
});

const kamusi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kamusi' }),
  schema: articleSchema,
});

const miongozo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/miongozo' }),
  schema: articleSchema,
});

export const collections = { kamusi, miongozo };
