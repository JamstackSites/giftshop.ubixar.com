export type PaperPattern =
  | 'kraft'
  | 'magpie-sprig'
  | 'berry-gingham'
  | 'winter-stars'
  | 'meadow-print';

export type RibbonColour = 'twine' | 'accent' | 'primary' | 'gold';

export interface WrappingPaper {
  id: string;
  name: string;
  pattern: PaperPattern;
  /** GBP per gift (0 = free). */
  price: number;
  /** Toggle to mark seasonal sheets in or out of stock. */
  available: boolean;
  seasonal?: { from: number; to: number };
  note: string;
}

export interface WrappingRibbon {
  id: string;
  name: string;
  /** CSS token name: twine | accent | primary | gold. */
  colour: RibbonColour;
  /** GBP per gift (0 = free). */
  price: number;
}

export interface WrappingExtra {
  id: string;
  name: string;
  /** GBP per gift (0 = free). */
  price: number;
  /** When true, display "From £X". */
  fromPrice?: boolean;
  note: string;
}

export const wrappingPapers: readonly WrappingPaper[] = [
  {
    id: 'kraft',
    name: 'Plain kraft',
    pattern: 'kraft',
    price: 0,
    available: true,
    note: 'Our everyday wrap, tied with jute twine.',
  },
  {
    id: 'magpie-sprig',
    name: 'Magpie & Sprig',
    pattern: 'magpie-sprig',
    price: 2.5,
    available: true,
    note: 'Ink magpies and rosehip sprigs on cream.',
  },
  {
    id: 'berry-gingham',
    name: 'Berry Gingham',
    pattern: 'berry-gingham',
    price: 2.5,
    available: true,
    note: 'Cheerful red check, good for birthdays.',
  },
  {
    id: 'winter-stars',
    name: 'Winter Stars',
    pattern: 'winter-stars',
    price: 2.5,
    available: true,
    seasonal: { from: 11, to: 1 },
    note: 'Gold stars on midnight blue.',
  },
  {
    id: 'meadow-print',
    name: 'Meadow Print',
    pattern: 'meadow-print',
    price: 2.5,
    available: false,
    note: 'Back in spring',
  },
];

export const wrappingRibbons: readonly WrappingRibbon[] = [
  { id: 'jute-twine', name: 'Jute twine', colour: 'twine', price: 0 },
  { id: 'berry-velvet', name: 'Berry velvet', colour: 'accent', price: 1 },
  { id: 'teal-grosgrain', name: 'Teal grosgrain', colour: 'primary', price: 1 },
  { id: 'gold-cord', name: 'Gold cord', colour: 'gold', price: 1 },
];

export const wrappingExtras: readonly WrappingExtra[] = [
  { id: 'handwritten-tag', name: 'Handwritten gift tag', price: 0, note: 'Tell us what to write' },
  { id: 'gift-box', name: 'Rigid gift box', price: 4, note: 'Rigid kraft box with tissue' },
  { id: 'hamper', name: 'Bespoke wicker hamper', price: 35, fromPrice: true, note: 'Made up by enquiry; contents chosen with you' },
];

export function formatWrappingPrice(price: number, fromPrice = false): string {
  if (price === 0) return 'Free';
  const amount = Number.isInteger(price) ? `£${price}` : `£${price.toFixed(2)}`;
  return fromPrice ? `From ${amount}` : `${amount} per gift`;
}

/** Total price label for a paper + ribbon pair on the wrapping counter. */
export function wrappingTotalLabel(paper: WrappingPaper, ribbon: WrappingRibbon): string {
  const total = Math.round((paper.price + ribbon.price) * 100) / 100;
  if (total === 0) return 'Free';
  return `£${total.toFixed(2)} per gift`;
}
