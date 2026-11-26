import { cn } from '@/lib/phone';

/**
 * The signature element, from the logo: a thin lime charging cable that curves under the
 * hero headline and ends in a small plug. Drawn once on the site, purely decorative.
 * Coordinates are drawn for right-to-left (the cable starts under the start of the headline,
 * on the right); it is mirrored for left-to-right pages.
 */
export function Cable({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 420 60"
      fill="none"
      className={cn('block h-auto text-lime ltr:-scale-x-100', className)}
    >
      {/* cable */}
      <path
        d="M418 8 C 376 8, 366 40, 318 40 C 262 40, 246 14, 196 14 C 148 14, 128 40, 62 40"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* plug: strain relief, body, two pins (pointing away from the cable) */}
      <rect x="54" y="35.5" width="9" height="9" rx="2" fill="currentColor" />
      <rect x="30" y="29" width="26" height="22" rx="6" fill="currentColor" />
      <path d="M30 34.5 H 17 M30 45.5 H 17" stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
}
