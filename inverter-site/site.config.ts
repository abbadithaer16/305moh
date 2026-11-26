/**
 * ============================================================================
 *  SITE CONFIG — all business content lives here.
 *  Edit this file (and the photos in /public/images/inverter) to update the site.
 *  Every text is { ar: '...' } so English can be added later as { ar: '...', en: '...' }.
 * ============================================================================
 */
import type { Photo, SiteConfig } from './src/lib/types';

/** Nissan Leafs and a Kia Soul EV at the shop (plates hidden): gallery + those two car pages. */
const shopEvs: Photo = {
  src: '/images/inverter/storefront-ev.jpg',
  alt: { ar: 'سيارتا نيسان ليف وكيا سول EV أمام مداخل الورشة تحت لافتات مركز انفيرتر الإلكتروني' },
  caption: { ar: 'نيسان ليف وكيا سول EV أمام مركزنا في ماركا – عمّان.' },
  width: 1200,
  height: 1310,
  focus: '50% 20%',
};

const site: SiteConfig = {
  siteUrl: 'https://inverter-ev.netlify.app', // change when the client gets a domain
  indexable: false, // demo before client approval → <meta name="robots" content="noindex">. Set true to go live.
  lang: 'ar',
  name: { ar: 'مركز انفيرتر' },
  shortName: 'Electronic Inverter Center',

  /* ── Colours (light theme, from the white shop sign and the logo) ───── */
  colors: {
    background: '#F7F9FC', // off-white page
    surface: '#FFFFFF', // cards, alternate sections
    border: '#D5DEEA',
    text: '#0B1B33', // dark navy
    textMuted: '#4E5D73',
    brand: '#1E6FD9', // blue: headings, links
    accent: '#8BD31F', // lime: main buttons, the charging cable
    accentText: '#0B1B33', // dark text on lime buttons
    dark: '#0B1B33', // header, footer, mobile bar
    star: '#F5B400', // review stars
  },

  /* ── Photos (files in /public/images/inverter) ───────────────────────── */
  images: {
    logo: {
      src: '/images/inverter/logo-on-black.png', // logo-transparent.png is a backup only (weak on light backgrounds)
      alt: { ar: 'مركز انفيرتر – Electronic Inverter Center' },
      width: 851,
      height: 506,
    },
    hero: {
      src: '/images/inverter/storefront-bays.jpg',
      alt: { ar: 'واجهة مركز انفيرتر في ماركا: ثلاثة مداخل للورشة تحت لافتة المركز البيضاء' },
      width: 1448,
      height: 1086,
      focus: '50% 45%',
    },
    feature: {
      src: '/images/inverter/battery-pack.jpg',
      alt: { ar: 'فحص بطارية سيارة كهربائية مفتوحة بجهاز القياس' },
      width: 1448,
      height: 1086,
      focus: '50% 50%',
    },
    gallery: [shopEvs],
    og: '/images/inverter/og.jpg',
    icon: '/images/inverter/icon.png',
    appleIcon: '/images/inverter/apple-touch-icon.png',
  },

  /* ── Search engines & sharing ────────────────────────────────────────── */
  seo: {
    title: { ar: 'مركز انفيرتر | صيانة السيارات الكهربائية والهايبرد في ماركا – عمّان' },
    description: {
      ar: 'تصليح وبرمجة الانفيرتر وكمبيوتر السيارات الكهربائية والهايبرد، وفحص وصيانة البطاريات، في ماركا – عمّان. 4.5 على Google. احجز على واتساب.',
    },
  },

  /* ── Main texts ──────────────────────────────────────────────────────── */
  hero: {
    headline: { ar: 'صيانة السيارات الكهربائية بإيد متخصصين' },
    subline: { ar: 'تصليح وبرمجة الانفيرتر وكمبيوتر السيارات الكهربائية والهايبرد، في ماركا – عمّان.' },
  },

  rating: { value: '4.5', count: '+80' },

  /* ── Booking ─────────────────────────────────────────────────────────── */
  booking: {
    whatsapp: '962799902595',
    phone: '0799902595',
    messagePrefix: 'حجز من الموقع ✅',
    problems: [
      { ar: 'انفيرتر' },
      { ar: 'كمبيوتر السيارة' },
      { ar: 'البطارية' },
      { ar: 'ضوء تحذير' },
      { ar: 'صيانة عامة' },
      { ar: 'أخرى' },
    ],
  },

  /* ── Services ────────────────────────────────────────────────────────── */
  // TO CONFIRM WITH CLIENT: taken from the shop signs.
  // icon: inverter | chip | battery | ev | hybrid | wrench | scan
  services: [
    { id: 'inverter', icon: 'inverter', title: { ar: 'تصليح وبرمجة الانفيرتر' }, featured: true },
    { id: 'computer', icon: 'chip', title: { ar: 'تصليح وبرمجة كمبيوتر السيارات' } },
    { id: 'battery', icon: 'battery', title: { ar: 'فحص وصيانة بطاريات السيارات الكهربائية والهايبرد' } },
    { id: 'ev', icon: 'ev', title: { ar: 'صيانة وإصلاح السيارات الكهربائية' } },
    { id: 'hybrid', icon: 'hybrid', title: { ar: 'فحص وصيانة سيارات الهايبرد' } },
  ],

  /* ── Cars we service (one page each: /cars/<slug>/) ──────────────────── */
  // TO CONFIRM WITH CLIENT: models and the services listed for each.
  cars: [
    { slug: 'nissan-leaf', name: { ar: 'نيسان ليف' }, latin: 'Nissan Leaf', services: ['inverter', 'computer', 'battery', 'ev'], photo: shopEvs },
    { slug: 'kia-soul-ev', name: { ar: 'كيا سول EV' }, latin: 'Kia Soul EV', services: ['inverter', 'computer', 'battery', 'ev'], photo: shopEvs },
    {
      slug: 'hyundai-ioniq',
      name: { ar: 'هيونداي أيونيك' },
      latin: 'Hyundai Ioniq',
      services: ['inverter', 'computer', 'battery', 'ev', 'hybrid'], // Ioniq comes as electric and hybrid
    },
    { slug: 'volkswagen-id4', name: { ar: 'فولكس فاجن ID.4' }, latin: 'Volkswagen ID.4', services: ['inverter', 'computer', 'battery', 'ev'] },
    { slug: 'smart-eq', name: { ar: 'سمارت EQ' }, latin: 'Smart EQ', services: ['inverter', 'computer', 'battery', 'ev'] },
  ],

  /* ── Reviews ─────────────────────────────────────────────────────────── */
  // Real Google reviews, copied word for word (line breaks kept with \n).
  reviews: {
    googleUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJs9amq2xhGxURj5-cVkEi9e0',
    items: [
      {
        author: 'Abdullah Melhem',
        rating: 5,
        text: 'من افضل مراكز الصيانه بالمملكه بصراحه تعامل ممتاز وخدمه ممتازه مع سعر منطقي استمروا ❤️',
      },
      {
        author: 'wajdi azar',
        rating: 5,
        text: 'اليوم وديت سيارتي و صلحتها عند مركز انفيرتر، السياره رجعت عروس و احسن من اول و مشكلت المروحه ختفت، و عزم السياره رجع احسن من ما ستلمتها من الحرة، معامله ولا احسن كل الشكر سيد وائل المحترم',
      },
      {
        author: 'محمد العموش',
        rating: 5,
        text: ['دقه في العمل تعامل رائع موظفين خدومين..', 'ومواعيد دقيقه...'].join('\n'),
      },
    ],
  },

  /* ── Location ────────────────────────────────────────────────────────── */
  location: {
    address: { ar: 'ماركا – عمّان' },
    locality: { ar: 'ماركا' },
    region: { ar: 'عمّان' },
    mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJs9amq2xhGxURj5-cVkEi9e0',
    // TO CONFIRM: replace with the exact embed link (Google Maps → the shop → Share → Embed a map → copy src="…").
    mapEmbedUrl: 'https://maps.google.com/maps?q=Electronic%20Inverter%20Center%2C%20Marka%2C%20Amman&z=15&output=embed',
  },

  /* ── Opening hours ───────────────────────────────────────────────────── */
  hours: {
    sat: ['09:00', '18:00'],
    sun: ['09:00', '18:00'],
    mon: ['09:00', '18:00'],
    tue: ['09:00', '18:00'],
    wed: ['09:00', '18:00'],
    thu: ['09:00', '18:00'],
    fri: null,
  },
  weekStartsOn: 'sat',
};

export default site;
