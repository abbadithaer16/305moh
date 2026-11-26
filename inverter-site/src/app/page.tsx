import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { MobileBar } from '@/components/MobileBar';
import { Booking } from '@/components/sections/Booking';
import { Cars } from '@/components/sections/Cars';
import { Gallery } from '@/components/sections/Gallery';
import { Hero } from '@/components/sections/Hero';
import { Location } from '@/components/sections/Location';
import { Reviews } from '@/components/sections/Reviews';
import { Services } from '@/components/sections/Services';
import { pageMetadata } from '@/lib/meta';
import { JsonLd, homeSchema } from '@/lib/schema';
import { site, t } from '@/lib/site';

export const metadata = pageMetadata({ title: t(site.seo.title), description: t(site.seo.description), path: '/' });

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Cars />
        <Gallery />
        <Reviews />
        <Location />
        <Booking />
      </main>
      <Footer />
      <MobileBar />
      <JsonLd data={homeSchema()} />
    </>
  );
}
