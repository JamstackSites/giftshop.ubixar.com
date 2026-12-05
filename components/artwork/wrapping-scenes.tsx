/** Drawn wicker hamper overflowing with gifts for /wrapping/. */
export function WickerHamperArt({ className = 'w-full max-w-[300px] h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 220"
      fill="none"
      role="img"
      aria-label="A woven wicker hamper overflowing with a stoneware mug, candle, jam jar, notebook and ribbon"
      className={className}
    >
      {/* Gifts peeking out of hamper */}
      {/* Notebook */}
      <rect x="64" y="34" width="54" height="72" rx="3" transform="rotate(-12 91 70)" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.3" />
      <path d="M74 52l30-6M77 64l24-5" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      {/* Jam jar */}
      <rect x="116" y="42" width="44" height="58" rx="6" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.3" />
      <path d="M112 44c4-12 48-12 52 0l-4 5h-44l-4-5Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
      <rect x="124" y="58" width="28" height="18" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
      {/* Stoneware mug */}
      <path d="M168 48h44v46h-44V48Z" fill="var(--sheen)" stroke="var(--ink)" strokeWidth="2.3" />
      <path d="M212 58c12 0 12 22 0 22" stroke="var(--ink)" strokeWidth="2.4" fill="none" />
      {/* Sprig & candle */}
      <path d="M222 86c4-18 12-30 22-38" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="242" cy="48" r="5" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.8" />
      <circle cx="232" cy="60" r="4" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.6" />

      {/* Shredded kraft nest */}
      <path d="M44 96c14-10 28 8 44-4s28 10 46-4 32 8 50-4 34 8 56 2" stroke="var(--twine)" strokeWidth="2.4" strokeLinecap="round" />

      {/* Woven wicker basket body */}
      <path d="M34 94H266L248 196H52L34 94Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Basket weave lines */}
      <path d="M40 118H260M44 142H256M48 166H252" stroke="var(--twine)" strokeWidth="2.2" />
      <path d="M84 94L92 196M132 94L136 196M180 94L176 196M224 94L216 196" stroke="var(--twine)" strokeWidth="2" strokeDasharray="8 6" />
      {/* Basket rim */}
      <rect x="28" y="88" width="244" height="14" rx="4" fill="var(--twine)" stroke="var(--ink)" strokeWidth="2.4" />
      {/* Leather clasp straps */}
      <rect x="92" y="88" width="16" height="44" rx="2" fill="var(--ink)" />
      <rect x="192" y="88" width="16" height="44" rx="2" fill="var(--ink)" />
      <circle cx="100" cy="118" r="3" fill="var(--gold)" />
      <circle cx="200" cy="118" r="3" fill="var(--gold)" />
    </svg>
  );
}

/** Opened, empty gift box with loose untied twine and the magpie peering over the edge (for 404). */
export function EmptyBox404Art({ className = 'w-full max-w-[340px] h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 240"
      fill="none"
      role="img"
      aria-label="An opened empty gift box with loose untied twine and a curious magpie peering inside"
      className={className}
    >
      {/* Ground shadow */}
      <ellipse cx="170" cy="216" rx="126" ry="12" fill="var(--ink)" opacity="0.14" />

      {/* Open lid leaning behind */}
      <path d="M58 106L90 42L248 56L218 118Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M138 48L114 108" stroke="var(--accent)" strokeWidth="10" />
      <path d="M138 48L114 108" stroke="var(--ink)" strokeWidth="2" />

      {/* Empty box interior */}
      <path d="M68 108H264L246 138H86Z" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Peering magpie on right edge */}
      <g transform="translate(194 40)">
        {/* Tail */}
        <path d="M58 58L118 28L122 36L64 68Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="2" />
        {/* Body */}
        <path d="M22 64c4-16 18-24 34-20 12 3 18 14 14 26-6 12-26 14-42 6Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M36 52c8-6 20-6 28 0-6 8-16 12-26 10Z" fill="var(--sheen)" stroke="var(--ink)" strokeWidth="1.8" />
        {/* Head peering down into box */}
        <circle cx="24" cy="54" r="13" fill="var(--ink)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M12 58L-2 72L18 65Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="20" cy="53" r="2.8" fill="var(--surface)" />
        <circle cx="19.5" cy="53.5" r="1.3" fill="var(--ink)" />
      </g>

      {/* Box front wall */}
      <path d="M68 108H264L260 206H72Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Tissue paper crumpled corners */}
      <path d="M74 108l24-18 16 18M236 108l14-14 12 14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />

      {/* Loose untied twine trailing across the table */}
      <path
        d="M70 156C38 158 24 188 46 204C64 218 98 202 122 212C154 224 198 204 234 214C268 224 304 212 316 196"
        stroke="var(--twine)"
        strokeWidth="3"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />
      <path d="M166 108V206" stroke="var(--twine)" strokeWidth="4" strokeDasharray="6 4" />
    </svg>
  );
}
