import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export function getPostUrl(post: BlogPost): string {
  return `/${post.data.legacyUrl}.html`;
}

export function sortPostsDesc(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    if (diff !== 0) return diff;
    return b.id.localeCompare(a.id);
  });
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog');
  return sortPostsDesc(posts);
}

export async function getPersonalPosts(): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => p.data.section === 'blog');
}

export async function getLeetCodePosts(): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => p.data.section === 'leetcode');
}

export function estimateReadingMinutes(body: string | undefined): number {
  if (!body) return 1;
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  const cjkCount = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
  const wordCount = (cleaned.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;
  const minutes = Math.ceil(cjkCount / 360 + wordCount / 220);
  return Math.max(1, minutes);
}

export function formatDateISO(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateMonthDay(date: Date): string {
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${m}-${d}`;
}

export function formatDateChinese(date: Date): string {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  return `${y} 年 ${m} 月 ${d} 日`;
}

export function groupByYear(posts: BlogPost[]): Array<{ year: number; posts: BlogPost[] }> {
  const map = new Map<number, BlogPost[]>();
  for (const post of posts) {
    const year = post.data.date.getUTCFullYear();
    const list = map.get(year) || [];
    list.push(post);
    map.set(year, list);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, items]) => ({ year, posts: items }));
}
