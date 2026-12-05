import type { CollectionMotifKey } from '../../content/collections';

/** Bespoke block-print compartment objects for each of the 6 collections. */
export function CollectionMotif({ motif, className = 'w-16 h-16' }: { motif: CollectionMotifKey; className?: string }) {
  switch (motif) {
    case 'candle':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path d="M40 10c5 8 5 14 0 19c-5-5-5-11 0-19Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="20" y="34" width="40" height="36" rx="4" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.4" />
          <rect x="27" y="44" width="26" height="16" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
          <path d="M32 52h16" stroke="var(--twine)" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 34h44" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'teapot':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path d="M20 44c-8-2-12-8-12-16 4 0 8 4 12 8" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M58 34c11 0 13 22 0 22" stroke="var(--ink)" strokeWidth="2.4" fill="none" />
          <path d="M22 34h36c3 12 2 28-6 34H28c-8-6-9-22-6-34Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M26 34c2-8 26-8 28 0" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <circle cx="40" cy="24" r="4" fill="var(--gold)" stroke="var(--ink)" strokeWidth="2" />
          <path d="M26 50c9 3 19 3 28 0" stroke="var(--surface)" strokeWidth="2" />
        </svg>
      );
    case 'knitted-hare':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <path d="M28 32c-4-16-2-24 4-24 5 0 6 12 4 24" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M44 32c3-16 7-23 12-21 4 2 0 13-4 21" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <circle cx="39" cy="40" r="13" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <circle cx="35" cy="39" r="1.8" fill="var(--ink)" />
          <circle cx="43" cy="39" r="1.8" fill="var(--ink)" />
          <path d="M28 52h22l5 20H23l5-20Z" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M26 60h26M25 66h28" stroke="var(--surface)" strokeWidth="1.8" strokeDasharray="3 3" />
        </svg>
      );
    case 'seed-tin':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <rect x="18" y="20" width="44" height="50" rx="4" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.4" />
          <rect x="15" y="16" width="50" height="8" rx="2" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="25" y="32" width="30" height="28" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
          <path d="M40 55V42" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="40" r="5" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M40 49c-4-1-6-3-7-6 4 0 6 2 7 6ZM40 51c4-1 6-3 7-6-4 0-6 2-7 6Z" fill="var(--primary)" />
        </svg>
      );
    case 'envelope':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <rect x="10" y="22" width="60" height="40" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.4" />
          <path d="M12 24l28 21 28-21" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="40" cy="44" r="7" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" />
          <path d="M37 44l2 2 4-4" stroke="var(--surface)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'brooch':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <ellipse cx="40" cy="40" rx="26" ry="20" fill="var(--sheen)" stroke="var(--ink)" strokeWidth="2.4" />
          <ellipse cx="40" cy="40" rx="20" ry="14" fill="var(--surface)" stroke="var(--gold)" strokeWidth="2" strokeDasharray="3 2.5" />
          {/* Tiny magpie silhouette inside brooch */}
          <path d="M28 45c3-7 8-11 15-10l6 2-6 3c-1 4-5 6-11 6l-6 4 2-5Z" fill="var(--ink)" />
          <circle cx="42" cy="37" r="1.4" fill="var(--surface)" />
        </svg>
      );
  }
}

/** Small printer's cabinet drawer icon for the /collections/ PageHead. */
export function CabinetDrawerArt({ className = 'w-24 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 88" fill="none" aria-hidden="true" className={className}>
      <rect x="8" y="10" width="104" height="68" rx="3" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="2.4" />
      <path d="M44 10V78M80 10V78M8 44H112" stroke="var(--ink)" strokeWidth="2" />
      {/* Mini objects in compartments */}
      <circle cx="26" cy="27" r="7" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.8" />
      <rect x="53" y="19" width="18" height="16" rx="2" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.8" />
      <path d="M90 34l6-16 6 16Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.8" />
      <rect x="17" y="54" width="18" height="14" fill="var(--sheen)" stroke="var(--ink)" strokeWidth="1.8" />
      <circle cx="62" cy="61" r="7" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.8" />
      <rect x="88" y="53" width="16" height="16" rx="2" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.8" />
    </svg>
  );
}
