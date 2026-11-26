import { ChevronLeft, MessageCircle } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CarChips } from '@/components/CarChips';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { MobileBar } from '@/components/MobileBar';
import { Booking } from '@/components/sections/Booking';
import { Location } from '@/components/sections/Location';
import { ServiceIcon } from '@/components/ServiceIcon';
import { CallButton, Ltr, RatingBadge, Section, SectionTitle, WhatsAppButton } from '@/components/ui';
import { pageMetadata } from '@/lib/meta';
import { JsonLd, carSchema } from '@/lib/schema';
import { bookingWhatsApp, carBySlug, carLabel, carPath, dict, serviceById, site, t } from '@/lib/site';
import type { Car, Service } from '@/lib/types';

type Props = { params: Promise<{ slug: string }> };

/** One static page per model in site.config.ts → cars. Any other /cars/… address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return site.cars.map((car) => ({ slug: car.slug }));
}

function servicesFor(car: Car): Service[] {
  return car.services.map(serviceById).filter((s): s is Service => Boolean(s));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const car = carBySlug((await params).slug);
  if (!car) return {};
  const name = t(car.name);
  const services = servicesFor(car)
    .slice(0, 3)
    .map((s) => t(s.title))
    .join('، ');
  return pageMetadata({
    title: dict.cars.metaTitle(name, car.latin, t(site.name)),
    description: dict.cars.metaDescription(name, car.latin, services, t(site.location.address)),
    path: carPath(car),
  });
}

export default async function CarPage({ params }: Props) {
  const car = carBySlug((await params).slug);
  if (!car) notFound();

  const name = t(car.name);
  const label = carLabel(car);
  const services = servicesFor(car);
  const photo = car.photo ?? site.images.hero;
  const others = site.cars.filter((c) => c.slug !== car.slug);

  return (
    <>
      <Header base="/" />
      <main id="main">
        <section aria-labelledby="car-title" className="bg-bg">
          <div className="container-page pt-6 pb-14 md:pt-8 md:pb-20">
            <nav aria-label={dict.cars.breadcrumb}>
              <ol className="flex flex-wrap items-center gap-1.5 text-[0.95rem] text-muted">
                <li>
                  <a href="/" className="link font-normal">
                    {dict.home}
                  </a>
                </li>
                <li aria-hidden>
                  <ChevronLeft className="size-4 ltr:rotate-180" />
                </li>
                <li>
                  <a href="/#cars" className="link font-normal">
                    {dict.nav.cars}
                  </a>
                </li>
                <li aria-hidden>
                  <ChevronLeft className="size-4 ltr:rotate-180" />
                </li>
                <li aria-current="page">{name}</li>
              </ol>
            </nav>

            <div className="mt-8 grid items-center gap-10 md:mt-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div className="hero-in">
                <Ltr className="rounded-full border border-line bg-surface px-3.5 py-1 font-display text-[0.95rem] font-semibold">{car.latin}</Ltr>
                <h1 id="car-title" className="mt-4 text-[2.1rem] leading-[1.35] font-bold md:text-[3rem]">
                  {dict.cars.titleBefore} <span className="whitespace-nowrap">{name}</span> {dict.cars.titleAfter}
                </h1>
                <p className="mt-4 max-w-[46ch] text-lg md:text-xl">{dict.cars.intro2(name, t(site.location.address))}</p>
                <RatingBadge className="mt-6" />
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <WhatsAppButton message={dict.carMessage(label)} className="min-h-14 px-6 text-lg">
                    {dict.cars.bookCar(name)}
                  </WhatsAppButton>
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
                  sizes="(min-width: 1152px) 520px, (min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photo.focus }}
                />
              </div>
            </div>
          </div>
        </section>

        <Section labelledBy="car-services-title" surface>
          <SectionTitle id="car-services-title">{dict.cars.common(name)}</SectionTitle>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 lg:gap-5">
            {services.map((service) => {
              const title = t(service.title);
              return (
                <li key={service.id} className="flex items-start gap-4 rounded-card border border-line bg-bg p-5 md:p-6">
                  <ServiceIcon icon={service.icon} />
                  <div className="min-w-0">
                    <h3 className="text-lg leading-relaxed font-semibold md:text-[1.2rem]">{title}</h3>
                    <a
                      href={bookingWhatsApp(dict.carServiceMessage(title, label))}
                      target="_blank"
                      rel="noopener"
                      className="link mt-2 inline-flex min-h-11 items-center gap-1.5 text-base"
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

        <Location surface={false} whatsappMessage={dict.carMessage(label)} />

        <Booking car={car} surface />

        <Section labelledBy="other-cars-title">
          <SectionTitle id="other-cars-title" className="text-2xl md:text-3xl">
            {dict.cars.others}
          </SectionTitle>
          <CarChips cars={others} className="mt-6" />
        </Section>
      </main>
      <Footer />
      <MobileBar whatsappMessage={dict.carMessage(label)} />
      <JsonLd data={carSchema(car)} />
    </>
  );
}
