import { useId } from 'react';
import type { PaperPattern, RibbonColour } from '../../content/wrapping';

type ParcelProps = {
  /** Static paper pattern (omitted in interactive CSS :has() mode). */
  paper?: PaperPattern;
  /** Static ribbon colour token (omitted in interactive CSS :has() mode). */
  ribbon?: RibbonColour;
  /** Hand-written text on the hanging gift tag. */
  tagText?: string;
  /** When true, pattern & ribbon respond to .wrapping-counter :has() radios without JS. */
  interactive?: boolean;
  /** Triggers bow re-tie animation in interactive mode. */
  retie?: boolean;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  className?: string;
};

const RIBBON_VAR: Record<RibbonColour, string> = {
  twine: 'var(--twine)',
  accent: 'var(--accent)',
  primary: 'var(--primary)',
  gold: 'var(--gold)',
};

const PAPER_BG: Record<PaperPattern, string> = {
  kraft: 'var(--surface-alt)',
  'magpie-sprig': 'var(--surface)',
  'berry-gingham': 'var(--surface)',
  'winter-stars': '#1D2A44',
  'meadow-print': '#E7EBD6',
};

/**
 * Signature element: the block-print wrapping-counter parcel.
 * Works both statically (Home hero & Home teaser) and interactively via CSS :has() on /wrapping/.
 */
export function WrappingParcel({
  paper = 'kraft',
  ribbon = 'twine',
  tagText = 'For you',
  interactive = false,
  retie = false,
  x,
  y,
  width,
  height,
  className = 'w-full max-w-[290px] h-auto',
}: ParcelProps) {
  const uid = useId().replace(/:/g, '');
  const pKraft = `pat-kraft-${uid}`;
  const pMagpie = `pat-magpie-${uid}`;
  const pGingham = `pat-gingham-${uid}`;
  const pStars = `pat-stars-${uid}`;
  const pMeadow = `pat-meadow-${uid}`;
  const clipBox = `clip-box-${uid}`;

  const ribbonFill = interactive ? 'var(--parcel-ribbon-color, var(--twine))' : RIBBON_VAR[ribbon];
  const baseFill = interactive ? 'var(--parcel-paper-fill, var(--surface-alt))' : PAPER_BG[paper];

  const show = (pat: PaperPattern) => (interactive ? undefined : paper === pat ? 1 : 0);

  return (
    <svg
      x={x}
      y={y}
      width={width}
      height={height}
      viewBox="0 0 280 240"
      fill="none"
      role="img"
      aria-label="A hand-wrapped gift parcel tied with ribbon and a gift tag"
      className={width ? undefined : className}
    >
      <defs>
        <clipPath id={clipBox}>
          <path d="M38 78L240 74L244 208L42 212Z" />
        </clipPath>

        {/* 1. Kraft speckle */}
        <pattern id={pKraft} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="7" r="1.2" fill="var(--twine)" opacity="0.45" />
          <circle cx="17" cy="4" r="0.9" fill="var(--ink)" opacity="0.22" />
          <circle cx="12" cy="16" r="1.1" fill="var(--twine)" opacity="0.4" />
          <circle cx="21" cy="20" r="0.8" fill="var(--ink)" opacity="0.2" />
          <path d="M2 19l4-1" stroke="var(--twine)" strokeWidth="0.9" opacity="0.35" />
        </pattern>

        {/* 2. Magpie & Sprig */}
        <pattern id={pMagpie} width="46" height="44" patternUnits="userSpaceOnUse">
          <path d="M10 18c3-4 8-5 12-3l5 1-5 2c-1 4-5 6-10 5l-5 4 3-9Z" fill="var(--ink)" opacity="0.88" />
          <circle cx="20" cy="16" r="1" fill="var(--surface)" />
          <path d="M31 33c3-6 7-10 10-12" stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="34" cy="25" r="2.2" fill="var(--accent)" />
          <circle cx="39" cy="29" r="2" fill="var(--accent)" />
          <path d="M30 28c-3-1-4-3-4-5 3 0 5 2 4 5Z" fill="var(--primary)" />
        </pattern>

        {/* 3. Berry Gingham */}
        <pattern id={pGingham} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="14" height="28" fill="var(--accent)" opacity="0.28" />
          <rect x="0" y="0" width="28" height="14" fill="var(--accent)" opacity="0.28" />
          <rect x="0" y="0" width="14" height="14" fill="var(--accent)" opacity="0.28" />
        </pattern>

        {/* 4. Winter Stars */}
        <pattern id={pStars} width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M12 6l1.7 4.3 4.3 1.7-4.3 1.7L12 18l-1.7-4.3L6 12l4.3-1.7L12 6Z" fill="var(--gold)" />
          <circle cx="30" cy="11" r="1.5" fill="#FFFBF4" opacity="0.85" />
          <path d="M28 24l1.1 2.9 2.9 1.1-2.9 1.1L28 32l-1.1-2.9L24 28l2.9-1.1L28 24Z" fill="var(--gold)" opacity="0.9" />
          <circle cx="9" cy="30" r="1.2" fill="#FFFBF4" opacity="0.7" />
        </pattern>

        {/* 5. Meadow Print */}
        <pattern id={pMeadow} width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M10 30c0-8 2-14 4-19" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="14" cy="10" r="3" fill="var(--gold)" />
          <circle cx="14" cy="10" r="1.2" fill="var(--ink)" />
          <path d="M26 32c0-7-1-12-3-16" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="23" cy="15" r="2.4" fill="var(--accent)" />
        </pattern>
      </defs>

      {/* Soft block-print offset ground shadow */}
      <ellipse cx="144" cy="218" rx="108" ry="11" fill="var(--ink)" opacity="0.14" />

      {/* Main parcel body */}
      <path
        d="M38 78L240 74L244 208L42 212Z"
        style={{ fill: baseFill }}
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Pattern overlays clipped to box */}
      <g clipPath={`url(#${clipBox})`}>
        <rect
          x="34" y="70" width="214" height="146"
          fill={`url(#${pKraft})`}
          className={interactive ? 'parcel-pattern parcel-pattern--kraft' : undefined}
          style={interactive ? undefined : { opacity: show('kraft') }}
        />
        <rect
          x="34" y="70" width="214" height="146"
          fill={`url(#${pMagpie})`}
          className={interactive ? 'parcel-pattern parcel-pattern--magpie-sprig' : undefined}
          style={interactive ? undefined : { opacity: show('magpie-sprig') }}
        />
        <rect
          x="34" y="70" width="214" height="146"
          fill={`url(#${pGingham})`}
          className={interactive ? 'parcel-pattern parcel-pattern--berry-gingham' : undefined}
          style={interactive ? undefined : { opacity: show('berry-gingham') }}
        />
        <rect
          x="34" y="70" width="214" height="146"
          fill={`url(#${pStars})`}
          className={interactive ? 'parcel-pattern parcel-pattern--winter-stars' : undefined}
          style={interactive ? undefined : { opacity: show('winter-stars') }}
        />
        <rect
          x="34" y="70" width="214" height="146"
          fill={`url(#${pMeadow})`}
          className={interactive ? 'parcel-pattern parcel-pattern--meadow-print' : undefined}
          style={interactive ? undefined : { opacity: show('meadow-print') }}
        />

        {/* Folded parcel lid rim & hand-cut crosshatch shading */}
        <path d="M38 96L241 92" stroke="var(--ink)" strokeWidth="2" />
        <path d="M44 102l8-3M56 102l8-3M68 102l8-3M212 99l8-3M224 98l8-3" stroke="var(--ink)" strokeWidth="1.2" opacity="0.35" />
        <path d="M228 96L230 207" stroke="var(--ink)" strokeWidth="1.4" opacity="0.2" />
      </g>

      {/* Re-stroke outer box crispness */}
      <path d="M38 78L240 74L244 208L42 212Z" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Horizontal & vertical ribbons */}
      <path
        d="M39 135L242 132L242.5 152L39.5 155Z"
        style={{ fill: ribbonFill }}
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M128 76L149 75.5L152 210L131 210.5Z"
        style={{ fill: ribbonFill }}
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Hand-tied bow */}
      <g className="parcel-bow" data-retie={retie ? 'true' : undefined}>
        {/* Left loop */}
        <path
          d="M138 75C120 45 86 42 84 62C82 78 112 80 136 77Z"
          style={{ fill: ribbonFill }}
          stroke="var(--ink)"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Right loop */}
        <path
          d="M142 75C160 44 195 43 196 63C197 79 167 79 144 77Z"
          style={{ fill: ribbonFill }}
          stroke="var(--ink)"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Bow tails */}
        <path
          d="M134 78L108 112L119 114L140 82Z"
          style={{ fill: ribbonFill }}
          stroke="var(--ink)"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M145 78L173 111L162 114L140 82Z"
          style={{ fill: ribbonFill }}
          stroke="var(--ink)"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Knot */}
        <ellipse cx="140" cy="76" rx="11" ry="9" style={{ fill: ribbonFill }} stroke="var(--ink)" strokeWidth="2.3" />
      </g>

      {/* Hanging hand-written gift tag */}
      <g transform="translate(166 98) rotate(9)">
        <path d="M2 -16C8 -6 14 2 18 8" stroke="var(--twine)" strokeWidth="1.8" strokeDasharray="3 2" />
        <path
          d="M10 6L68 6L76 20L68 34L10 34L4 20Z"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="15" cy="20" r="3" fill="var(--bg)" stroke="var(--twine)" strokeWidth="1.5" />
        <text
          x="42"
          y="25"
          textAnchor="middle"
          fill="var(--ink)"
          style={{ fontFamily: 'var(--font-hand)', fontSize: '14px' }}
        >
          {tagText}
        </text>
      </g>
    </svg>
  );
}
