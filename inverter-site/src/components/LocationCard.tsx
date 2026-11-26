import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { bookingWhatsApp, dict, directionsUrl, site, t, telHref } from '@/lib/site';
import { cn } from '@/lib/phone';
import { HoursList } from './sections/Hours';
import { PhoneText } from './ui';

/** Address, hours, phone and the three actions: call / WhatsApp / directions. */
export function LocationCard({ className, whatsappMessage }: { className?: string; whatsappMessage?: string }) {
  const s = dict.location;
  return (
    <div className={cn('flex flex-col rounded-card border border-line p-6 sm:p-8', className ?? 'bg-bg')}>
      <dl className="grid gap-6">
        <Row icon={<MapPin aria-hidden className="size-5" />} label={s.address}>
          <span className="text-lg font-semibold">{t(site.location.address)}</span>
        </Row>
        <Row icon={<Clock aria-hidden className="size-5" />} label={s.hours}>
          <HoursList className="text-base" />
        </Row>
        <Row icon={<Phone aria-hidden className="size-5" />} label={s.phone}>
          <a href={telHref(site.booking.phone)} className="font-display text-2xl font-bold hover:text-brand">
            <PhoneText number={site.booking.phone} />
          </a>
        </Row>
      </dl>

      <div className="mt-8 grid grid-cols-2 gap-2.5 min-[420px]:grid-cols-3">
        <a href={telHref(site.booking.phone)} className="btn btn-line min-h-12 gap-1.5 px-2">
          <Phone aria-hidden className="size-5 shrink-0" />
          {dict.call}
        </a>
        <a href={bookingWhatsApp(whatsappMessage)} target="_blank" rel="noopener" className="btn btn-lime min-h-12 gap-1.5 px-2">
          <MessageCircle aria-hidden className="size-5 shrink-0" />
          {dict.whatsapp}
        </a>
        <a href={directionsUrl} target="_blank" rel="noopener" className="btn btn-line col-span-2 min-h-12 gap-1.5 px-2 min-[420px]:col-span-1">
          <Navigation aria-hidden className="size-5 shrink-0" />
          {dict.directions}
        </a>
      </div>
    </div>
  );
}

/** One <dt>/<dd> pair (valid <dl> markup: only dt and dd inside the wrapper div); the icon sits in the dt. */
function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="relative min-h-10 ps-14">
      <dt className="text-[0.95rem] text-muted">
        <span className="absolute start-0 top-0.5 grid size-10 place-items-center rounded-full bg-surface text-brand ring-1 ring-line">{icon}</span>
        {label}
      </dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}
