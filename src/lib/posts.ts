import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

function parseFilenameParts(id: string): { dateStr?: string; slug: string } {
  const base = id.replace(/\.md$/i, '').split('/').pop() || id;
  const match = base.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  if (match) {
    return { dateStr: match[1], slug: match[2] };
  }
  return { slug: base };
}

export function getPostDate(post: BlogPost): Date {
  if (post.data.date instanceof Date && !Number.isNaN(post.data.date.getTime())) {
    return post.data.date;
  }
  const { dateStr } = parseFilenameParts(post.id);
  if (dateStr) {
    return new Date(`${dateStr}T00:00:00Z`);
  }
  return new Date(0);
}

export function getPostPath(post: BlogPost): string {
  if (post.data.legacyUrl && post.data.legacyUrl.trim()) {
    return post.data.legacyUrl.trim().replace(/^\/+|\.html$/g, '');
  }
  const { dateStr, slug } = parseFilenameParts(post.id);
  const date = getPostDate(post);
  const y = dateStr ? dateStr.slice(0, 4) : String(date.getUTCFullYear());
  const m = dateStr ? dateStr.slice(5, 7) : String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = dateStr ? dateStr.slice(8, 10) : String(date.getUTCDate()).padStart(2, '0');
  const catPrefix = post.data.categories.length > 0 ? `${post.data.categories.join('/')}/` : '';
  return `${catPrefix}${y}/${m}/${d}/${slug}`;
}

export function getPostUrl(post: BlogPost): string {
  return `/${getPostPath(post)}.html`;
}

export function getPostSection(post: BlogPost): 'blog' | 'leetcode' {
  if (post.data.section) return post.data.section;
  return post.data.tags.some((t) => t.toLowerCase() === 'leetcode') ? 'leetcode' : 'blog';
}

export function extractExcerpt(body: string | undefined): string {
  if (!body) return '';
  const part = body.includes('<!--more-->') ? body.split('<!--more-->')[0] : body;
  const cleaned = part
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

  const lines: string[] = [];
  for (const rawLine of cleaned.split(/\r?\n/)) {
    let line = rawLine.trim();
    if (!line || line.startsWith('$$')) continue;
    line = line
      .replace(/^#{1,6}\s+/, '')
      .replace(/^>\s*/, '')
      .replace(/^[-*+]\s+/, '')
      .replace(/^\d+\.\s+/, '')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/\$([^$]+)\$/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    if (line) lines.push(line);
  }

  const text = lines.join(' ').replace(/\s+/g, ' ').trim();
  if (text.length > 130) {
    return `${text.slice(0, 128).replace(/[ ,，。;；:：]+$/, '')}…`;
  }
  return text;
}

export function getPostExcerpt(post: BlogPost): string {
  if (post.data.excerpt && post.data.excerpt.trim()) {
    return post.data.excerpt.trim();
  }
  return extractExcerpt(post.body);
}

export function sortPostsDesc(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const diff = getPostDate(b).getTime() - getPostDate(a).getTime();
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
  return posts.filter((p) => getPostSection(p) === 'blog');
}

export async function getLeetCodePosts(): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => getPostSection(p) === 'leetcode');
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
    const year = getPostDate(post).getUTCFullYear();
    const list = map.get(year) || [];
    list.push(post);
    map.set(year, list);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, items]) => ({ year, posts: items }));
}
