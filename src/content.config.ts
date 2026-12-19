import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const stringList = z
  .union([z.string(), z.array(z.string()), z.null(), z.undefined()])
  .transform((val) => {
    if (!val) return [];
    if (Array.isArray(val)) {
      return val.map((item) => String(item).trim()).filter(Boolean);
    }
    return val
      .split(/\s+/)
      .map((item) => item.trim())
      .filter(Boolean);
  });

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    tags: stringList,
    categories: stringList,
    section: z.enum(['blog', 'leetcode']).optional(),
    legacyUrl: z.string().optional(),
    excerpt: z.string().optional(),
  }),
});

export const collections = { blog };
