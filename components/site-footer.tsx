import { business } from '../content/business';
import { groupOpeningHours } from '../lib/hours';
import { site } from '../lib/site';
import { MagpieMark } from './artwork/magpie';
import { TwineDivider } from './artwork/ornaments';
import { OpenBadge } from './open-badge';
import { HolidayClosures } from './shop-hours';
import { SiteLink } from './site-link';

export function SiteFooter() {
  const { address, hours, location } = business;

  return (
    <footer className="kraft-band relative border-t-2 border-ink pt-4 pb-12 text-ink">
      <div className="wrap">
        <TwineDivider className="w-full h-7 mb-8 no-print" />

        <div className="grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] items-start">
          {/* Shop tag summary */}
          <div>
            <p className="font-display text-2xl text-ink wrap-anywhere">{site.name}</p>
            {location && <p className="mt-2 max-w-sm text-sm text-muted">{location}</p>}
            {hours.length > 0 && (
              <p className="mt-3 inline-flex items-center gap-2 rounded border border-twine bg-surface px-3 py-1 text-xs font-semibold text-ink">
                <OpenBadge hours={hours} closures={business.closures} />
              </p>
            )}
          </div>

          {/* Hours */}
          {hours.length > 0 && (
            <div>
              <h2 className="font-display text-lg text-ink">Shop hours</h2>
              <dl className="mt-2 space-y-1 text-sm text-muted">
                {groupOpeningHours(hours).map(({ days, times }) => (
                  <div key={days} className="flex justify-between gap-2">
                    <dt className="font-semibold text-ink">{days}</dt>
                    <dd>{times}</dd>
                  </div>
                ))}
              </dl>
              <HolidayClosures />
            </div>
          )}

          {/* Contact & Nav */}
          <div>
            <h2 className="font-display text-lg text-ink">Find &amp; ask</h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              <li>
                <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </li>
              {business.phone ? (
                <li>
                  <a className="text-link" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                    {business.phone}
                  </a>
                </li>
              ) : null}
            </ul>
            <nav aria-label="Footer" className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
              <SiteLink href="/">Home</SiteLink>
              <SiteLink href="/collections/">Collections</SiteLink>
              <SiteLink href="/makers/">Makers</SiteLink>
              <SiteLink href="/wrapping/">Gift wrapping</SiteLink>
              <SiteLink href="/contact/">Contact</SiteLink>
            </nav>
          </div>

          {/* Small magpie stamp */}
          <div className="hidden md:flex flex-col items-center">
            <div className="stamp-card p-2 rotate-3">
              <MagpieMark className="h-14 w-14" />
            </div>
            {address && (
              <span className="hand-note mt-2 text-sm text-muted">
                {[address.addressLocality, address.postalCode].filter(Boolean).join(' · ')}
              </span>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-twine/50 pt-6 text-xs text-muted">
          <p>{site.name} · Independent gifts &amp; homewares</p>
          <span title="Made with love by jamstacks.net">
            Built with{' '}
            <a className="text-link" href="https://jamstacks.net">
              jamstacks.net
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
