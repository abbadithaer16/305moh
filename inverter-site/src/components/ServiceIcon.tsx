import { BatteryCharging, CarFront, Cpu, Fuel, ScanSearch, Wrench, Zap, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/phone';
import type { ServiceIcon as IconName } from '@/lib/types';

const icons: Record<IconName, LucideIcon> = {
  inverter: Zap,
  chip: Cpu,
  battery: BatteryCharging,
  ev: CarFront,
  hybrid: Fuel,
  wrench: Wrench,
  scan: ScanSearch,
};

/** Lime icon on a navy tile, like the lime car on the black logo. */
export function ServiceIcon({ icon, large = false, className }: { icon: IconName; large?: boolean; className?: string }) {
  const Icon = icons[icon];
  return (
    <span aria-hidden className={cn('grid shrink-0 place-items-center rounded-[14px] bg-dark text-lime', large ? 'size-16' : 'size-12', className)}>
      <Icon className={large ? 'size-8' : 'size-6'} strokeWidth={1.75} />
    </span>
  );
}
