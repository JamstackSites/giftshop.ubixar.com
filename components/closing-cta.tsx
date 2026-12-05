import type { ReactNode } from 'react';
import { ScallopedShelfEdge } from './artwork/ornaments';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

function ClosingCtaSection({ children }: ContentProps) {
  return (
    <section className="berry-gingham-band relative border-t-2 border-ink pt-18 pb-16 sm:pt-24 sm:pb-20">
      {/* Scalloped paper shelf-liner along top border */}
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden no-print" aria-hidden="true">
        <ScallopedShelfEdge className="w-full h-4 block" fill="var(--surface-alt)" stroke="var(--ink)" />
      </div>

      <div className="wrap flex justify-center">
        <div className="gift-tag-card relative max-w-xl w-full px-8 pt-11 pb-10 text-center">
          {/* Hanging twine loop & brass eyelet */}
          <svg
            viewBox="0 0 64 36"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 w-16 h-9 no-print"
          >
            <path
              d="M32 30C22 18 18 4 32 3C46 4 42 18 32 30Z"
              stroke="var(--twine)"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />
          </svg>
          <div
            className="mx-auto mb-5 h-5 w-5 rounded-full border-2 border-ink bg-bg ring-2 ring-gold/70"
            aria-hidden="true"
          />
          {children}
        </div>
      </div>
    </section>
  );
}

function Heading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl text-ink sm:text-4xl">{children}</h2>;
}

function Body({ children }: ContentProps) {
  return <p className="mt-3 text-base text-muted sm:text-lg">{children}</p>;
}

function Action({ href = '/contact/', children }: ContentProps & { href?: string }) {
  return (
    <div className="mt-6">
      <SiteLink href={href} className="button">
        {children}
      </SiteLink>
    </div>
  );
}

export const ClosingCta = Object.assign(ClosingCtaSection, { Heading, Body, Action });
