import type { MetadataRoute } from 'next';
import { absoluteUrl, carPath, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
    ...site.cars.map((car) => ({ url: absoluteUrl(carPath(car)), changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
