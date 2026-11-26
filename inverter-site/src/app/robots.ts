import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

/*
 * Crawling stays allowed even while the site is a demo: search engines must be able to read
 * the <meta name="robots" content="noindex"> on each page (site.config.ts → indexable: false).
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: absoluteUrl('/sitemap.xml') };
}
