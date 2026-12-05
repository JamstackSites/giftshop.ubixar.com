import type { SVGProps } from 'react';

/** Standing/profile magpie mark inside a twine circle for the header & footer stamp. */
export function MagpieMark({ className = 'w-11 h-11', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="32" cy="32" r="29" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="32" cy="32" r="25" stroke="var(--twine)" strokeWidth="2" strokeDasharray="4.5 3.5" />
      {/* Offset block-print sheen shadow */}
      <path
        d="M17 44c3-10 8-19 17-21 6-1.3 10.5 1 12.5 5.5l7.5 2.3-8 3.2c-1 6-6 10.5-14 11.5L17 44Z"
        fill="var(--sheen)"
        transform="translate(2 1.5)"
        opacity="0.35"
      />
      <path
        d="M16 44c3-10.5 8-19.5 17-21.5 6-1.3 11 1 13 5.8l8 2.4-8.5 3.3c-1.2 6-6.2 10.5-14.5 11.5L16 44Z"
        fill="var(--ink)"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* White breast */}
      <path d="M21 43.5c4-3.8 9-5 14-4.5 2.4.3 4.3 1.2 5.8 2.4-3.5 3.4-8.4 4.8-14.8 4.6L21 43.5Z" fill="var(--surface)" />
      {/* Iridescent wing glint */}
      <path d="M24 30c3.2-3.8 8-5.3 12.5-4.3" stroke="var(--sheen)" strokeWidth="2.4" strokeLinecap="round" />
      {/* Eye */}
      <circle cx="39" cy="27.5" r="2.3" fill="var(--surface)" />
      <circle cx="39.6" cy="27.5" r="1.1" fill="var(--ink)" />
      {/* Gold beak accent */}
      <path d="M46.5 27.8L55 30.2l-8.2 3.1" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/** Perching magpie with an iridescent wing and hover-tilting head group. */
export function MagpiePerching({ className = 'w-28 h-24', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 130 104" fill="none" aria-hidden="true" className={className} {...props}>
      {/* Long block-print tail feathers */}
      <path
        d="M44 58L9 87c-1.5 1.3-.8 3.6 1.2 3.8l10.5-4.2 31-22"
        fill="var(--sheen)"
        transform="translate(2 2)"
        opacity="0.4"
      />
      <path
        d="M44 57L8 86c-1.5 1.3-.8 3.6 1.2 3.8l11.5-4.4 31-21.5"
        fill="var(--ink)"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 83l26-19" stroke="var(--sheen)" strokeWidth="2" strokeLinecap="round" />

      {/* Legs */}
      <path d="M62 72l-4 18m0 0l-6 2m6-2l5 2M74 71l2 19m0 0l-5 2m5-2l6 2" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />

      {/* Body */}
      <path
        d="M43 56c3-14 14-24 29-24 10 0 17 6 19 16 2 11-5 23-18 25-14 2-26-4-30-17Z"
        fill="var(--ink)"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* White belly */}
      <path
        d="M52 67c7 5 18 6 26 2 6-3 10-9 10-16-6 3-13 3-20 2-8-1-13 5-16 12Z"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="1.8"
      />
      {/* Iridescent wing */}
      <path
        d="M48 48c7-9 19-12 30-7-5 9-14 15-26 16-4 0-6-4-4-9Z"
        fill="var(--sheen)"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Block-print feather hatch lines */}
      <path d="M55 48l10-3M54 53l12-3M61 43l9-2" stroke="var(--surface)" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />

      {/* Tilting head group */}
      <g className="magpie-head">
        <circle cx="88" cy="29" r="14" fill="var(--ink)" stroke="var(--ink)" strokeWidth="2.2" />
        {/* Beak */}
        <path
          d="M100 25l17 3.5-16.5 6.5Z"
          fill="var(--gold)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Eye */}
        <circle cx="92" cy="27" r="3" fill="var(--surface)" />
        <circle cx="93" cy="27" r="1.4" fill="var(--ink)" />
        {/* Twine sprig held lightly or crest highlight */}
        <path d="M81 21c3-2.5 8-3 11-1.5" stroke="var(--sheen)" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  );
}
