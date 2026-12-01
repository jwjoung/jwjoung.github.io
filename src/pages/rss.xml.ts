import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../site.config';
import { getPosts } from '../utils/posts';

// Full-content feed: readers can read the whole post in their RSS reader.
export async function GET(context: APIContext) {
  const posts = await getPosts();
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: new URL(`${base}/`, context.site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `${base}/posts/${post.id}/`,
      categories: post.data.tags,
      content: post.rendered?.html,
    })),
    customData: '<language>ko</language>',
  });
}
