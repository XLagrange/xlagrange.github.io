import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPersonalPosts, getPostDate, getPostExcerpt, getPostUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPersonalPosts();
  return rss({
    title: '随便说哈',
    description: '咪崽的个人博客',
    site: context.site ?? 'https://xlagrange.github.io',
    items: posts.slice(0, 30).map((post) => ({
      title: post.data.title,
      pubDate: getPostDate(post),
      description: getPostExcerpt(post),
      link: getPostUrl(post),
      categories: post.data.tags,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
