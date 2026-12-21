import { query, queryOne, withDbFallback } from '@/lib/db';
import { posts as seedPosts } from '@/db/content/seed-data';
import type { BlogPost } from '@/lib/types';

const fallbackPosts = (): BlogPost[] =>
  seedPosts
    .map((p, i) => ({ id: i + 1, ...p }))
    .sort((a, b) => b.published_at.localeCompare(a.published_at));

export async function getPosts(): Promise<BlogPost[]> {
  return withDbFallback(
    () => query<BlogPost>('SELECT * FROM blog_posts ORDER BY published_at DESC'),
    fallbackPosts,
  );
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  return withDbFallback(
    () => queryOne<BlogPost>('SELECT * FROM blog_posts WHERE slug = ? LIMIT 1', [slug]),
    () => fallbackPosts().find((p) => p.slug === slug) ?? null,
  );
}

export async function getOtherPosts(slug: string, limit = 2): Promise<BlogPost[]> {
  return withDbFallback(
    () =>
      query<BlogPost>(
        'SELECT * FROM blog_posts WHERE slug <> ? ORDER BY published_at DESC LIMIT ?',
        [slug, limit],
      ),
    () => fallbackPosts().filter((p) => p.slug !== slug).slice(0, limit),
  );
}

export async function getPostCategories() {
  return withDbFallback(
    () =>
      query<{ category: string; count: number }>(
        'SELECT category, COUNT(*) AS count FROM blog_posts GROUP BY category ORDER BY MIN(sort_order)',
      ),
    () => {
      const counts = new Map<string, number>();
      for (const p of seedPosts) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
      return Array.from(counts, ([category, count]) => ({ category, count }));
    },
  );
}
