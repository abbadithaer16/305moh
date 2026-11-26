import { dict, site } from '@/lib/site';
import { LocationCard } from '../LocationCard';
import { Section, SectionTitle } from '../ui';

/** One location: Google Maps embed + address, hours and call / WhatsApp / directions. */
export function Location({ surface = true, whatsappMessage }: { surface?: boolean; whatsappMessage?: string }) {
  return (
    <Section id="location" labelledBy="location-title" surface={surface}>
      <SectionTitle id="location-title">{dict.location.title}</SectionTitle>
      <div className="mt-8 grid gap-5 md:mt-10 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line bg-bg lg:aspect-auto lg:min-h-[26rem]">
          <iframe
            src={site.location.mapEmbedUrl}
            title={dict.location.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
        <LocationCard className={surface ? 'bg-bg' : 'bg-surface'} whatsappMessage={whatsappMessage} />
      </div>
    </Section>
  );
}
