import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { site } from '../lib/site';
import { MagpieMark } from './artwork/magpie';
import { BuntingStrip } from './artwork/ornaments';
import { SiteLink } from './site-link';

const NAV_LINKS = [
  { href: '/collections/', label: 'Collections' },
  { href: '/makers/', label: 'Makers' },
  { href: '/wrapping/', label: 'Gift wrapping' },
  { href: '/contact/', label: 'Contact' },
] as const;

export function SiteHeader() {
  return (
    <header className="relative z-40 bg-surface border-b-2 border-ink">
      {/* Painted shop-fascia top accent */}
      <div className="h-2 w-full bg-primary" aria-hidden="true" />

      <div className="wrap flex min-h-20 items-center justify-between gap-4 py-3">
        <SiteLink
          href="/"
          className="group flex min-w-0 items-center gap-3 no-underline hover:no-underline focus-visible:rounded"
        >
          <MagpieMark className="h-11 w-11 shrink-0 transition-transform group-hover:-rotate-6" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-display text-xl tracking-tight text-ink wrap-anywhere sm:text-2xl">
              {site.name}
            </span>
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Gifts &amp; Homewares{business.address ? ` · ${business.address.addressLocality}` : ''}
            </span>
          </span>
        </SiteLink>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden shrink-0 items-center gap-1.5 lg:flex">
          {NAV_LINKS.map(item => (
            <SiteLink
              key={item.href}
              href={item.href}
              markCurrent="section"
              className="nav-link px-3 py-1.5 text-[0.95rem]"
            >
              {item.label}
            </SiteLink>
          ))}
          <SiteLink href="/contact/" className="button ml-2 text-sm">
            Ask about a gift
          </SiteLink>
          <div className="ml-2">
            <DarkModeToggle />
          </div>
        </nav>

        {/* Mobile controls + no-JS-friendly disclosure menu */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <DarkModeToggle />
          <details className="relative">
            <summary className="mobile-menu-trigger list-none inline-flex min-h-11 items-center gap-2 rounded border-2 border-ink px-3.5 py-2 text-sm font-bold shadow-[2px_2px_0_var(--ink)] cursor-pointer select-none transition-colors">
              <span>Menu</span>
              <span aria-hidden="true" className="text-xs">▾</span>
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute right-0 mt-2 w-60 rounded border-2 border-ink bg-surface p-3 shadow-[4px_4px_0_var(--ink)] z-50"
            >
              <ul className="grid gap-1.5">
                {NAV_LINKS.map(item => (
                  <li key={item.href}>
                    <SiteLink
                      href={item.href}
                      markCurrent="section"
                      className="nav-link block px-3 py-2 text-base"
                    >
                      {item.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
              <div className="mt-3 border-t border-line pt-3">
                <SiteLink href="/contact/" className="button w-full text-sm">
                  Ask about a gift
                </SiteLink>
              </div>
            </nav>
          </details>
        </div>
      </div>

      {/* Fabric bunting hanging beneath the fascia */}
      <div className="pointer-events-none -mb-5 overflow-hidden no-print" aria-hidden="true">
        <BuntingStrip className="w-full h-5 block" />
      </div>
    </header>
  );
}
