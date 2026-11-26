import { dict } from '@/lib/site';
import { MobileMenu } from './MobileMenu';
import { Logo } from './ui';

/** `base` is '' on the home page and '/' on other pages, so "#services" becomes "/#services". */
export function Header({ base = '' }: { base?: '' | '/' }) {
  const items = [
    { href: `${base}#services`, label: dict.nav.services },
    { href: `${base}#cars`, label: dict.nav.cars },
    { href: `${base}#reviews`, label: dict.nav.reviews },
    { href: `${base}#location`, label: dict.nav.location },
  ];
  return (
    <header className="on-dark sticky top-0 z-40 bg-dark text-white">
      <div className="container-page relative flex h-16 items-center gap-3 md:h-[4.75rem]">
        <a href={base ? '/' : '#top'} className="flex items-center rounded-btn">
          <Logo className="w-[5.25rem] md:w-[7rem]" sizes="112px" eager />
        </a>

        <nav aria-label={dict.mainNav} className="ms-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-btn px-3.5 py-2 font-semibold text-white/85 transition-colors hover:text-lime">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex shrink-0 items-center gap-2 lg:ms-3">
          <a href={`${base}#booking`} className="btn btn-lime min-h-11 px-4 text-[0.95rem]">
            <span className="min-[370px]:hidden">{dict.bookShort}</span>
            <span className="max-[369px]:hidden">{dict.book}</span>
          </a>
          <MobileMenu items={items} openLabel={dict.menu} closeLabel={dict.closeMenu} navLabel={dict.mainNav} />
        </div>
      </div>
    </header>
  );
}
