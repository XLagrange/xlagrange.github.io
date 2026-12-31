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

const optionalDate = z.preprocess(
  (val) => (val === null || val === undefined || val === '' ? undefined : val),
  z.coerce.date().optional()
);

const optionalString = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((val) => {
    if (typeof val !== 'string') return undefined;
    const trimmed = val.trim();
    return trimmed ? trimmed : undefined;
  });

const optionalSection = z
  .union([z.enum(['blog', 'leetcode']), z.null(), z.undefined()])
  .transform((val) => val ?? undefined);

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.coerce.string(),
    date: optionalDate,
    tags: stringList,
    categories: stringList,
    section: optionalSection,
    legacyUrl: optionalString,
    excerpt: optionalString,
  }),
});

export const collections = { blog };
