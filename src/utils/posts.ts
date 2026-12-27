import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function postHref(post: BlogPost): string {
  return `/blog/${post.id}/`;
}

export function tagHref(tag: string): string {
  return `/tags/${encodeURIComponent(tag)}/`;
}

export function collectTags(posts: BlogPost[]): Map<string, BlogPost[]> {
  const tags = new Map<string, BlogPost[]>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      const list = tags.get(tag) ?? [];
      list.push(post);
      tags.set(tag, list);
    }
  }

  return new Map(
    [...tags.entries()].sort(([a], [b]) => a.localeCompare(b, 'zh-CN')),
  );
}

export function groupPostsByYear(posts: BlogPost[]): [string, BlogPost[]][] {
  const groups = new Map<string, BlogPost[]>();

  for (const post of posts) {
    const year = String(post.data.pubDate.getFullYear());
    const list = groups.get(year) ?? [];
    list.push(post);
    groups.set(year, list);
  }

  return [...groups.entries()].sort(([a], [b]) => Number(b) - Number(a));
}
