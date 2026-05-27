import { defineCollection, z } from 'astro:content';

const programsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    description: z.string(),
    tag: z.string(),
  })
});

const resourcesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    type: z.enum(['Video', 'PDF', 'Podcast', 'Playlist']),
    level: z.enum(['Beginner', 'Intermediate', 'Advanced', 'All Levels']),
    author: z.string(),
    meta_info: z.string(),
    thumbnail_text: z.string().optional(),
    link: z.string().optional(),
  })
});

const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    thumbnail: z.string().optional(),
  })
});

const teachersCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    role: z.string(),
    initials: z.string(),
    image: z.string().optional(),
    bio: z.string(),
    languages: z.array(z.string()),
  })
});

export const collections = {
  'programs': programsCollection,
  'resources': resourcesCollection,
  'posts': postsCollection,
  'teachers': teachersCollection,
};
