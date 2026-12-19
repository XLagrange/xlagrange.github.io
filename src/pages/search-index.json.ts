import {
  formatDateISO,
  getAllPosts,
  getPostDate,
  getPostExcerpt,
  getPostSection,
  getPostUrl,
} from '../lib/posts';

export async function GET() {
  const posts = await getAllPosts();
  const payload = posts.map((post) => ({
    title: post.data.title,
    date: formatDateISO(getPostDate(post)),
    tags: post.data.tags,
    section: getPostSection(post),
    excerpt: getPostExcerpt(post),
    url: getPostUrl(post),
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
