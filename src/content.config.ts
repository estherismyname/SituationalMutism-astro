import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.string(),
    description: z.string(),
    author: z.string().default('Esther'),
    author_url: z.string().optional(),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    category: z.enum(['understanding', 'support', 'helps']),
    featured: z.string().optional(),
    meta_title: z.string().optional(),
    target_keyword: z.string().optional(),
  }),
});

export const collections = { posts };
