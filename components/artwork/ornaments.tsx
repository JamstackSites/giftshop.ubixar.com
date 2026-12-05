import type { SVGProps } from 'react';

/** Dashed twine rule with a small bow knot — used as section divider. */
export function TwineDivider({ className = 'w-full h-7 my-2' }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 28" fill="none" aria-hidden="true" className={className} preserveAspectRatio="none">
      <path d="M4 14H368" stroke="var(--twine)" strokeWidth="2.2" strokeDasharray="8 6" strokeLinecap="round" />
      <path d="M432 14H796" stroke="var(--twine)" strokeWidth="2.2" strokeDasharray="8 6" strokeLinecap="round" />
      <g transform="translate(400 14)">
        <path d="M0 0C-10 -10 -24 -8 -22 1C-20 8 -8 6 0 1Z" fill="var(--surface-alt)" stroke="var(--twine)" strokeWidth="2" />
        <path d="M0 0C10 -10 24 -8 22 1C20 8 8 6 0 1Z" fill="var(--surface-alt)" stroke="var(--twine)" strokeWidth="2" />
        <path d="M-2 2L-12 11M2 2L12 11" stroke="var(--twine)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="0" cy="0" r="3.5" fill="var(--twine)" />
      </g>
    </svg>
  );
}

/** Fabric bunting strip used beneath the shop fascia header. */
export function BuntingStrip({ className = 'w-full h-6 block' }: { className?: string }) {
  const flags = [
    'var(--primary)',
    'var(--accent)',
    'var(--gold)',
    'var(--sheen)',
    'var(--surface-alt)',
    'var(--primary)',
    'var(--accent)',
    'var(--gold)',
    'var(--sheen)',
    'var(--surface-alt)',
    'var(--primary)',
    'var(--accent)',
    'var(--gold)',
    'var(--sheen)',
    'var(--surface-alt)',
    'var(--primary)',
  ];
  return (
    <svg viewBox="0 0 1280 28" fill="none" aria-hidden="true" className={className} preserveAspectRatio="none">
      <path d="M0 3Q320 9 640 3T1280 3" stroke="var(--twine)" strokeWidth="2" />
      {flags.map((fill, i) => {
        const x = i * 80 + 10;
        return (
          <path
            key={i}
            d={`M${x} 4L${x + 56} 4L${x + 28} 25Z`}
            fill={fill}
            stroke="var(--ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
}

/** Scalloped paper shelf-edge trim for PageHead banners and section transitions. */
export function ScallopedShelfEdge({
  className = 'w-full h-5 block',
  fill = 'var(--surface)',
  stroke = 'var(--twine)',
  flip = false,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1200 20"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
      style={flip ? { transform: 'scaleY(-1)' } : undefined}
    >
      <path
        d="M0 0H1200V6C1185 18 1155 18 1140 6C1125 18 1095 18 1080 6C1065 18 1035 18 1020 6C1005 18 975 18 960 6C945 18 915 18 900 6C885 18 855 18 840 6C825 18 795 18 780 6C765 18 735 18 720 6C705 18 675 18 660 6C645 18 615 18 600 6C585 18 555 18 540 6C525 18 495 18 480 6C465 18 435 18 420 6C405 18 375 18 360 6C345 18 315 18 300 6C285 18 255 18 240 6C225 18 195 18 180 6C165 18 135 18 120 6C105 18 75 18 60 6C45 18 15 18 0 6Z"
        fill={fill}
      />
      <path
        d="M0 6C15 18 45 18 60 6C75 18 105 18 120 6C135 18 165 18 180 6C195 18 225 18 240 6C255 18 285 18 300 6C315 18 345 18 360 6C375 18 405 18 420 6C435 18 465 18 480 6C495 18 525 18 540 6C555 18 585 18 600 6C615 18 645 18 660 6C675 18 705 18 720 6C735 18 765 18 780 6C795 18 825 18 840 6C855 18 885 18 900 6C915 18 945 18 960 6C975 18 1005 18 1020 6C1035 18 1065 18 1080 6C1095 18 1125 18 1140 6C1155 18 1185 18 1200 6"
        stroke={stroke}
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** Pinking-shears serrated kraft-paper border for wrapping & kraft bands. */
export function PinkingBorder({
  className = 'w-full h-3.5 block',
  fill = 'var(--surface-alt)',
  stroke = 'var(--ink)',
  flip = false,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  flip?: boolean;
}) {
  const teeth = 48;
  const step = 1200 / teeth;
  const points: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const x1 = i * step;
    const xm = x1 + step / 2;
    const x2 = x1 + step;
    points.push(`L${xm.toFixed(1)} 2 L${x2.toFixed(1)} 13`);
  }
  const strokePath = `M0 13 ${points.join(' ')}`;
  const fillPath = `${strokePath} L1200 16 L0 16 Z`;

  return (
    <svg
      viewBox="0 0 1200 16"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
      style={flip ? { transform: 'scaleY(-1)' } : undefined}
    >
      <path d={fillPath} fill={fill} />
      <path d={strokePath} stroke={stroke} strokeWidth="2" strokeLinejoin="miter" />
    </svg>
  );
}

/** Subtle botanical sprig & twine corner filigree watermark. */
export function BotanicalCorner({
  className = 'w-32 h-32',
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flipX || flipY ? { transform: `scale(${sx}, ${sy})` } : undefined}
    >
      {/* Delicate arched stem */}
      <path
        d="M12 128C18 82 48 40 124 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Leaves along stem */}
      <path
        d="M28 96C16 86 15 70 26 62C34 72 34 86 28 96Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M46 76C54 62 70 58 80 68C68 77 56 79 46 76Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M64 52C56 38 60 22 72 18C77 30 74 44 64 52Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M88 34C98 24 114 24 122 34C110 41 98 40 88 34Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.12"
      />
      {/* Small berries & corner frame rule */}
      <circle cx="42" cy="48" r="2.8" fill="currentColor" fillOpacity="0.35" />
      <circle cx="96" cy="54" r="2.2" fill="currentColor" fillOpacity="0.35" />
      <circle cx="24" cy="112" r="2.4" fill="currentColor" fillOpacity="0.35" />
      <path d="M8 8H42M8 8V42" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" />
    </svg>
  );
}

/** Faint vintage cancellation stamp watermark. */
export function PostmarkWatermark({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" aria-hidden="true" className={className}>
      <circle cx="90" cy="90" r="76" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="90" cy="90" r="56" stroke="currentColor" strokeWidth="1.4" />
      <path d="M36 90H144" stroke="currentColor" strokeWidth="1.2" />
      <path d="M46 76H134M46 104H134" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
      <text
        x="90"
        y="66"
        textAnchor="middle"
        fill="currentColor"
        fontSize="10"
        fontWeight="700"
        letterSpacing="3"
      >
        MAKER POST
      </text>
      <text
        x="90"
        y="94"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11"
        fontWeight="700"
        letterSpacing="2.4"
      >
        GIFT SHOP
      </text>
      <text
        x="90"
        y="122"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9"
        fontWeight="600"
        letterSpacing="2.5"
      >
        HAND-MADE LOCAL
      </text>
    </svg>
  );
}

/** Vintage cartographic compass-rose watermark for Visit / Map sections. */
export function CompassWatermark({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" aria-hidden="true" className={className}>
      <circle cx="90" cy="90" r="68" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 4" />
      <circle cx="90" cy="90" r="46" stroke="currentColor" strokeWidth="1" />
      {/* Cardinal star */}
      <path d="M90 14L101 79L166 90L101 101L90 166L79 101L14 90L79 79Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.08" />
      {/* Intercardinal needles */}
      <path d="M46 46L84 84M134 46L96 84M46 134L84 96M134 134L96 96" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="90" cy="90" r="6" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.4" />
      <text x="90" y="10" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700">N</text>
    </svg>
  );
}

/* ── Small block-print icons ─────────────────────────────────────────────── */
export function GiftTagIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M3 10.5L10.5 3H20V12.5L12.5 20L3 10.5Z" fill="var(--surface-alt)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="15.5" cy="8.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function ScissorsIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="6.5" cy="6.5" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="6.5" cy="17.5" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M9 8.5L20 17M9 15.5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" fill="var(--surface-alt)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function ClockIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="12" r="9" fill="var(--surface-alt)" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EnvelopeIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" fill="var(--surface-alt)" stroke="currentColor" strokeWidth="2" />
      <path d="M3.5 6l8.5 6.5L20.5 6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M5.5 4.5h3.5l1.5 4-2 1.8a11 11 0 0 0 5.2 5.2l1.8-2 4 1.5v3.5a2 2 0 0 1-2 2C10.5 20.5 3.5 13.5 3.5 6.5a2 2 0 0 1 2-2Z" fill="var(--surface-alt)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function RibbonSpoolIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="5" y="4" width="14" height="3" rx="1" fill="var(--surface-alt)" stroke="currentColor" strokeWidth="1.8" />
      <rect x="5" y="17" width="14" height="3" rx="1" fill="var(--surface-alt)" stroke="currentColor" strokeWidth="1.8" />
      <rect x="7.5" y="7" width="9" height="10" fill="var(--accent)" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16.5 13c2.5 0 4 1.5 4.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SealedParcelArt({ className = 'w-24 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 92" fill="none" aria-hidden="true" className={className}>
      {/* Envelope behind */}
      <rect x="10" y="14" width="66" height="46" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" transform="rotate(-5 43 37)" />
      <path d="M12 18l32 23 32-27" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="44" cy="39" r="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.8" />
      {/* Small sealed parcel in front */}
      <rect x="48" y="34" width="60" height="48" rx="2" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
      <path d="M48 58H108M78 34V82" stroke="var(--primary)" strokeWidth="6" />
      <path d="M48 58H108M78 34V82" stroke="var(--ink)" strokeWidth="1.8" />
      <circle cx="78" cy="34" r="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
