'use client';

import { useEffect, useState } from 'react';
import { collections } from '../content/collections';
import { makerById } from '../content/makers';
import {
  ALLERGEN_NOTE,
  GIFT_FOR_OPTIONS,
  PRICE_BANDS,
  formatGbp,
  priceBandFor,
  products,
  statusLabel,
  type GiftForTag,
  type PriceBandId,
} from '../content/products';
import { CollectionMotif } from './artwork/cabinet-motifs';
import { GiftTagIcon } from './artwork/ornaments';
import { SiteLink } from './site-link';

const VALID_FOR = new Set<string>(GIFT_FOR_OPTIONS.map(o => o.id));
const VALID_PRICE = new Set<string>(PRICE_BANDS.map(b => b.id));

/**
 * Interactive Collections browser:
 * - Without JS: renders all 6 drawer sections and all 18 pegboard tickets; filter chips are not rendered.
 * - With JS: sticky gift-tag chip bar for who-it's-for & price band, live count, Clear button, and URL query sync.
 */
export function CollectionsBrowser() {
  const [mounted, setMounted] = useState(false);
  const [selectedFor, setSelectedFor] = useState<GiftForTag | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<PriceBandId | null>(null);

  useEffect(() => {
    setMounted(true);
    const params = new URLSearchParams(window.location.search);
    const forParam = params.get('for');
    const priceParam = params.get('price');
    if (forParam && VALID_FOR.has(forParam)) setSelectedFor(forParam as GiftForTag);
    if (priceParam && VALID_PRICE.has(priceParam)) setSelectedPrice(priceParam as PriceBandId);
  }, []);

  function syncUrl(nextFor: GiftForTag | null, nextPrice: PriceBandId | null) {
    const params = new URLSearchParams();
    if (nextFor) params.set('for', nextFor);
    if (nextPrice) params.set('price', nextPrice);
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }

  function toggleFor(tag: GiftForTag) {
    const next = selectedFor === tag ? null : tag;
    setSelectedFor(next);
    syncUrl(next, selectedPrice);
  }

  function togglePrice(band: PriceBandId) {
    const next = selectedPrice === band ? null : band;
    setSelectedPrice(next);
    syncUrl(selectedFor, next);
  }

  function clearAll() {
    setSelectedFor(null);
    setSelectedPrice(null);
    syncUrl(null, null);
  }

  const filtered = products.filter(item => {
    if (selectedFor && !item.giftFor.includes(selectedFor)) return false;
    if (selectedPrice && priceBandFor(item.price) !== selectedPrice) return false;
    return true;
  });

  const activeForLabel = GIFT_FOR_OPTIONS.find(o => o.id === selectedFor)?.label.toLowerCase();
  const activePriceLabel = PRICE_BANDS.find(b => b.id === selectedPrice)?.label.toLowerCase();
  const hasFilters = Boolean(selectedFor || selectedPrice);

  const countText = hasFilters
    ? `${filtered.length} ${filtered.length === 1 ? 'gift' : 'gifts'}${
        activeForLabel ? ` for ${activeForLabel}` : ''
      }${activePriceLabel ? ` · ${activePriceLabel}` : ''}`
    : `${products.length} gifts across ${collections.length} cabinet drawers`;

  // Irregular pegboard ticket widths so there is never a uniform card grid
  const pegWidths = [
    'md:w-[calc(38%-1rem)]',
    'md:w-[calc(29%-1rem)]',
    'md:w-[calc(33%-1rem)]',
    'md:w-[calc(44%-1rem)]',
    'md:w-[calc(56%-1rem)]',
  ];

  return (
    <div>
      {/* Progressive-enhancement sticky gift-tag filter bar (only rendered with JS) */}
      {mounted ? (
        <div className="sticky top-0 z-30 border-b-2 border-ink bg-bg/95 backdrop-blur-xs py-4 no-print">
          <div className="wrap space-y-3">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by who it's for">
              <span className="inline-flex items-center gap-1.5 mr-1 text-xs font-bold uppercase tracking-wider text-muted">
                <GiftTagIcon className="w-4 h-4 text-accent" />
                Who it&apos;s for:
              </span>
              {GIFT_FOR_OPTIONS.map(option => {
                const active = selectedFor === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFor(option.id)}
                    className={`rounded-sm border-2 px-3 py-1.5 text-sm font-semibold transition-colors ${
                      active
                        ? 'border-ink bg-primary text-on-primary shadow-[2px_2px_0_var(--ink)]'
                        : 'border-twine bg-surface text-ink hover:bg-surface-alt'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by price band">
                <span className="mr-1 text-xs font-bold uppercase tracking-wider text-muted">Price:</span>
                {PRICE_BANDS.map(band => {
                  const active = selectedPrice === band.id;
                  return (
                    <button
                      key={band.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => togglePrice(band.id)}
                      className={`rounded-sm border-2 px-3 py-1 text-sm font-semibold transition-colors ${
                        active
                          ? 'border-ink bg-accent text-on-primary shadow-[2px_2px_0_var(--ink)]'
                          : 'border-twine bg-surface text-ink hover:bg-surface-alt'
                      }`}
                    >
                      {band.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <p className="text-sm font-semibold text-ink" role="status" aria-live="polite">
                  {countText}
                </p>
                {hasFilters ? (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-sm font-bold text-primary-ink underline decoration-twine underline-offset-4"
                  >
                    Clear
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Cabinet drawer sections */}
      <div className="wrap py-12 space-y-16">
        {filtered.length === 0 ? (
          <div className="rounded border-2 border-ink bg-surface p-8 text-center shadow-[4px_4px_0_var(--ink)]">
            <p className="font-display text-2xl text-ink">No gifts match that exact mix</p>
            <p className="mt-2 text-muted">
              Try clearing a filter, or{' '}
              <SiteLink href="/contact/" className="text-link">
                ask us for an idea
              </SiteLink>
              .
            </p>
            <button type="button" onClick={clearAll} className="button mt-5">
              Clear filters
            </button>
          </div>
        ) : (
          collections.map((collection, colIndex) => {
            const items = filtered.filter(p => p.collectionId === collection.id);
            if (items.length === 0) return null;

            return (
              <section
                key={collection.id}
                id={collection.id}
                aria-labelledby={`heading-${collection.id}`}
                className="scroll-mt-36"
              >
                {/* Drawer brass header */}
                <div className="flex flex-wrap items-center gap-4 border-b-2 border-dashed border-twine pb-5">
                  <div className="brass-label">
                    <CollectionMotif motif={collection.motif} className="w-12 h-12 shrink-0" />
                    <div>
                      <h2 id={`heading-${collection.id}`} className="font-display text-2xl text-ink sm:text-3xl">
                        {collection.name}
                      </h2>
                      <p className="text-sm text-muted">{collection.blurb}</p>
                    </div>
                  </div>
                </div>

                {/* Pegboard rail with irregular-width pinned tickets */}
                <ul className="mt-7 flex flex-wrap gap-5 items-stretch">
                  {items.map((product, idx) => {
                    const maker = product.makerId ? makerById.get(product.makerId) : undefined;
                    const stamp = statusLabel(product.status);
                    const widthClass = pegWidths[(colIndex + idx) % pegWidths.length];
                    const tilt = (colIndex + idx) % 3 === 0 ? '-rotate-[0.6deg]' : (colIndex + idx) % 3 === 1 ? 'rotate-[0.5deg]' : '';

                    return (
                      <li
                        key={product.id}
                        className={`shop-ticket w-full ${widthClass} flex-grow md:max-w-[54%] p-5 flex flex-col justify-between ${tilt}`}
                      >
                        <div>
                          {/* Brass pegboard pin */}
                          <span
                            aria-hidden="true"
                            className="mx-auto mb-3 block h-3 w-3 rounded-full border-2 border-ink bg-gold"
                          />
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-xl text-ink leading-snug">{product.name}</h3>
                            <span className="shrink-0 rounded bg-surface-alt px-2.5 py-0.5 text-base font-bold text-ink border border-twine">
                              {formatGbp(product.price)}
                            </span>
                          </div>
                          <p className="hand-note mt-1 text-lg text-primary-ink">
                            {maker ? `${maker.name} · ${maker.town}` : 'Chosen by us'}
                          </p>
                          <p className="mt-2.5 text-sm text-muted">{product.description}</p>
                        </div>

                        <div className="mt-4 space-y-2 border-t border-dashed border-line pt-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1.5">
                              {product.giftFor.map(tag => (
                                <span
                                  key={tag}
                                  className="rounded-sm bg-bg px-2 py-0.5 text-xs font-semibold text-muted border border-line"
                                >
                                  {GIFT_FOR_OPTIONS.find(o => o.id === tag)?.label}
                                </span>
                              ))}
                            </div>
                            {stamp ? (
                              <span
                                className={`status-stamp ${
                                  product.status === 'sold-out'
                                    ? 'text-muted'
                                    : product.status === 'made-to-order'
                                      ? 'text-sheen'
                                      : 'text-accent'
                                }`}
                              >
                                {stamp}
                              </span>
                            ) : (
                              <span className="text-xs font-semibold text-primary-ink">On the shelves</span>
                            )}
                          </div>

                          {product.containsFood ? (
                            <p className="rounded bg-surface-alt/70 px-2.5 py-1.5 text-xs text-ink border border-twine/60">
                              {ALLERGEN_NOTE}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
