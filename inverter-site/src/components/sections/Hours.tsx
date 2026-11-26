import { hoursRows } from '@/lib/site';
import { cn } from '@/lib/phone';

/** Days, then hours right after them; the hours drop under the days when the column is narrow. */
export function HoursList({ className }: { className?: string }) {
  return (
    <dl className={cn('grid gap-2', className)}>
      {hoursRows().map((row) => (
        <div key={row.days} className="flex flex-wrap gap-x-3 leading-relaxed">
          <dt>{row.days}</dt>
          <dd className={row.closed ? 'opacity-75' : 'font-semibold'}>{row.hours}</dd>
        </div>
      ))}
    </dl>
  );
}
