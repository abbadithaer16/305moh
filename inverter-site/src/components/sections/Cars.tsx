import { dict } from '@/lib/site';
import { CarChips } from '../CarChips';
import { Section, SectionTitle } from '../ui';

export function Cars() {
  return (
    <Section id="cars" labelledBy="cars-title">
      <SectionTitle id="cars-title">{dict.cars.title}</SectionTitle>
      <p className="mt-3 text-lg text-muted">{dict.cars.intro}</p>
      <CarChips className="mt-7" />
    </Section>
  );
}
