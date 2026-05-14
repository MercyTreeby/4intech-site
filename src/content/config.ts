import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleZh: z.string().optional(),
    description: z.string(),
    descriptionZh: z.string().optional(),
    date: z.coerce.date(),
    tag: z.string().default('Insight'),
    tagZh: z.string().optional(),
    readTime: z.string().default('5 min read'),
  }),
});

export const collections = { blog };
