import type { Maker } from '../../content/makers';

/** Block-print craft vignette inside each maker's postage stamp. */
export function MakerVignette({ makerId, className = 'w-20 h-20' }: { makerId: string; className?: string }) {
  switch (makerId) {
    case 'hob-and-kiln':
      // Pot on a wheel
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <ellipse cx="40" cy="64" rx="26" ry="7" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M27 26h26c2 10 4 22-3 34H30c-7-12-5-24-3-34Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M26 38c9 3 19 3 28 0M28 48c8 2 16 2 24 0" stroke="var(--surface)" strokeWidth="1.8" />
          <path d="M20 22h40" stroke="var(--twine)" strokeWidth="1.6" strokeDasharray="4 4" />
        </svg>
      );
    case 'ouse-valley-candles':
      // Pouring soy wax into candle jar
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path d="M16 14l20 10-8 14-14-10Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M34 26c4 6 6 14 6 22" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="26" y="44" width="32" height="24" rx="3" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="32" y="51" width="20" height="10" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
      );
    case 'wren-and-wool':
      // Knitting needles and yarn ball
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path d="M16 64L64 16M64 64L16 16" stroke="var(--twine)" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="64" cy="16" r="3.5" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="3.5" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.8" />
          <circle cx="40" cy="44" r="18" fill="var(--sheen)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M26 38c8-4 20-2 28 4M24 46c9-2 21 0 30 6M28 54c8-2 16 0 22 4" stroke="var(--surface)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'shepherds-press':
      // Letterpress brayer roller & card
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <rect x="14" y="42" width="52" height="24" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M22 51h36M22 58h24" stroke="var(--twine)" strokeWidth="2" strokeLinecap="round" />
          <rect x="18" y="20" width="44" height="14" rx="5" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M40 20v-8" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'beck-and-board':
      // Carved wooden spoon
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path d="M24 66L50 38" stroke="var(--twine)" strokeWidth="6" strokeLinecap="round" />
          <path d="M24 66L50 38" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="56" cy="28" rx="13" ry="17" transform="rotate(38 56 28)" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <ellipse cx="56" cy="28" rx="7" ry="10" transform="rotate(38 56 28)" stroke="var(--twine)" strokeWidth="1.6" />
        </svg>
      );
    case 'moorland-larder':
      // Jam jar with gingham cloth lid
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <rect x="22" y="28" width="36" height="40" rx="6" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M18 28c2-12 42-12 44 0l-4 5H22l-4-5Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M22 30h36" stroke="var(--twine)" strokeWidth="2.4" />
          <rect x="28" y="40" width="24" height="16" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M33 48h14" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      // Silver Thread Studio: ring on mandrel
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path d="M24 68L52 14l8 4-28 54Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="42" cy="42" rx="16" ry="8" transform="rotate(28 42 42)" fill="none" stroke="var(--gold)" strokeWidth="5" />
          <ellipse cx="42" cy="42" rx="16" ry="8" transform="rotate(28 42 42)" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <circle cx="54" cy="30" r="3" fill="var(--sheen)" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
      );
  }
}

/** Wavy postal cancellation mark overlay. */
export function CancellationMark({ className = 'w-20 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 40" fill="none" aria-hidden="true" className={className}>
      <path d="M4 10c10-6 20 6 30 0s20 6 30 0 20 6 28 0" stroke="var(--twine)" strokeWidth="1.5" opacity="0.7" />
      <path d="M4 20c10-6 20 6 30 0s20 6 30 0 20 6 28 0" stroke="var(--twine)" strokeWidth="1.5" opacity="0.7" />
      <path d="M4 30c10-6 20 6 30 0s20 6 30 0 20 6 28 0" stroke="var(--twine)" strokeWidth="1.5" opacity="0.7" />
    </svg>
  );
}

/** Simplified block-print map of North Yorkshire with York Minster, Whitby coast, dotted roads & pins. */
export function NorthYorkshireMap({ makers }: { makers: readonly Maker[] }) {
  const coords: Record<string, { x: number; y: number; labelDx?: number; labelDy?: number }> = {
    'silver-thread': { x: 256, y: 244, labelDx: -84, labelDy: 24 },
    'ouse-valley-candles': { x: 280, y: 318, labelDx: 12, labelDy: 5 },
    'hob-and-kiln': { x: 432, y: 204, labelDx: 12, labelDy: 4 },
    'beck-and-board': { x: 210, y: 122, labelDx: -76, labelDy: -8 },
    'shepherds-press': { x: 318, y: 118, labelDx: 12, labelDy: -6 },
    'wren-and-wool': { x: 458, y: 132, labelDx: 12, labelDy: 4 },
    'moorland-larder': { x: 590, y: 66, labelDx: -72, labelDy: -14 },
  };

  return (
    <svg
      viewBox="0 0 760 370"
      fill="none"
      role="img"
      aria-label="Illustrated map of North Yorkshire showing York and the seven maker towns within 47 miles"
      className="w-full h-auto"
    >
      {/* Landmass & North Sea */}
      <rect x="6" y="6" width="748" height="358" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.5" />
      <path
        d="M585 8C605 58 632 102 664 152C692 198 712 246 752 280V8Z"
        fill="var(--primary)"
        opacity="0.22"
      />
      <path
        d="M585 8C605 58 632 102 664 152C692 198 712 246 752 280"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeDasharray="6 4"
      />
      <text x="688" y="96" fill="var(--primary-ink)" style={{ fontFamily: 'var(--font-hand)', fontSize: '20px' }}>
        North Sea
      </text>

      {/* River Ouse curve */}
      <path d="M168 36C210 116 242 184 264 252C276 292 286 326 306 362" stroke="var(--primary)" strokeWidth="3" opacity="0.45" />

      {/* Dotted roads radiating from York (264, 240) */}
      {makers.map(maker => {
        const pt = coords[maker.id];
        if (!pt || maker.milesFromShop <= 1) return null;
        return (
          <path
            key={maker.id}
            d={`M264 240 Q${(264 + pt.x) / 2} ${(240 + pt.y) / 2 - 14} ${pt.x} ${pt.y}`}
            stroke="var(--twine)"
            strokeWidth="2.2"
            strokeDasharray="5 5"
          />
        );
      })}

      {/* York Minster silhouette at centre */}
      <g transform="translate(242 204)">
        <path d="M8 38V14h8v10h12V14h8v24H8Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M12 14V6M32 14V6" stroke="var(--ink)" strokeWidth="2" />
        <text x="22" y="54" textAnchor="middle" fill="var(--ink)" style={{ fontFamily: 'var(--font-display)', fontSize: '15px' }}>
          YORK
        </text>
      </g>

      {/* Maker pins */}
      {makers.map(maker => {
        const pt = coords[maker.id];
        if (!pt) return null;
        return (
          <g key={maker.id} transform={`translate(${pt.x} ${pt.y})`}>
            <circle cx="0" cy="0" r="7" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="0" cy="0" r="2.5" fill="var(--surface)" />
            <text
              x={pt.labelDx ?? 12}
              y={pt.labelDy ?? 4}
              fill="var(--ink)"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 700 }}
            >
              {maker.town} ({maker.milesFromShop} mi)
            </text>
          </g>
        );
      })}

      {/* Compass rose */}
      <g transform="translate(76 306)">
        <circle cx="0" cy="0" r="22" fill="var(--bg)" stroke="var(--twine)" strokeWidth="1.8" strokeDasharray="3 3" />
        <path d="M0 -18L4 -2L0 18L-4 -2Z" fill="var(--ink)" />
        <path d="M-16 0L16 0" stroke="var(--twine)" strokeWidth="1.8" />
        <text x="0" y="-25" textAnchor="middle" fill="var(--ink)" style={{ fontFamily: 'var(--font-display)', fontSize: '12px' }}>
          N
        </text>
      </g>
    </svg>
  );
}
