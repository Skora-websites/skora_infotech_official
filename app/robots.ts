import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/utils';

const siteUrl = getSiteUrl();

export default function robots(): MetadataRoute.Robots {
  const disallow = ['/admin', '/admin/', '/api/'];
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      { userAgent: 'GPTBot', allow: '/', disallow },
      { userAgent: 'ClaudeBot', allow: '/', disallow },
      { userAgent: 'PerplexityBot', allow: '/', disallow },
      { userAgent: 'Google-Extended', allow: '/', disallow },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
