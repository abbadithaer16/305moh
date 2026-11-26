import type { Metadata } from 'next';
import { absoluteUrl, lang, site, t } from './site';

/** Title, description, canonical and social preview for one page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName: t(site.name),
      title,
      description,
      locale: lang === 'ar' ? 'ar_JO' : 'en_US',
      images: [{ url: site.images.og, width: 1200, height: 630, alt: t(site.name) }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [site.images.og] },
  };
}
