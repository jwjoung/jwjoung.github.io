import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PILLAR_IDS } from './site.config';

// Published posts live in src/content/posts (committed).
// Work-in-progress lives in drafts/ (git-ignored) and is loaded by `astro dev` only,
// so unreviewed notes about company work never reach the repo or the build.
const isDev = process.env.NODE_ENV !== 'production';

const fileSlug = ({ entry }: { entry: string }) =>
  entry.split('/').pop()!.replace(/\.(md|mdx)$/, '');

const posts = defineCollection({
  loader: glob({
    base: '.',
    pattern: ['src/content/posts/**/*.{md,mdx}', ...(isDev ? ['drafts/**/*.{md,mdx}'] : [])],
    generateId: fileSlug,
  }),
  schema: z.object({
    title: z.string(),
    // One or two sentences: who this is for and what they get. Used in lists, meta and RSS.
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    pillar: z.enum(PILLAR_IDS),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
    // Where the commands and numbers in this post were verified, e.g. "EKS 1.33, Karpenter 1.6".
    env: z.string().optional(),
    // How AI was used for this post, e.g. "교정, 다이어그램 초안". Omit if not used.
    ai: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
