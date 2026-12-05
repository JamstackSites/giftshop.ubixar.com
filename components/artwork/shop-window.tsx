import { site } from '../../lib/site';
import { MagpiePerching } from './magpie';
import { WrappingParcel } from './parcel';

/**
 * Hero centrepiece: a bay shop window with small-pane glazing, painted shop fascia,
 * three shelves of drawn treasures, fabric bunting, the kraft-and-twine parcel at centre front
 * and the magpie perched on top. Warm lamplight glows behind the panes in dark mode.
 */
export function ShopWindowHero({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <div className="relative select-none">
      <svg
        viewBox="0 0 680 540"
        fill="none"
        role="img"
        aria-label="An illustrated shop window filled with stoneware, candles, knitted toys, seed tins, notebooks, a kraft-and-twine wrapped parcel and a perching magpie"
        className={className}
      >
        <defs>
          <radialGradient id="shop-lamplight" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#F5C96B" stopOpacity="0.48" />
            <stop offset="65%" stopColor="#E2A44B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#16191F" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer painted wooden shopfront frame */}
        <path
          d="M24 20H656V522H24Z"
          fill="var(--window-frame)"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Decorative cornice mouldings */}
        <path d="M16 18H664V34H16Z" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M24 94H656" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M36 90H644" stroke="var(--gold)" strokeWidth="1.8" strokeDasharray="6 5" />

        {/* Painted fascia board */}
        <rect x="44" y="42" width="592" height="44" rx="3" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.2" />
        <text
          x="340"
          y="72"
          textAnchor="middle"
          fill="#FFFBF4"
          style={{ fontFamily: 'var(--font-display)', fontSize: '26px', letterSpacing: '0.03em' }}
        >
          {site.name}
        </text>
        {/* Corner rosette dots on fascia */}
        <circle cx="64" cy="64" r="4" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="616" cy="64" r="4" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.5" />

        {/* Shop interior background */}
        <rect x="44" y="108" width="592" height="392" fill="var(--window-glow)" stroke="var(--ink)" strokeWidth="2.5" />

        {/* Warm lamplight glow (visible in dark mode) */}
        <rect x="44" y="108" width="592" height="392" fill="url(#shop-lamplight)" className="window-lamplight" />

        {/* Hanging pendant lamp inside window */}
        <path d="M340 108V134" stroke="var(--ink)" strokeWidth="2" />
        <path d="M316 146C318 134 362 134 364 146Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="2" />
        <ellipse cx="340" cy="147" rx="14" ry="4" fill="#FFF7D6" className="window-lamplight" />

        {/* Fabric bunting across top of window */}
        <path d="M46 122Q195 148 340 124T634 122" stroke="var(--twine)" strokeWidth="2" />
        {[
          { x: 64, y: 126, c: 'var(--accent)' },
          { x: 118, y: 133, c: 'var(--primary)' },
          { x: 172, y: 136, c: 'var(--gold)' },
          { x: 226, y: 134, c: 'var(--sheen)' },
          { x: 280, y: 129, c: 'var(--surface-alt)' },
          { x: 374, y: 129, c: 'var(--accent)' },
          { x: 428, y: 134, c: 'var(--gold)' },
          { x: 482, y: 136, c: 'var(--primary)' },
          { x: 536, y: 133, c: 'var(--sheen)' },
          { x: 588, y: 126, c: 'var(--surface-alt)' },
        ].map((flag, i) => (
          <path
            key={i}
            d={`M${flag.x} ${flag.y}l34 1l-17 24Z`}
            fill={flag.c}
            stroke="var(--ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        ))}

        {/* ── Shelf 1 (Top): Stoneware mug, Bud vase with sprig, Candle tin, Stacked notebooks ── */}
        <rect x="44" y="236" width="592" height="12" fill="var(--shelf-plank)" stroke="var(--ink)" strokeWidth="2" />
        {/* Stoneware mug */}
        <g transform="translate(80 176)">
          <path d="M12 14h38v42c0 5-4 8-10 8H22c-6 0-10-3-10-8V14Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M50 22c12 0 14 24 0 24" stroke="var(--ink)" strokeWidth="2.5" fill="none" />
          <path d="M13 24c12 3 24 3 36 0" stroke="var(--surface)" strokeWidth="2" />
          <path d="M22 6c-3-4 2-8 0-12M34 4c-3-4 2-8 0-12" stroke="var(--twine)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        {/* Bud vase with botanical sprig */}
        <g transform="translate(178 156)">
          <path d="M26 42c-2-14-7-24-12-30M26 42c4-14 10-22 15-26" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="13" cy="12" r="4" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="41" cy="16" r="3.5" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M18 42h16l-2 12c6 6 9 14 7 24H13c-2-10 1-18 7-24l-2-12Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M15 66h22" stroke="var(--sheen)" strokeWidth="2" />
        </g>
        {/* Candle tin */}
        <g transform="translate(432 178)">
          <path d="M26 6c3 6 3 10 0 14c-3-4-3-8 0-14Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="8" y="24" width="36" height="34" rx="3" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="14" y="34" width="24" height="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
        </g>
        {/* Stacked cloth notebooks */}
        <g transform="translate(506 184)">
          <rect x="8" y="34" width="84" height="18" rx="2" fill="var(--sheen)" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="14" y="18" width="76" height="16" rx="2" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="20" y="4" width="68" height="14" rx="2" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M28 11h34M22 26h42" stroke="var(--surface)" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* ── Shelf 2 (Middle): Knitted hare on left, Seed tins on right ── */}
        <rect x="44" y="366" width="592" height="12" fill="var(--shelf-plank)" stroke="var(--ink)" strokeWidth="2" />
        {/* Knitted hare */}
        <g transform="translate(76 276)">
          <path d="M22 36C18 14 20 2 28 2C34 2 34 18 32 36" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M40 36C44 14 48 4 54 6C58 8 52 22 48 36" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <circle cx="36" cy="46" r="16" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <circle cx="31" cy="44" r="2" fill="var(--ink)" />
          <circle cx="41" cy="44" r="2" fill="var(--ink)" />
          <path d="M24 60h24l5 30H19l5-30Z" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M23 70h26M21 78h30" stroke="var(--surface)" strokeWidth="1.8" strokeDasharray="4 3" />
        </g>
        {/* Seed tins */}
        <g transform="translate(508 292)">
          <rect x="4" y="24" width="44" height="50" rx="3" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="10" y="36" width="32" height="24" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="26" cy="48" r="5" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="54" y="32" width="40" height="42" rx="3" fill="var(--gold)" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="60" y="42" width="28" height="20" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
        </g>

        {/* ── Small-pane glazing mullions (behind parcel foreground) ── */}
        <g opacity="0.65">
          <path d="M236 108V500M444 108V500" stroke="var(--window-frame)" strokeWidth="7" />
          <path d="M236 108V500M444 108V500" stroke="var(--ink)" strokeWidth="1.8" />
        </g>
        {/* Subtle glass glare diagonal streaks */}
        <path d="M72 132L138 198M88 126L146 184M522 146L596 220" stroke="var(--glass-glare)" strokeWidth="8" strokeLinecap="round" />

        {/* Lower window sill / counter display */}
        <rect x="44" y="476" width="592" height="24" fill="var(--shelf-plank)" stroke="var(--ink)" strokeWidth="2.5" />

        {/* Centre front: Signature kraft-and-twine parcel & perching magpie */}
        <WrappingParcel paper="kraft" ribbon="twine" tagText="Free wrap" x={210} y={292} width={260} height={224} />
        <MagpiePerching x={270} y={240} width={144} height={116} className="" />
      </svg>
    </div>
  );
}
