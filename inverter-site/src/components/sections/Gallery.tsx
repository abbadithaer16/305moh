import { dict, site, t } from '@/lib/site';
import { DeferredPhoto } from '../Photo';
import { DirectionsButton, Section, SectionTitle } from '../ui';

/** The shop photo (storefront-ev.jpg) shown large with its caption; any extra photos go in a grid below. */
export function Gallery() {
  const [main, ...rest] = site.images.gallery;
  if (!main) return null;
  return (
    <Section labelledBy="gallery-title" surface>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <div>
          <SectionTitle id="gallery-title">{dict.gallery.title}</SectionTitle>
          {main.caption ? <p className="mt-4 max-w-[34ch] text-lg md:text-xl">{t(main.caption)}</p> : null}
          <DirectionsButton className="mt-7" />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-line sm:aspect-[4/3]">
          <DeferredPhoto photo={main} sizes="(min-width: 1152px) 640px, (min-width: 1024px) 58vw, 100vw" className="object-cover" />
        </div>
      </div>
      {rest.length ? (
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 md:gap-5">
          {rest.map((photo) => (
            <li key={photo.src + photo.alt.ar} className="relative aspect-[4/3] overflow-hidden rounded-card bg-line">
              <DeferredPhoto photo={photo} sizes="(min-width: 1152px) 540px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}
