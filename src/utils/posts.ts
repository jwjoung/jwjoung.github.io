import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getSeries(posts: Post[], series: string): Post[] {
  return posts
    .filter((p) => p.data.series === series)
    .sort((a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
}

// Base-aware internal link, so the site works at / or under a sub-path.
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

export const postHref = (post: Post) => href(`/posts/${post.id}/`);

const dateFmt = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'Asia/Seoul',
});

export function formatDate(date: Date): string {
  // "2026. 12. 01." -> "2026-12-01"
  return dateFmt.format(date).replace(/\.\s?/g, '-').replace(/-$/, '');
}

// Korean prose reads at roughly 500 characters per minute; code is skimmed, so it is excluded.
export function readingMinutes(body: string | undefined): number {
  if (!body) return 1;
  const prose = body.replace(/```[\s\S]*?```/g, '').replace(/\s+/g, '');
  return Math.max(1, Math.round(prose.length / 500));
}
