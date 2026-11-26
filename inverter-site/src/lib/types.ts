/**
 * Types for site.config.ts.
 *
 * Every visible text is a `Text` object: { ar: '...' }. The site is Arabic-only for now;
 * adding English later means adding `en: '...'` next to each `ar` and an English route.
 */
export type Lang = 'ar' | 'en';
export type Text = { ar: string; en?: string };

export type Weekday = 'sat' | 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri';
/** ['09:00', '18:00'] in 24h time, or null when closed. */
export type DayHours = [open: string, close: string] | null;

export type Photo = {
  /** Path inside /public, e.g. '/images/inverter/storefront-ev.jpg'. */
  src: string;
  alt: Text;
  /** Size of the original file in pixels (used to reserve space while it loads). */
  width: number;
  height: number;
  /** Which part stays visible when the photo is cropped, CSS object-position, e.g. '50% 35%'. */
  focus?: string;
  /** Optional line shown with the photo (gallery). */
  caption?: Text;
};

export type ServiceIcon = 'inverter' | 'chip' | 'battery' | 'ev' | 'hybrid' | 'wrench' | 'scan';

export type Service = {
  /** Short id used by the car pages (`car.services`). */
  id: string;
  icon: ServiceIcon;
  title: Text;
  /** The main service: shown first, in a large card with `images.feature` beside it. */
  featured?: boolean;
};

export type Car = {
  /** Address of the car page: /cars/<slug>/ (lowercase latin letters, digits and dashes). */
  slug: string;
  /** Arabic name as people say it: 'نيسان ليف'. */
  name: Text;
  /** Name as written on the car: 'Nissan Leaf'. */
  latin: string;
  /** Service ids shown on the car page as "common services". */
  services: string[];
  /** Photo beside the page title. Default: images.hero. */
  photo?: Photo;
};

export type Review = {
  author: string;
  /** Copied exactly from Google. Line breaks (\n) are kept on the card. */
  text: string;
  /** Star rating given on Google (1–5). */
  rating?: 1 | 2 | 3 | 4 | 5;
};

export type SiteConfig = {
  /** Public URL without trailing slash, e.g. 'https://inverter-ev.netlify.app'. Empty = detected on Netlify / Vercel. */
  siteUrl: string;
  /**
   * false = every page gets <meta name="robots" content="noindex"> (demo / before client approval).
   * Set to true when the client approves the site, then rebuild.
   */
  indexable: boolean;
  lang: Lang;
  name: Text;
  /** Latin name, e.g. 'Electronic Inverter Center'. */
  shortName: string;
  colors: {
    /** Page background */
    background: string;
    /** Cards and alternate sections */
    surface: string;
    /** Borders and dividers */
    border: string;
    /** Body text and strong text */
    text: string;
    /** Secondary text */
    textMuted: string;
    /** Headings and links */
    brand: string;
    /** Main buttons and accents (the charging cable) */
    accent: string;
    /** Text on accent buttons */
    accentText: string;
    /** Header, footer and mobile bar background */
    dark: string;
    /** Review stars */
    star: string;
  };
  images: {
    /** Logo on a black background, used on the dark header and footer. */
    logo: Photo;
    hero: Photo;
    /** Photo beside the main (featured) service. */
    feature: Photo;
    gallery: Photo[];
    /** Social preview image, 1200×630 JPG (shown when the link is shared on WhatsApp etc.). */
    og: string;
    /** Square PNG icons for browser tabs and phone home screens. */
    icon: string;
    appleIcon: string;
  };
  seo: { title: Text; description: Text };
  hero: { headline: Text; subline: Text };
  rating: {
    /** Average shown on Google, as text: '4.5'. */
    value: string;
    /** Number of reviews as shown: '+80'. */
    count: string;
  };
  booking: {
    /** WhatsApp number that receives bookings, international digits: '962799902595'. */
    whatsapp: string;
    /** Number for the "Call" buttons, local format: '0799902595'. */
    phone: string;
    /** First line of every WhatsApp message sent from the site. */
    messagePrefix: string;
    /** Options of the "المشكلة" list in the booking form. */
    problems: Text[];
  };
  services: Service[];
  cars: Car[];
  reviews: {
    googleUrl: string;
    items: Review[];
  };
  location: {
    /** Area as shown on the site: 'ماركا – عمّان'. */
    address: Text;
    /** Locality / region for search engines. */
    locality: Text;
    region: Text;
    /** Exact Google Maps link (used by every "الاتجاهات" button). */
    mapsUrl: string;
    /** `src` of the Google Maps iframe (Google Maps → Share → Embed a map → copy the src="…"). */
    mapEmbedUrl: string;
  };
  hours: Record<Weekday, DayHours>;
  weekStartsOn: Weekday;
};
