import { carPath, dict, site, t, telHref } from '@/lib/site';
import { HoursList } from './sections/Hours';
import { Logo, PhoneText } from './ui';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-dark pb-24 text-white/85 lg:pb-0">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo className="w-40" sizes="160px" />
          <p className="mt-5 max-w-[34ch] text-base">{t(site.hero.subline)}</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">{dict.footer.contact}</h2>
          <ul className="mt-3 grid gap-1.5 text-base">
            <li>
              <a href={telHref(site.booking.phone)} className="font-semibold text-white underline-offset-4 hover:text-lime hover:underline">
                <PhoneText number={site.booking.phone} />
              </a>
            </li>
            <li>{t(site.location.address)}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">{dict.footer.hours}</h2>
          <HoursList className="mt-3 max-w-xs text-base" />
        </div>
        <nav aria-labelledby="footer-cars">
          <h2 id="footer-cars" className="text-lg font-bold text-white">
            {dict.footer.cars}
          </h2>
          <ul className="mt-3 grid gap-1 text-base">
            {site.cars.map((car) => (
              <li key={car.slug}>
                <a href={carPath(car)} className="inline-flex min-h-9 items-center underline-offset-4 hover:text-lime hover:underline">
                  {dict.cars.pageTitle(t(car.name))}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-6 text-[0.95rem] text-white/70">
          © <span dir="ltr">{year}</span> {t(site.name)} – <span dir="ltr">{site.shortName}</span>
        </p>
      </div>
    </footer>
  );
}
