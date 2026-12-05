import type { ReactNode } from 'react';
import { business, showMakerDistances } from '../content/business';
import { collections } from '../content/collections';
import { makerById, makers } from '../content/makers';
import { formatGbp, products, statusLabel } from '../content/products';
import { wrappingPapers } from '../content/wrapping';
import { mapDirectionsUrl, mapSearchUrl } from '../lib/maps';
import { asset } from '../lib/paths';
import { site } from '../lib/site';
import { CollectionMotif } from './artwork/cabinet-motifs';
import { CancellationMark, MakerVignette } from './artwork/maker-stamps';
import {
  BotanicalCorner,
  ClockIcon,
  CompassWatermark,
  GiftTagIcon,
  MapPinIcon,
  PinkingBorder,
  PostmarkWatermark,
  ScallopedShelfEdge,
  TwineDivider,
} from './artwork/ornaments';
import { WrappingParcel } from './artwork/parcel';
import { DoorSign } from './door-sign';
import { GoogleMap } from './google-map';
import { ShopHours } from './shop-hours';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/* ── 1. Hero: Asymmetric Shop Window Scene ────────────────────────────────── */
function HeroSection({ children }: ContentProps) {
  const heroAlt =
    'Illustrated heritage teal shopfront window, displaying speckled stoneware mugs, dried wildflower sprigs, a lit berry candle, folded linens, a knitted rabbit, carved wooden birds, and a magpie perched on a kraft-wrapped parcel tied with twine.';

  const { address, hours } = business;
  const fasciaName = site.name.toLocaleUpperCase('en');
  const fasciaSize = Math.min(84, 1720 / [...fasciaName].length);

  return (
    <section className="hero-scene hero-parchment relative overflow-x-clip pt-8 pb-14 lg:pt-12 lg:pb-18">
      {/* Subtle botanical corner filigree */}
      <BotanicalCorner className="pointer-events-none absolute top-4 left-2 w-28 h-28 text-twine/18 hidden md:block no-print" />
      <BotanicalCorner
        flipX
        flipY
        className="pointer-events-none absolute bottom-4 right-2 w-28 h-28 text-twine/18 hidden md:block no-print"
      />

      <div className="wrap relative z-10 grid items-center gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
        <div className="flex flex-col items-start">
          {address && (
            <p className="eyebrow mb-3 inline-flex items-center gap-2 rounded-sm border border-twine/60 bg-surface/85 px-2.5 py-1 text-[0.72rem] tracking-[0.14em] text-muted">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {address.streetAddress} · {address.addressLocality}
            </p>
          )}
          {children}
        </div>
        <div className="relative">
          <div className="relative">
            <img
              src={asset('/hero-light.webp')}
              alt={heroAlt}
              width={1400}
              height={1173}
              fetchPriority="high"
              decoding="async"
              className="hero-img-light w-full h-auto drop-shadow-[0_12px_24px_rgba(31,36,48,0.12)]"
            />
            <img
              src={asset('/hero-dark.webp')}
              alt={heroAlt}
              width={1400}
              height={1173}
              fetchPriority="high"
              decoding="async"
              className="hero-img-dark w-full h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
            />
            {/* The removable sign spans the lettering baked into both window illustrations. */}
            <svg viewBox="0 0 1400 1173" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="shop-fascia" x2="0" y2="1" gradientUnits="objectBoundingBox">
                  <stop stopColor="#183239" />
                  <stop offset="55%" stopColor="#2e5259" />
                  <stop offset="100%" stopColor="#203c44" />
                </linearGradient>
              </defs>
              <rect x="130" y="97" width="1140" height="103" rx="7" fill="url(#shop-fascia)" stroke="#142e34" strokeWidth="3" />
              <rect x="136" y="103" width="1128" height="91" rx="4" fill="none" stroke="#73908a" strokeOpacity=".45" strokeWidth="2" />
              <text x="700" y="149" textAnchor="middle" dominantBaseline="central" fontFamily="Georgia, serif" fontSize={fasciaSize} fill="#f4e3b9">
                {fasciaName}
              </text>
            </svg>
          </div>
          {hours.length > 0 && (
            <div className="absolute -bottom-3 left-2 sm:left-4 lg:-left-8 lg:bottom-6 z-10">
              <DoorSign hours={hours} closures={business.closures} compact />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function HeroHeading({ children }: ContentProps) {
  return (
    <h1 className="font-display text-[2.25rem] leading-[1.06] text-ink wrap-anywhere sm:text-5xl lg:text-[3.5rem]">
      {children}
    </h1>
  );
}

function HeroIntroduction({ children }: ContentProps) {
  return <p className="mt-3 max-w-lg text-[0.95rem] text-muted sm:mt-4 sm:text-lg">{children}</p>;
}

function HeroActions({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
      <SiteLink href="/contact/" className="button">
        {primary}
      </SiteLink>
      <SiteLink href="/collections/" className="button button-quiet">
        {secondary}
      </SiteLink>
    </div>
  );
}

function HeroTicket({ children }: ContentProps) {
  return (
    <p className="mt-4 inline-flex items-center gap-2 rounded border-2 border-dashed border-twine bg-surface px-3.5 py-1.5 text-sm font-semibold text-ink sm:mt-5">
      <GiftTagIcon className="w-4 h-4 text-accent shrink-0" />
      <span className="hand-note text-lg text-ink">{children}</span>
    </p>
  );
}

export const Hero = Object.assign(HeroSection, {
  Heading: HeroHeading,
  Introduction: HeroIntroduction,
  Actions: HeroActions,
  Ticket: HeroTicket,
});

/* ── 2. New on the shelves: Full-bleed Painted Wood Shelf Band ───────────── */
function NewShelfSection({ children }: ContentProps) {
  const newItems = products.filter(p => p.isNew);
  const collectionMap = new Map(collections.map(c => [c.id, c]));

  return (
    <section className="shelf-band relative border-y-2 border-ink pt-16 pb-18">
      {/* Scalloped paper shelf-liner along top border */}
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden no-print" aria-hidden="true">
        <ScallopedShelfEdge className="w-full h-4 block" fill="var(--bg)" stroke="var(--ink)" />
      </div>

      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">{children}</div>

        {/* Horizontal scroll with snap on mobile; wraps to one row on desktop */}
        <ul className="mt-8 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {newItems.map((item, idx) => {
            const maker = item.makerId ? makerById.get(item.makerId)?.name : 'Chosen by us';
            const col = collectionMap.get(item.collectionId);
            const badge = statusLabel(item.status);
            const tilt = idx % 2 === 0 ? '-rotate-1' : 'rotate-1';
            return (
              <li
                key={item.id}
                className="shelf-item snap-start shrink-0 w-56 lg:w-auto flex flex-col items-center"
              >
                {/* Drawn object resting on the shelf */}
                <div className="mb-2 flex h-20 items-end justify-center">
                  {col ? <CollectionMotif motif={col.motif} className="w-16 h-16" /> : null}
                </div>
                {/* Wooden shelf plank strip with brass brackets */}
                <div className="relative w-full">
                  <div className="h-3.5 w-full rounded-sm border-2 border-ink bg-shelf-plank shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_3px_0_rgba(0,0,0,0.35)]" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l-2 border-b-2 border-gold/60"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r-2 border-b-2 border-gold/60"
                  />
                </div>
                {/* Hand-written shop ticket pinned below plank */}
                <SiteLink
                  href={`/collections/#${item.collectionId}`}
                  className={`shop-ticket mt-3 w-full p-3.5 no-underline hover:no-underline ${tilt}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-base leading-snug text-ink">{item.name}</span>
                    <span className="shrink-0 font-bold text-primary-ink">{formatGbp(item.price)}</span>
                  </div>
                  <p className="hand-note mt-1 text-base text-muted">{maker}</p>
                  {badge ? (
                    <span className="status-stamp mt-2 text-accent">{badge}</span>
                  ) : (
                    <span className="mt-2 inline-block text-xs font-semibold text-primary-ink">In stock</span>
                  )}
                </SiteLink>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Bottom scalloped shelf liner transitioning into cabinet section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden no-print" aria-hidden="true">
        <ScallopedShelfEdge className="w-full h-4 block" fill="var(--surface)" stroke="var(--ink)" flip />
      </div>
    </section>
  );
}

function ShelfHeading({ children }: ContentProps) {
  return (
    <div>
      <p className="eyebrow text-gold">Fresh in this week</p>
      <h2 className="mt-1 font-display text-3xl text-shelf-ink sm:text-4xl">{children}</h2>
    </div>
  );
}

function ShelfLink({ children }: ContentProps) {
  return (
    <SiteLink href="/collections/" className="text-sm font-bold text-gold underline decoration-twine underline-offset-4">
      {children}
    </SiteLink>
  );
}

export const NewShelf = Object.assign(NewShelfSection, { Heading: ShelfHeading, Link: ShelfLink });

/* ── 3. Browse the cabinet: Centred Wooden Type-Case Cabinet ─────────────── */
function CabinetSectionRoot({ children }: ContentProps) {
  // Asymmetric printer's tray spans on desktop (12-col grid)
  const spans = [
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-4',
    'md:col-span-4',
    'md:col-span-4',
    'md:col-span-12',
  ];

  return (
    <section className="relative bg-surface py-16 sm:py-22 overflow-x-clip">
      <BotanicalCorner className="pointer-events-none absolute top-6 left-4 w-32 h-32 text-twine/16 hidden lg:block no-print" />
      <BotanicalCorner
        flipX
        flipY
        className="pointer-events-none absolute bottom-6 right-4 w-32 h-32 text-twine/16 hidden lg:block no-print"
      />

      <div className="wrap relative z-10">
        <div className="mx-auto max-w-2xl text-center">{children}</div>

        {/* Wooden type-case frame with brass drawer handles */}
        <div className="mx-auto mt-10 max-w-5xl rounded-md border-4 border-ink bg-shelf-plank p-3 sm:p-4 shadow-[inset_0_2px_6px_rgba(0,0,0,0.28),8px_8px_0_color-mix(in_srgb,var(--ink)_24%,transparent)]">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-12">
            {collections.map((col, idx) => (
              <SiteLink
                key={col.id}
                href={`/collections/#${col.id}`}
                className={`group relative flex flex-col justify-between rounded-sm border-2 border-ink bg-bg p-4 sm:p-5 no-underline hover:no-underline shadow-[inset_0_0_0_3px_var(--bg),inset_0_0_0_4px_color-mix(in_srgb,var(--twine)_35%,transparent)] transition-transform hover:-translate-y-0.5 ${
                  spans[idx] ?? 'md:col-span-4'
                } ${idx === 5 ? 'col-span-2 md:flex-row md:items-center md:gap-6' : ''}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <CollectionMotif
                    motif={col.motif}
                    className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 transition-transform group-hover:scale-105"
                  />
                  {/* Sculpted brass pull handle with side rivets */}
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex items-center justify-between px-1 h-3 w-10 rounded-full border border-ink bg-gold/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]"
                  >
                    <span className="h-1 w-1 rounded-full bg-ink/70" />
                    <span className="h-1 w-1 rounded-full bg-ink/70" />
                  </span>
                </div>
                <div className={idx === 5 ? 'mt-3 md:mt-0 md:flex-1' : 'mt-4'}>
                  <h3 className="font-display text-xl text-ink group-hover:text-primary-ink">{col.name}</h3>
                  <p className="mt-1 text-sm text-muted">{col.blurb}</p>
                </div>
              </SiteLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CabinetHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl text-ink sm:text-4xl">{children}</h2>;
}

function CabinetIntro({ children }: ContentProps) {
  return <p className="mt-2 text-base text-muted sm:text-lg">{children}</p>;
}

export const CabinetSection = Object.assign(CabinetSectionRoot, {
  Heading: CabinetHeading,
  Intro: CabinetIntro,
});

/* ── 4. Wrapped at the counter: Kraft Band with Overlapping Parcel ────────── */
function WrappingTeaserRoot({ children }: ContentProps) {
  const swatches = wrappingPapers.slice(0, 3);
  return (
    <section className="kraft-band relative py-18 sm:py-22">
      {/* Pinking-shears kraft paper top & bottom borders */}
      <div className="pointer-events-none absolute inset-x-0 -top-3.5 no-print" aria-hidden="true">
        <PinkingBorder fill="var(--surface-alt)" stroke="var(--ink)" />
      </div>

      <div className="wrap grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Signature parcel overlapping band edge */}
        <div className="relative flex justify-center lg:-ml-6 lg:-my-8">
          <WrappingParcel
            paper="magpie-sprig"
            ribbon="accent"
            tagText="Wrapped with care"
            className="w-full max-w-[340px] h-auto drop-shadow-[4px_6px_0_rgba(31,36,48,0.2)]"
          />
        </div>

        <div>
          {children}
          {/* Three fanned paper swatches */}
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {swatches.map((paper, idx) => (
              <div
                key={paper.id}
                className={`rounded border-2 border-ink bg-surface p-3.5 shadow-[3px_3px_0_var(--ink)] ${
                  idx === 0 ? '-rotate-2' : idx === 2 ? 'rotate-2' : ''
                }`}
              >
                <p className="font-display text-base text-ink">{paper.name}</p>
                <p className="mt-0.5 text-sm font-bold text-primary-ink">
                  {paper.price === 0 ? 'Free' : `£${paper.price.toFixed(2)} per gift`}
                </p>
                <p className="mt-1 text-xs text-muted">{paper.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-7">
            <SiteLink href="/wrapping/" className="button">
              Try the wrapping counter
            </SiteLink>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 -bottom-3.5 no-print" aria-hidden="true">
        <PinkingBorder fill="var(--surface-alt)" stroke="var(--ink)" flip />
      </div>
    </section>
  );
}

function WrappingHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl text-ink sm:text-4xl">{children}</h2>;
}

function WrappingBody({ children }: ContentProps) {
  return <p className="mt-3 text-base text-muted sm:text-lg">{children}</p>;
}

export const WrappingTeaser = Object.assign(WrappingTeaserRoot, {
  Heading: WrappingHeading,
  Body: WrappingBody,
});

/* ── 5. Made down the road: Postage-Stamp Album Page ─────────────────────── */
function MakersAlbumRoot({ children }: ContentProps) {
  const featured = makers.filter(m => m.featured);
  const tilts = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];

  return (
    <section className="album-band relative overflow-x-clip py-18 sm:py-22">
      <PostmarkWatermark className="pointer-events-none absolute -right-8 top-8 w-52 h-52 text-twine/16 rotate-12 no-print" />
      <div className="wrap relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-4">{children}</div>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((maker, idx) => (
            <li key={maker.id} className="relative p-2">
              {/* Photo-corner mounts */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-4 border-l-4 border-twine"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-4 border-r-4 border-twine"
              />
              <article className={`stamp-card h-full p-4 flex flex-col justify-between ${tilts[idx] ?? ''}`}>
                <div className="flex items-start justify-between gap-2 border-b border-dashed border-twine pb-2">
                  <span className="text-[0.7rem] font-bold uppercase tracking-widest text-muted">
                    Maker post
                  </span>
                  {showMakerDistances && <span className="font-display text-base text-accent">{maker.milesFromShop} mi</span>}
                </div>

                <div className="relative my-3 flex items-center justify-center">
                  <MakerVignette makerId={maker.id} className="h-20 w-20" />
                  <CancellationMark className="pointer-events-none absolute -right-2 -top-1 w-16 h-8 opacity-65" />
                </div>

                <div>
                  <h3 className="font-display text-lg text-ink leading-snug">{maker.name}</h3>
                  <p className="mt-0.5 text-sm font-semibold text-primary-ink">{maker.craft}</p>
                  <p className="hand-note mt-1 text-base text-muted">
                    {maker.town} · est. {maker.since}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function MakersHeading({ children }: ContentProps) {
  return (
    <div>
      <p className="eyebrow">Independent workshops</p>
      <h2 className="mt-1 font-display text-3xl text-ink sm:text-4xl">{children}</h2>
    </div>
  );
}

function MakersLink({ children }: ContentProps) {
  return (
    <SiteLink href="/makers/" className="text-link text-sm">
      {children}
    </SiteLink>
  );
}

export const MakersAlbum = Object.assign(MakersAlbumRoot, {
  Heading: MakersHeading,
  Link: MakersLink,
});

/* ── 6. Stuck for an idea?: Oversized Caprasimo Numerals on a Twine Line ─── */
function GiftHelpRoot({ children }: ContentProps) {
  return (
    <section className="twine-weave-band relative border-t-2 border-ink py-16 sm:py-22">
      <div className="wrap">{children}</div>
    </section>
  );
}

function GiftHelpHeading({ children }: ContentProps) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <h2 className="font-display text-3xl text-ink sm:text-4xl">{children}</h2>
      <TwineDivider className="mx-auto mt-3 w-full max-w-md h-6 no-print" />
    </div>
  );
}

function GiftHelpSteps({
  steps,
  ctaLabel,
}: {
  steps: readonly { title: string; body: string }[];
  ctaLabel: string;
}) {
  return (
    <div className="relative mt-10">
      {/* Horizontal twine line behind numerals on desktop */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-10 inset-x-12 border-t-2 border-dashed border-twine"
      />
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex flex-col items-center text-center">
            <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-ink bg-bg font-display text-4xl text-primary-ink ring-4 ring-surface shadow-[inset_0_0_0_4px_var(--bg),inset_0_0_0_5.5px_color-mix(in_srgb,var(--twine)_55%,transparent),3px_3px_0_var(--ink)]">
              {i + 1}
            </span>
            <h3 className="mt-5 font-display text-xl text-ink">{step.title}</h3>
            <p className="mt-2 max-w-xs text-sm text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10 text-center">
        <SiteLink href="/contact/" className="button">
          {ctaLabel}
        </SiteLink>
      </div>
    </div>
  );
}

export const GiftHelp = Object.assign(GiftHelpRoot, {
  Heading: GiftHelpHeading,
  Steps: GiftHelpSteps,
});

/* ── 7. Visit: Door Sign + Ledger Card & Map ─────────────────────── */
function VisitSectionRoot({ children }: ContentProps) {
  const { hours, location, mapAddress } = business;

  return (
    <section className="kraft-band relative overflow-x-clip py-18 sm:py-22">
      <div className="pointer-events-none absolute inset-x-0 -top-3.5 no-print" aria-hidden="true">
        <PinkingBorder fill="var(--surface-alt)" stroke="var(--ink)" />
      </div>
      <CompassWatermark className="pointer-events-none absolute -right-8 top-10 w-52 h-52 text-twine/16 no-print" />

      <div className="wrap relative z-10">
        <div className="max-w-2xl">{children}</div>

        <div className={`mt-10 grid items-start gap-10 ${location && hours.length ? 'lg:grid-cols-[0.9fr_1.1fr]' : 'max-w-2xl'}`}>
          {hours.length > 0 && (
            <div className="flex flex-col items-start gap-6">
              <DoorSign hours={hours} closures={business.closures} />
              <div className="brass-frame w-full p-6">
                <div className="flex items-center gap-2 border-b border-dashed border-twine pb-3">
                  <ClockIcon className="w-5 h-5 text-primary-ink" />
                  <h3 className="font-display text-xl text-ink">Opening hours</h3>
                </div>
                <ShopHours className="mt-4 divide-y divide-line/60 text-sm" />
              </div>
            </div>
          )}

          {location && (
            <div className="brass-frame p-5 sm:p-6">
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="w-5 h-5 text-accent shrink-0 mt-1" />
                <h3 className="font-display text-xl text-ink">{location}</h3>
              </div>
              <div className="mt-4 overflow-hidden rounded border-2 border-ink">
                <GoogleMap address={mapAddress} title={`Map showing the shop at ${location}`} />
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <a href={mapDirectionsUrl(mapAddress)} target="_blank" rel="noopener noreferrer" className="text-link">
                  Directions to the shop
                </a>
                <a href={mapSearchUrl(mapAddress)} target="_blank" rel="noopener noreferrer" className="text-link">
                  Open in Google Maps
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function VisitHeading({ children }: ContentProps) {
  return <h2 className="font-display text-3xl text-ink sm:text-4xl">{children}</h2>;
}

function VisitIntro({ children }: ContentProps) {
  return <p className="mt-2 text-base text-muted sm:text-lg">{children}</p>;
}

export const VisitSection = Object.assign(VisitSectionRoot, {
  Heading: VisitHeading,
  Intro: VisitIntro,
});
