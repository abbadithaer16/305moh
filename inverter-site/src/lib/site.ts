import { existsSync } from 'node:fs';
import path from 'node:path';
import config from '@site';
import { getDictionary } from './dictionary';
import { waHref, withPrefix } from './phone';
import type { Car, Lang, Service, SiteConfig, Text, Weekday } from './types';

export const site: SiteConfig = config;
export const lang: Lang = site.lang;
export const dict = getDictionary(lang);

/** Text in the site's language (falls back to Arabic). */
export function t(text: Text): string {
  return text[lang] ?? text.ar;
}

/* ── Phone numbers & links ─────────────────────────────────────────────── */

export { internationalDigits, telHref, waHref } from './phone';

/** WhatsApp link to the shop. Every message starts with booking.messagePrefix ("حجز من الموقع ✅"). */
export function bookingWhatsApp(message: string = dict.generalMessage): string {
  return waHref(site.booking.whatsapp, withPrefix(site.booking.messagePrefix, message));
}

export const directionsUrl = site.location.mapsUrl;

/* ── Services & cars ───────────────────────────────────────────────────── */

export function serviceById(id: string): Service | undefined {
  return site.services.find((s) => s.id === id);
}

export function carBySlug(slug: string): Car | undefined {
  return site.cars.find((c) => c.slug === slug);
}

export function carPath(car: Car): string {
  return `/cars/${car.slug}/`;
}

/** "نيسان ليف (Nissan Leaf)" – used in WhatsApp messages and the booking form. */
export function carLabel(car: Car): string {
  return `${t(car.name)} (${car.latin})`;
}

/* ── URLs ─────────────────────────────────────────────────────────────────── */

/**
 * Public address of the site, used in search results, sitemap and WhatsApp/Facebook previews.
 * Order: site.config.ts `siteUrl` → NEXT_PUBLIC_SITE_URL → Netlify (URL) → Vercel → localhost.
 */
export function siteUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL || // set by Netlify on every build: the site's main address
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    '';
  return (site.siteUrl || fromEnv || 'http://localhost:3000').replace(/\/$/, '');
}

if (process.env.NODE_ENV === 'production' && siteUrl().startsWith('http://localhost')) {
  console.warn(
    '\n⚠ siteUrl is not set: links in Google and WhatsApp previews will point to localhost.\n' +
      "  Set siteUrl in site.config.ts (e.g. 'https://inverter-ev.netlify.app'), or build on Netlify/Vercel.\n",
  );
}

export function absoluteUrl(p: string): string {
  return `${siteUrl()}${p}`;
}

/* ── Opening hours ────────────────────────────────────────────────────────── */

const week: Weekday[] = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];

function orderedWeek(): Weekday[] {
  const i = week.indexOf(site.weekStartsOn);
  return [...week.slice(i), ...week.slice(0, i)];
}

function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-JO-u-nu-latn' : 'en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2024, 0, 1, h, m)));
}

export type HoursRow = { days: string; hours: string; closed: boolean };

/** Groups consecutive days with the same hours: "السبت – الخميس · 9:00 ص – 6:00 م". */
export function hoursRows(): HoursRow[] {
  const rows: { from: Weekday; to: Weekday; key: string }[] = [];
  for (const day of orderedWeek()) {
    const h = site.hours[day];
    const key = h ? h.join('-') : 'closed';
    const last = rows.at(-1);
    if (last && last.key === key) last.to = day;
    else rows.push({ from: day, to: day, key });
  }
  return rows.map(({ from, to, key }) => {
    const h = site.hours[from];
    return {
      days: from === to ? dict.weekdays[from] : `${dict.weekdays[from]} – ${dict.weekdays[to]}`,
      hours: h ? `${formatTime(h[0])} – ${formatTime(h[1])}` : dict.location.closed,
      closed: key === 'closed',
    };
  });
}

const schemaDay: Record<Weekday, string> = {
  sat: 'Saturday',
  sun: 'Sunday',
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
};

export function openingHoursSpecification() {
  return orderedWeek()
    .filter((d) => site.hours[d])
    .map((d) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: schemaDay[d],
      opens: site.hours[d]![0],
      closes: site.hours[d]![1],
    }));
}

/* ── Config checks (stop the build with a clear message) ─────────────────── */

function validate(c: SiteConfig) {
  const problems: string[] = [];
  const phone = /^0\d{8,9}$|^\+?962\d{8,9}$/;
  if (!phone.test(c.booking.phone)) problems.push(`booking.phone "${c.booking.phone}" should look like 0799902595.`);
  if (!/^962\d{8,9}$/.test(c.booking.whatsapp)) {
    problems.push(`booking.whatsapp "${c.booking.whatsapp}" should be digits only, like 962799902595.`);
  }
  if (!c.booking.messagePrefix.trim()) problems.push('booking.messagePrefix must not be empty.');
  for (const [key, value] of Object.entries(c.colors)) {
    if (!/^#[0-9a-f]{6}$/i.test(value)) problems.push(`colors.${key} must be a 6-digit hex colour like #1E6FD9.`);
  }
  if (c.services.filter((s) => s.featured).length !== 1) problems.push('services: mark exactly one service with featured: true.');
  const ids = new Set(c.services.map((s) => s.id));
  const slugs = new Set<string>();
  c.cars.forEach((car, i) => {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(car.slug)) problems.push(`cars[${i}].slug "${car.slug}" should be lowercase latin, like nissan-leaf.`);
    if (slugs.has(car.slug)) problems.push(`cars[${i}].slug "${car.slug}" is used twice.`);
    slugs.add(car.slug);
    for (const s of car.services) if (!ids.has(s)) problems.push(`cars[${i}].services: unknown service id "${s}".`);
  });
  for (const u of [c.location.mapsUrl, c.location.mapEmbedUrl, c.reviews.googleUrl]) {
    if (!/^https:\/\//.test(u)) problems.push(`"${u}" should be a full https:// link.`);
  }
  const photos = [c.images.logo, c.images.hero, c.images.feature, ...c.images.gallery];
  const files = photos.map((p) => p.src);
  files.push(c.images.og, c.images.icon, c.images.appleIcon);
  for (const f of files) {
    if (!existsSync(path.join(process.cwd(), 'public', f))) problems.push(`Image not found: public${f}`);
  }
  if (problems.length) {
    throw new Error(`\n\nsite.config.ts has ${problems.length} problem(s):\n  - ${problems.join('\n  - ')}\n`);
  }
}

validate(site);
