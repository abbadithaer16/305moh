import type { Metadata, Viewport } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { dict, lang, site, siteUrl, t } from '@/lib/site';
import { plexArabic, readex } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  applicationName: t(site.name),
  // Demo before client approval: keep every page out of search results (site.config.ts → indexable).
  ...(site.indexable ? {} : { robots: 'noindex' }),
  icons: {
    icon: [{ url: site.images.icon, type: 'image/png', sizes: '192x192' }],
    apple: [{ url: site.images.appleIcon, sizes: '180x180' }],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: site.colors.dark,
  colorScheme: 'light',
};

const c = site.colors;
const colorVars = {
  '--c-background': c.background,
  '--c-surface': c.surface,
  '--c-border': c.border,
  '--c-text': c.text,
  '--c-text-muted': c.textMuted,
  '--c-brand': c.brand,
  '--c-accent': c.accent,
  '--c-accent-text': c.accentText,
  '--c-dark': c.dark,
  '--c-star': c.star,
} as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} style={colorVars} className={`${readex.variable} ${plexArabic.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-btn focus:bg-lime focus:px-4 focus:py-3 focus:font-semibold focus:text-on-lime"
        >
          {dict.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
