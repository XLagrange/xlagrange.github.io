import { formatDateISO, getAllPosts, getPostUrl } from '../lib/posts';

export async function GET() {
  const posts = await getAllPosts();
  const payload = posts.map((post) => ({
    title: post.data.title,
    date: formatDateISO(post.data.date),
    tags: post.data.tags,
    section: post.data.section,
    excerpt: post.data.excerpt,
    url: getPostUrl(post),
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
