import Image from 'next/image';
import { site, t } from '@/lib/site';
import { Cable } from '../Cable';
import { CallButton, RatingBadge, WhatsAppButton } from '../ui';

/**
 * Light hero: headline with the charging cable under it, and the storefront photo
 * (three bays under the white "مركز انفيرتر" sign) beside it on large screens, below it on phones.
 */
export function Hero() {
  const photo = site.images.hero;
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden bg-bg">
      <div className="container-page grid items-center gap-10 pt-9 pb-14 md:pt-14 md:pb-20 lg:grid-cols-[1fr_1.12fr] lg:gap-14 lg:py-20">
        <div className="hero-in">
          <RatingBadge />
          <h1 id="hero-title" className="mt-6 text-[2.15rem] leading-[1.35] font-bold min-[400px]:text-[2.35rem] md:text-[3.1rem] lg:text-[3.25rem]">
            {t(site.hero.headline)}
          </h1>
          <Cable className="mt-3 w-[min(100%,26rem)] md:mt-4" />
          <p className="mt-4 max-w-[38ch] text-lg md:text-xl">{t(site.hero.subline)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton className="min-h-14 px-6 text-lg" />
            <CallButton className="min-h-14 px-6 text-lg" />
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-line shadow-[0_24px_48px_-24px_rgb(11_27_51/0.35)]">
          <Image
            src={photo.src}
            alt={t(photo.alt)}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1152px) 580px, (min-width: 1024px) 52vw, 100vw"
            className="object-cover"
            style={{ objectPosition: photo.focus }}
          />
        </div>
      </div>
    </section>
  );
}
