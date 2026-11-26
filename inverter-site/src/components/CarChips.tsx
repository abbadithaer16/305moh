import { ChevronLeft } from 'lucide-react';
import { carPath, site, t } from '@/lib/site';
import { cn } from '@/lib/phone';
import type { Car } from '@/lib/types';

/** Text chips (no manufacturer logos), each opening the model's page. */
export function CarChips({ cars = site.cars, className }: { cars?: Car[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2.5', className)}>
      {cars.map((car) => (
        <li key={car.slug}>
          <a
            href={carPath(car)}
            className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface ps-5 pe-3.5 text-base font-semibold text-fg transition-colors hover:border-brand hover:text-brand md:text-lg"
          >
            {t(car.name)}
            <span dir="ltr" className="font-sans text-[0.9rem] font-normal text-muted">
              {car.latin}
            </span>
            <ChevronLeft aria-hidden className="size-4 text-muted transition-colors group-hover:text-brand ltr:rotate-180" />
          </a>
        </li>
      ))}
    </ul>
  );
}
