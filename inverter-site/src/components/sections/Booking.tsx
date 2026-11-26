import { carLabel, dict, lang, site, t } from '@/lib/site';
import type { Car } from '@/lib/types';
import { BookingForm } from '../BookingForm';
import { CallButton, PhoneText, Section, SectionTitle } from '../ui';

export function Booking({ car, surface = false }: { car?: Car; surface?: boolean }) {
  return (
    <Section id="booking" labelledBy="booking-title" surface={surface}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <SectionTitle id="booking-title">{dict.booking.title}</SectionTitle>
          <p className="mt-4 max-w-[40ch] text-lg">{dict.booking.intro}</p>
          <CallButton className="mt-8">
            {dict.callNow}
            <PhoneText number={site.booking.phone} className="font-display" />
          </CallButton>
        </div>
        <div className="rounded-card border border-line bg-surface p-5 shadow-[0_18px_40px_-28px_rgb(11_27_51/0.35)] sm:p-8">
          <BookingForm
            lang={lang}
            whatsapp={site.booking.whatsapp}
            prefix={site.booking.messagePrefix}
            problems={site.booking.problems.map(t)}
            cars={site.cars.map(carLabel)}
            defaultCar={car ? carLabel(car) : undefined}
          />
        </div>
      </div>
    </Section>
  );
}
