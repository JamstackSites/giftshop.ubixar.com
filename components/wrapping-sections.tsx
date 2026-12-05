import type { ReactNode } from 'react';
import {
  formatWrappingPrice,
  wrappingExtras,
  wrappingPapers,
  wrappingRibbons,
} from '../content/wrapping';
import { BotanicalCorner, GiftTagIcon, PinkingBorder, ScallopedShelfEdge } from './artwork/ornaments';
import { WickerHamperArt } from './artwork/wrapping-scenes';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/** Painted price board for papers, ribbons and extras on /wrapping/. */
export function WrappingPriceBoard({ title }: { title: string }) {
  return (
    <section className="shelf-band relative border-y-2 border-ink py-18">
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden no-print" aria-hidden="true">
        <ScallopedShelfEdge className="w-full h-4 block" fill="var(--bg)" stroke="var(--ink)" />
      </div>
      <div className="wrap">
        <div className="mx-auto max-w-4xl rounded-md border-4 border-twine bg-shelf-bg p-6 sm:p-10 shadow-[6px_6px_0_rgba(0,0,0,0.3)] ring-1 ring-inset ring-gold/30">
          <p className="eyebrow text-gold text-center">At the counter</p>
          <h2 className="mt-1 font-display text-3xl text-shelf-ink text-center sm:text-4xl">{title}</h2>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {/* Papers */}
            <div>
              <h3 className="font-display text-xl text-gold border-b border-dashed border-twine pb-2">
                Wrapping papers
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                {wrappingPapers.map(paper => (
                  <div key={paper.id} className="flex items-baseline justify-between gap-3">
                    <div>
                      <dt className="font-semibold text-shelf-ink">{paper.name}</dt>
                      <dd className="text-xs text-shelf-ink/75">{paper.note}</dd>
                    </div>
                    <dd className="hand-note shrink-0 text-lg text-gold">
                      {paper.available ? formatWrappingPrice(paper.price) : 'Seasonal'}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Ribbons */}
            <div>
              <h3 className="font-display text-xl text-gold border-b border-dashed border-twine pb-2">
                Ribbons &amp; twine
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                {wrappingRibbons.map(ribbon => (
                  <div key={ribbon.id} className="flex items-baseline justify-between gap-3">
                    <dt className="font-semibold text-shelf-ink">{ribbon.name}</dt>
                    <dd className="hand-note shrink-0 text-lg text-gold">
                      {formatWrappingPrice(ribbon.price)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Extras */}
            <div>
              <h3 className="font-display text-xl text-gold border-b border-dashed border-twine pb-2">
                Tags, boxes &amp; hampers
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                {wrappingExtras.map(extra => (
                  <div key={extra.id} className="flex items-baseline justify-between gap-3">
                    <div>
                      <dt className="font-semibold text-shelf-ink">{extra.name}</dt>
                      <dd className="text-xs text-shelf-ink/75">{extra.note}</dd>
                    </div>
                    <dd className="hand-note shrink-0 text-lg text-gold">
                      {formatWrappingPrice(extra.price, extra.fromPrice)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Make a hamper" band with drawn wicker hamper artwork. */
function HamperSectionRoot({ children }: ContentProps) {
  return (
    <section className="twine-weave-band relative py-16 overflow-x-clip">
      <BotanicalCorner className="pointer-events-none absolute top-4 left-4 w-28 h-28 text-twine/18 hidden md:block no-print" />
      <BotanicalCorner flipX flipY className="pointer-events-none absolute bottom-4 right-4 w-28 h-28 text-twine/18 hidden md:block no-print" />
      <div className="wrap relative z-10 grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div className="flex justify-center">
          <WickerHamperArt className="w-full max-w-[300px] h-auto" />
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function HamperHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl text-ink sm:text-4xl">{children}</h2>;
}

function HamperBody({ children }: ContentProps) {
  return <p className="mt-3 text-base text-muted sm:text-lg">{children}</p>;
}

function HamperAction({ children }: ContentProps) {
  return (
    <div className="mt-6">
      <SiteLink href="/contact/" className="button">
        {children}
      </SiteLink>
    </div>
  );
}

export const HamperSection = Object.assign(HamperSectionRoot, {
  Heading: HamperHeading,
  Body: HamperBody,
  Action: HamperAction,
});

/** "Set aside and wrapped for collection" explainer as three gift tags strung on twine. */
function SetAsideRoot({ children }: ContentProps) {
  return (
    <section className="kraft-band relative py-18">
      <div className="pointer-events-none absolute inset-x-0 -top-3.5 no-print" aria-hidden="true">
        <PinkingBorder fill="var(--surface-alt)" stroke="var(--ink)" />
      </div>
      <div className="wrap">{children}</div>
    </section>
  );
}

function SetAsideHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl text-ink text-center sm:text-4xl">{children}</h2>;
}

function SetAsideTags({ items }: { items: readonly { title: string; body: string }[] }) {
  const tilts = ['-rotate-1', 'rotate-1', '-rotate-[0.7deg]'];
  return (
    <div className="relative mt-10">
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-6 inset-x-10 border-t-2 border-dashed border-twine"
      />
      <ol className="grid gap-6 md:grid-cols-3">
        {items.map((item, idx) => (
          <li
            key={item.title}
            className={`relative rounded border-2 border-ink bg-surface p-6 shadow-[4px_4px_0_var(--ink)] ${tilts[idx] ?? ''}`}
          >
            <div className="flex items-center gap-2 text-primary-ink">
              <GiftTagIcon className="w-5 h-5" />
              <span className="hand-note text-xl font-bold">Step {idx + 1}</span>
            </div>
            <h3 className="mt-2 font-display text-xl text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const SetAsideSection = Object.assign(SetAsideRoot, {
  Heading: SetAsideHeading,
  Tags: SetAsideTags,
});
