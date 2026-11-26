import { MessageCircle } from 'lucide-react';
import { bookingWhatsApp, dict, site, t } from '@/lib/site';
import { DeferredPhoto } from '../Photo';
import { ServiceIcon } from '../ServiceIcon';
import { Section, SectionTitle, WhatsAppButton } from '../ui';

/** The main service in a large card with the battery photo, then the others in a grid. Not numbered. */
export function Services() {
  const featured = site.services.find((s) => s.featured)!;
  const others = site.services.filter((s) => !s.featured);
  const featuredTitle = t(featured.title);
  return (
    <Section id="services" labelledBy="services-title" surface>
      <SectionTitle id="services-title">{dict.services.title}</SectionTitle>

      <article
        aria-labelledby="service-featured"
        className="mt-8 grid overflow-hidden rounded-card border border-line bg-bg md:mt-10 lg:grid-cols-[1fr_1.05fr]"
      >
        <div className="flex flex-col items-start p-6 sm:p-8 lg:p-12">
          <span className="rounded-full bg-lime px-3.5 py-1 text-[0.95rem] font-semibold text-on-lime">{dict.services.main}</span>
          <ServiceIcon icon={featured.icon} large className="mt-6" />
          <h3 id="service-featured" className="mt-5 text-[1.75rem] leading-snug font-bold md:text-[2.25rem]">
            {featuredTitle}
          </h3>
          <WhatsAppButton message={dict.serviceMessage(featuredTitle)} className="mt-7 min-h-13 px-6 text-lg">
            {dict.services.ask}
            <span className="sr-only">: {featuredTitle}</span>
          </WhatsAppButton>
        </div>
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[22rem]">
          <DeferredPhoto photo={site.images.feature} sizes="(min-width: 1152px) 560px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </article>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-4 lg:gap-5">
        {others.map((service) => {
          const title = t(service.title);
          return (
            <li key={service.id} className="flex gap-4 rounded-card border border-line bg-bg p-5 sm:flex-col sm:gap-0 sm:p-6">
              <ServiceIcon icon={service.icon} />
              <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="flex-1 text-lg leading-relaxed font-semibold sm:mt-4 md:text-[1.2rem]">{title}</h3>
                <a
                  href={bookingWhatsApp(dict.serviceMessage(title))}
                  target="_blank"
                  rel="noopener"
                  className="link mt-1.5 inline-flex min-h-11 items-center gap-1.5 self-start text-base sm:mt-4"
                >
                  <MessageCircle aria-hidden className="size-4" />
                  {dict.services.ask}
                  <span className="sr-only">: {title}</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
