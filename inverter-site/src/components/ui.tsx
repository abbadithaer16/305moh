import Image from 'next/image';
import { MessageCircle, Navigation, Phone, Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/phone';
import { bookingWhatsApp, dict, directionsUrl, site, t, telHref } from '@/lib/site';

export function Section({
  id,
  labelledBy,
  surface = false,
  className,
  children,
}: {
  id?: string;
  labelledBy: string;
  /** White background (default: off-white page colour). */
  surface?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('py-16 md:py-24', surface ? 'bg-surface' : 'bg-bg', className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionTitle({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={cn('text-[1.75rem] font-bold md:text-[2.4rem]', className)}>
      {children}
    </h2>
  );
}

/** The logo on its black background, blended into the dark header / footer. */
export function Logo({ className, sizes = '120px', eager = false }: { className?: string; sizes?: string; eager?: boolean }) {
  const logo = site.images.logo;
  return (
    <span className={cn('relative block shrink-0', className)} style={{ aspectRatio: `${logo.width} / ${logo.height}` }}>
      <Image
        src={logo.src}
        alt={t(logo.alt)}
        fill
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        className="logo-blend object-contain"
      />
    </span>
  );
}

export function WhatsAppButton({ message, className, children }: { message?: string; className?: string; children?: ReactNode }) {
  return (
    <a href={bookingWhatsApp(message)} target="_blank" rel="noopener" className={cn('btn btn-lime', className)}>
      <MessageCircle aria-hidden className="size-5 shrink-0" />
      {children ?? dict.bookWhatsApp}
    </a>
  );
}

export function CallButton({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a href={telHref(site.booking.phone)} className={cn('btn btn-line', className)}>
      <Phone aria-hidden className="size-5 shrink-0" />
      {children ?? dict.callNow}
    </a>
  );
}

export function DirectionsButton({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a href={directionsUrl} target="_blank" rel="noopener" className={cn('btn btn-line', className)}>
      <Navigation aria-hidden className="size-5 shrink-0" />
      {children ?? dict.directions}
    </a>
  );
}

/** Keeps "+80", "4.5", "ID.4" in their written order inside Arabic text. */
export function Ltr({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span dir="ltr" className={cn('inline-block', className)}>
      {children}
    </span>
  );
}

/** Phone numbers always read left-to-right, even inside Arabic text. */
export function PhoneText({ number, className }: { number: string; className?: string }) {
  return (
    <span dir="ltr" className={cn('inline-block', className)}>
      {number}
    </span>
  );
}

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span role="img" aria-label={dict.reviews.stars(rating)} className={cn('inline-flex gap-0.5', className)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} aria-hidden strokeWidth={1.5} className={i <= rating ? 'size-4 fill-star text-star' : 'size-4 text-line'} />
      ))}
    </span>
  );
}

/** "★ 4.5 على Google · +80 تقييم", linking to the Google reviews. */
export function RatingBadge({ className }: { className?: string }) {
  const { value, count } = site.rating;
  return (
    <a
      href={site.reviews.googleUrl}
      target="_blank"
      rel="noopener"
      aria-label={dict.rating.label(value, count)}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-[0.95rem] text-fg transition-colors hover:border-brand',
        className,
      )}
    >
      <Star aria-hidden strokeWidth={1.5} className="size-[1.1rem] fill-star text-star" />
      <span className="font-semibold">{dict.rating.onGoogle(value)}</span>
      <span aria-hidden className="text-line">
        |
      </span>
      <span className="text-muted">
        <Ltr>{count}</Ltr> {dict.rating.reviewsWord}
      </span>
    </a>
  );
}
