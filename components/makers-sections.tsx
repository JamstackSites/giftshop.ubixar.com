import type { ReactNode } from 'react';
import { showMakerDistances } from '../content/business';
import { makers } from '../content/makers';
import { products } from '../content/products';
import { CancellationMark, MakerVignette, NorthYorkshireMap } from './artwork/maker-stamps';
import { CompassWatermark, PinkingBorder, PostmarkWatermark } from './artwork/ornaments';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/** Perforated postage-stamp album of all seven Yorkshire makers with stories beside each stamp. */
export function MakersStampSheet() {
  const tilts = ['-rotate-1', 'rotate-1', '-rotate-[0.6deg]', 'rotate-[0.8deg]'];

  return (
    <section className="album-band relative overflow-x-clip py-14">
      <PostmarkWatermark className="pointer-events-none absolute -right-10 top-6 w-52 h-52 text-twine/15 rotate-12 no-print" />
      <div className="wrap relative z-10">
        <div className="rounded-md border-2 border-dashed border-twine bg-surface-alt/55 p-5 sm:p-8">
          <ul className="grid gap-8 md:grid-cols-2">
            {makers.map((maker, idx) => {
              const count = products.filter(p => p.makerId === maker.id).length;
              return (
                <li
                  key={maker.id}
                  className="brass-frame grid gap-5 sm:grid-cols-[11rem_1fr] items-center p-5"
                >
                  {/* Perforated stamp */}
                  <div className={`stamp-card p-3 flex flex-col items-center ${tilts[idx % tilts.length]}`}>
                    <div className="flex w-full items-center justify-between text-[0.68rem] font-bold uppercase tracking-wider text-muted border-b border-dashed border-twine pb-1">
                      <span>{maker.town}</span>
                      {showMakerDistances && <span className="font-display text-sm text-accent">{maker.milesFromShop} mi</span>}
                    </div>
                    <div className="relative my-2">
                      <MakerVignette makerId={maker.id} className="w-20 h-20" />
                      <CancellationMark className="pointer-events-none absolute -right-4 -top-1 w-14 h-7 opacity-60" />
                    </div>
                    <span className="hand-note text-sm text-muted">Est. {maker.since}</span>
                  </div>

                  {/* Story beside the stamp */}
                  <div>
                    <p className="eyebrow">{maker.craft}</p>
                    <h2 className="mt-1 font-display text-2xl text-ink">{maker.name}</h2>
                    <p className="mt-2 text-sm text-muted">{maker.story}</p>
                    <p className="mt-3 text-xs font-semibold text-primary-ink">
                      {maker.town} ·{' '}
                      {showMakerDistances && (maker.milesFromShop === 1 ? '1 mile from the shop · ' : `${maker.milesFromShop} miles from the shop · `)}
                      {count} {count === 1 ? 'piece' : 'pieces'} on the shelves
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Full-bleed North Yorkshire "Distance travelled" map strip. */
function MapStripRoot({ children }: ContentProps) {
  return (
    <section className="kraft-band relative py-18 overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 -top-3.5 no-print" aria-hidden="true">
        <PinkingBorder fill="var(--surface-alt)" stroke="var(--ink)" />
      </div>
      <CompassWatermark className="pointer-events-none absolute -left-8 bottom-4 w-44 h-44 text-twine/15 no-print" />

      <div className="wrap relative z-10 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] items-center">
        <div>{children}</div>
        <div className="brass-frame p-3">
          <NorthYorkshireMap makers={makers} />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 -bottom-3.5 no-print" aria-hidden="true">
        <PinkingBorder fill="var(--surface-alt)" stroke="var(--ink)" flip />
      </div>
    </section>
  );
}

function MapStripHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl text-ink sm:text-4xl">{children}</h2>;
}

function MapStripBody({ children }: ContentProps) {
  return <p className="mt-3 text-base text-muted">{children}</p>;
}

export const DistanceMapStrip = Object.assign(MapStripRoot, {
  Heading: MapStripHeading,
  Body: MapStripBody,
});

/** "Are you a maker?" letter set on lined writing paper. */
function MakerLetterRoot({ children }: ContentProps) {
  return (
    <section className="wrap py-16">
      <div className="lined-paper mx-auto max-w-2xl rounded border-2 border-ink p-8 sm:p-10 shadow-[5px_5px_0_var(--ink)]">
        {children}
      </div>
    </section>
  );
}

function MakerLetterHeading({ children }: ContentProps) {
  return <h2 className="font-display text-2xl text-ink sm:text-3xl">{children}</h2>;
}

function MakerLetterBody({ children }: ContentProps) {
  return <p className="mt-3 text-base text-ink/90 leading-[1.88]">{children}</p>;
}

function MakerLetterLink({ children }: ContentProps) {
  return (
    <div className="mt-6">
      <SiteLink href="/contact/" className="button">
        {children}
      </SiteLink>
    </div>
  );
}

export const MakerLetter = Object.assign(MakerLetterRoot, {
  Heading: MakerLetterHeading,
  Body: MakerLetterBody,
  Link: MakerLetterLink,
});
