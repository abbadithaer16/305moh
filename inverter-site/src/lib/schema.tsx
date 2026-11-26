import {
  absoluteUrl,
  carPath,
  dict,
  directionsUrl,
  internationalDigits,
  openingHoursSpecification,
  serviceById,
  site,
  siteUrl,
  t,
} from './site';
import type { Car } from './types';

const businessId = () => `${siteUrl()}/#business`;

/** The shop: one AutoRepair for its single location. */
export function businessSchema() {
  return {
    '@type': 'AutoRepair',
    '@id': businessId(),
    name: t(site.name),
    alternateName: site.shortName,
    url: absoluteUrl('/'),
    logo: absoluteUrl(site.images.logo.src),
    image: [absoluteUrl(site.images.og), absoluteUrl(site.images.hero.src)],
    telephone: `+${internationalDigits(site.booking.phone)}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: t(site.location.locality),
      addressRegion: t(site.location.region),
      addressCountry: 'JO',
    },
    hasMap: directionsUrl,
    openingHoursSpecification: openingHoursSpecification(),
    knowsAbout: site.services.map((s) => t(s.title)),
  };
}

export function homeSchema() {
  return { '@context': 'https://schema.org', '@graph': [businessSchema()] };
}

/** Car page: the shop, a breadcrumb trail and the service offered for this model. */
export function carSchema(car: Car) {
  const url = absoluteUrl(carPath(car));
  const title = dict.cars.pageTitle(t(car.name));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessSchema(),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: dict.home, item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: title, item: url },
        ],
      },
      {
        '@type': 'Service',
        name: title,
        url,
        serviceType: car.services.map((id) => serviceById(id)).filter(Boolean).map((s) => t(s!.title)),
        provider: { '@id': businessId() },
        areaServed: { '@type': 'City', name: t(site.location.region) },
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
