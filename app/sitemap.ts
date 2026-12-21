import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/queries/blog';
import { getServices } from '@/lib/queries/services';
import { getCaseStudies } from '@/lib/queries/work';
import { getSiteUrl } from '@/lib/utils';

export const dynamic = 'force-dynamic';

const siteUrl = getSiteUrl();

const STATIC_ROUTES = [
  '/',
  '/services',
  '/work',
  '/healthcare',
  '/process',
  '/pricing',
  '/about',
  '/insights',
  '/contact',
  '/privacy',
  '/terms',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, cases, posts] = await Promise.all([
    getServices(),
    getCaseStudies(),
    getPosts(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === '/' || route === '/insights' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${siteUrl}/services/${s.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const caseEntries: MetadataRoute.Sitemap = cases.map((c) => ({
    url: `${siteUrl}/work/${c.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${siteUrl}/blog/${p.slug}`,
    lastModified: p.published_at ? new Date(`${p.published_at}T00:00:00Z`) : undefined,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...serviceEntries, ...caseEntries, ...postEntries];
}
