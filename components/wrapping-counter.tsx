'use client';

import { useEffect, useRef, useState } from 'react';
import {
  formatWrappingPrice,
  wrappingPapers,
  wrappingRibbons,
  wrappingTotalLabel,
  type PaperPattern,
  type WrappingPaper,
  type WrappingRibbon,
} from '../content/wrapping';
import { RibbonSpoolIcon, ScissorsIcon } from './artwork/ornaments';
import { WrappingParcel } from './artwork/parcel';

const SWATCH_BG: Record<PaperPattern, string> = {
  kraft: 'bg-surface-alt',
  'magpie-sprig': 'bg-surface',
  'berry-gingham': 'berry-gingham-band',
  'winter-stars': 'bg-[#1D2A44] text-[#FFFBF4]',
  'meadow-print': 'bg-[#E7EBD6] text-[#1F2430]',
};

const RIBBON_SWATCH: Record<WrappingRibbon['colour'], string> = {
  twine: 'bg-twine',
  accent: 'bg-accent',
  primary: 'bg-primary',
  gold: 'bg-gold',
};

/**
 * Interactive Wrapping Counter:
 * - Native radio groups drive the parcel SVG via pure CSS :has() so previews work even without JS.
 * - Client enhancement updates the summary tag, triggers bow re-tie motion on ribbon change,
 *   sets fallback data attributes for browsers without :has(), and offers "Copy for your message".
 */
export function WrappingCounter() {
  const [paperId, setPaperId] = useState<string>('kraft');
  const [ribbonId, setRibbonId] = useState<string>('jute-twine');
  const [retie, setRetie] = useState(false);
  const [canCopy, setCanCopy] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const retieRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setCanCopy(typeof navigator !== 'undefined' && !!navigator.clipboard?.writeText);
    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(retieRef.current);
    };
  }, []);

  const selectedPaper: WrappingPaper =
    wrappingPapers.find(p => p.id === paperId) ?? wrappingPapers[0];
  const selectedRibbon: WrappingRibbon =
    wrappingRibbons.find(r => r.id === ribbonId) ?? wrappingRibbons[0];

  const totalText = wrappingTotalLabel(selectedPaper, selectedRibbon);
  const summaryPhrase = `Wrap: ${selectedPaper.name} paper, ${selectedRibbon.name.toLowerCase()} ribbon`;

  function handleRibbonChange(nextId: string) {
    setRibbonId(nextId);
    setRetie(false);
    clearTimeout(retieRef.current);
    requestAnimationFrame(() => {
      setRetie(true);
      retieRef.current = setTimeout(() => setRetie(false), 420);
    });
  }

  async function copySelection() {
    try {
      await navigator.clipboard.writeText(summaryPhrase);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopyState('idle'), 4000);
  }

  return (
    <div
      className="wrapping-counter rounded-md border-2 border-ink bg-surface p-6 sm:p-8 shadow-[6px_6px_0_var(--ink)]"
      data-paper={selectedPaper.id}
      data-ribbon={selectedRibbon.id}
    >
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] items-center">
        {/* Left: Counter top illustration with live parcel */}
        <div className="kraft-band relative rounded border-2 border-ink p-6 flex flex-col items-center">
          <div className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-muted mb-2">
            <span className="inline-flex items-center gap-1.5">
              <ScissorsIcon className="w-4 h-4 text-ink" />
              Wrapping counter
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RibbonSpoolIcon className="w-4 h-4 text-accent" />
              Live preview
            </span>
          </div>

          <WrappingParcel
            interactive
            retie={retie}
            tagText={selectedPaper.price === 0 && selectedRibbon.price === 0 ? 'Free wrap' : 'With love'}
            className="w-full max-w-[300px] h-auto"
          />

          {/* Summary gift tag */}
          <div className="mt-4 w-full rounded border-2 border-dashed border-twine bg-surface px-4 py-3 text-center">
            <p className="font-display text-lg text-ink" role="status" aria-live="polite">
              {selectedPaper.name} with {selectedRibbon.name.toLowerCase()} —{' '}
              <span className="text-primary-ink">{totalText}</span>
            </p>
            <p className="mt-0.5 text-xs text-muted">{selectedPaper.note}</p>

            {canCopy ? (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                <button type="button" onClick={copySelection} className="button button-quiet text-sm">
                  Copy for your message
                </button>
                {copyState === 'copied' ? (
                  <span className="text-xs font-semibold text-primary-ink" role="status" aria-live="polite">
                    Copied: &ldquo;{summaryPhrase}&rdquo;
                  </span>
                ) : copyState === 'failed' ? (
                  <span className="text-xs text-muted" role="status" aria-live="polite">
                    Couldn&apos;t copy — mention {selectedPaper.name} &amp; {selectedRibbon.name} in your note.
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {/* Right: Native radio groups for papers and ribbons */}
        <div className="space-y-8">
          <fieldset>
            <legend className="font-display text-2xl text-ink">1. Choose your paper</legend>
            <p className="mt-1 text-sm text-muted">
              Plain kraft is always free. Patterned sheets are block-printed on thick recycled stock.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {wrappingPapers.map(paper => (
                <label
                  key={paper.id}
                  className={`swatch-option relative flex items-start gap-3 rounded border-2 p-3.5 transition-all ${
                    paper.available
                      ? 'cursor-pointer border-line bg-bg hover:border-twine'
                      : 'cursor-not-allowed border-dashed border-line bg-bg/60 opacity-65'
                  }`}
                >
                  <input
                    type="radio"
                    name="paper"
                    value={paper.id}
                    defaultChecked={paper.id === 'kraft'}
                    disabled={!paper.available}
                    onChange={() => setPaperId(paper.id)}
                    className="mt-1 accent-primary"
                  />
                  <span
                    aria-hidden="true"
                    className={`h-9 w-9 shrink-0 rounded-sm border-2 border-ink ${SWATCH_BG[paper.pattern]}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-sm text-ink">{paper.name}</span>
                    <span className="block text-xs font-semibold text-primary-ink">
                      {paper.available ? formatWrappingPrice(paper.price) : paper.note}
                    </span>
                    {paper.available ? (
                      <span className="mt-0.5 block text-xs text-muted">{paper.note}</span>
                    ) : null}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-2xl text-ink">2. Pick a ribbon or twine</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {wrappingRibbons.map(ribbon => (
                <label
                  key={ribbon.id}
                  className="swatch-option flex cursor-pointer items-center gap-3 rounded border-2 border-line bg-bg p-3.5 transition-all hover:border-twine"
                >
                  <input
                    type="radio"
                    name="ribbon"
                    value={ribbon.id}
                    defaultChecked={ribbon.id === 'jute-twine'}
                    onChange={() => handleRibbonChange(ribbon.id)}
                    className="accent-primary"
                  />
                  <span
                    aria-hidden="true"
                    className={`h-6 w-10 shrink-0 rounded-sm border-2 border-ink ${RIBBON_SWATCH[ribbon.colour]}`}
                  />
                  <span className="min-w-0">
                    <span className="block font-bold text-sm text-ink">{ribbon.name}</span>
                    <span className="block text-xs font-semibold text-primary-ink">
                      {formatWrappingPrice(ribbon.price)}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
    </div>
  );
}
