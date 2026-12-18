import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPersonalPosts, getPostUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPersonalPosts();
  return rss({
    title: '随便说哈',
    description: '咪崽的个人博客 — 记录生活、读书、思考与远行。',
    site: context.site ?? 'https://xlagrange.github.io',
    items: posts.slice(0, 30).map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.excerpt,
      link: getPostUrl(post),
      categories: post.data.tags,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
