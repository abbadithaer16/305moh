import { IBM_Plex_Sans_Arabic, Readex_Pro } from 'next/font/google';

/** Headings and all bold / semibold text (buttons, labels, names). */
export const readex = Readex_Pro({
  subsets: ['arabic', 'latin'],
  weight: ['500', '700'],
  variable: '--font-heading',
  display: 'swap',
});

/** Body text, regular weight only (bold text uses Readex Pro). */
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400'],
  variable: '--font-body',
  display: 'swap',
});
