export type ProductStatus = 'in-stock' | 'few-left' | 'sold-out' | 'made-to-order';

export const GIFT_FOR_OPTIONS = [
  { id: 'home-lovers', label: 'Home lovers' },
  { id: 'cooks', label: 'Cooks' },
  { id: 'little-ones', label: 'Little ones' },
  { id: 'gardeners', label: 'Gardeners' },
  { id: 'writers', label: 'Writers' },
  { id: 'treat-yourself', label: 'Treat yourself' },
] as const;

export type GiftForTag = (typeof GIFT_FOR_OPTIONS)[number]['id'];

export const PRICE_BANDS = [
  { id: 'under-15', label: 'Under £15' },
  { id: '15-to-40', label: '£15–£40' },
  { id: '40-and-over', label: '£40 and over' },
] as const;

export type PriceBandId = (typeof PRICE_BANDS)[number]['id'];

/** Allergen statement shown exclusively on products with containsFood: true. */
export const ALLERGEN_NOTE =
  'Made in a kitchen that handles nuts, milk and gluten. Ask us for full ingredients.';

export interface Product {
  /** URL-safe unique identifier. */
  id: string;
  /** Product title on shelf and pegboard tickets. */
  name: string;
  /** Reference to a collection ID in content/collections.ts. */
  collectionId: string;
  /** Optional reference to a maker ID in content/makers.ts; absent shows "Chosen by us". */
  makerId?: string;
  /** Price in GBP (1 to 500, up to two decimals). */
  price: number;
  /** Current shelf availability. */
  status: ProductStatus;
  /** One or more recipient tags for the Collections filter. */
  giftFor: readonly GiftForTag[];
  /** One-sentence description. */
  description: string;
  /** When true, displayed on Home in "New on the shelves". */
  isNew: boolean;
  /** When true, displays ALLERGEN_NOTE on the product ticket. */
  containsFood?: boolean;
}

/** Derive price band dynamically from price (never stored). */
export function priceBandFor(price: number): PriceBandId {
  if (price < 15) return 'under-15';
  if (price <= 40) return '15-to-40';
  return '40-and-over';
}

export function formatGbp(price: number): string {
  return Number.isInteger(price) ? `£${price}` : `£${price.toFixed(2)}`;
}

export function statusLabel(status: ProductStatus): string | null {
  switch (status) {
    case 'in-stock':
      return null;
    case 'few-left':
      return 'Few left';
    case 'sold-out':
      return 'Back soon';
    case 'made-to-order':
      return 'Made to order — ask for timing';
  }
}

export const products: readonly Product[] = [
  {
    id: 'sea-fret-mug',
    name: 'Sea Fret Mug',
    collectionId: 'kitchen-table',
    makerId: 'hob-and-kiln',
    price: 24.0,
    status: 'in-stock',
    giftFor: ['cooks', 'home-lovers'],
    description: 'Generous wheel-thrown mug dipped in misty coastal blue glaze with a comfortable thumb rest.',
    isNew: true,
  },
  {
    id: 'stoneware-bud-vase',
    name: 'Stoneware Bud Vase',
    collectionId: 'home-hearth',
    makerId: 'hob-and-kiln',
    price: 18.0,
    status: 'few-left',
    giftFor: ['home-lovers'],
    description: 'Speckled clay bud vase shaped for a single garden stem or a sprig of dried honesty.',
    isNew: false,
  },
  {
    id: 'fireside-candle',
    name: 'Fireside Soy Candle',
    collectionId: 'home-hearth',
    makerId: 'ouse-valley-candles',
    price: 22.0,
    status: 'in-stock',
    giftFor: ['home-lovers', 'treat-yourself'],
    description: 'Hand-poured soy wax scented with cedarwood, clove and birch smoke in an amber apothecary jar.',
    isNew: true,
  },
  {
    id: 'rhubarb-custard-candle',
    name: 'Rhubarb & Custard Tin Candle',
    collectionId: 'home-hearth',
    makerId: 'ouse-valley-candles',
    price: 12.5,
    status: 'in-stock',
    giftFor: ['treat-yourself'],
    description: 'Bright Yorkshire rhubarb and warm vanilla poured into a pocketable brass-lidded tin.',
    isNew: false,
  },
  {
    id: 'herringbone-throw',
    name: 'Herringbone Wool Throw',
    collectionId: 'home-hearth',
    price: 68.0,
    status: 'in-stock',
    giftFor: ['home-lovers'],
    description: 'Soft pure wool blanket woven in oatmeal and teal herringbone with rolled fringe ends.',
    isNew: false,
  },
  {
    id: 'linen-tea-towel',
    name: 'Minster Linen Tea Towel',
    collectionId: 'kitchen-table',
    makerId: 'shepherds-press',
    price: 14.0,
    status: 'in-stock',
    giftFor: ['cooks'],
    description: 'Heavy unbleached Irish linen screen-printed in Helmsley with a block-cut drawing of York Minster.',
    isNew: false,
  },
  {
    id: 'cherry-spoon-set',
    name: 'Cherrywood Spoon Set',
    collectionId: 'kitchen-table',
    makerId: 'beck-and-board',
    price: 32.0,
    status: 'made-to-order',
    giftFor: ['cooks'],
    description: 'Pair of hand-carved cooking and tasting spoons finished in food-safe linseed oil.',
    isNew: false,
  },
  {
    id: 'ash-serving-board',
    name: 'Ash Serving Board',
    collectionId: 'kitchen-table',
    makerId: 'beck-and-board',
    price: 45.0,
    status: 'in-stock',
    giftFor: ['cooks', 'home-lovers'],
    description: 'Thick waney-edged Yorkshire ash board with a carved leather-loop handle for bread or cheese.',
    isNew: true,
  },
  {
    id: 'knitted-hare',
    name: 'Hazel the Knitted Hare',
    collectionId: 'little-ones',
    makerId: 'wren-and-wool',
    price: 28.0,
    status: 'few-left',
    giftFor: ['little-ones'],
    description: 'Long-eared British wool hare wearing a berry-red striped jumper, stitched safely for small hands.',
    isNew: true,
  },
  {
    id: 'fox-finger-puppets',
    name: 'Fox Family Finger Puppets',
    collectionId: 'little-ones',
    makerId: 'wren-and-wool',
    price: 16.0,
    status: 'in-stock',
    giftFor: ['little-ones'],
    description: 'Three tiny hand-knitted woodland foxes tucked inside a drawstring calico pouch.',
    isNew: false,
  },
  {
    id: 'seed-tin-trio',
    name: 'Cottage Garden Seed Tin Trio',
    collectionId: 'garden-shed',
    price: 15.0,
    status: 'in-stock',
    giftFor: ['gardeners'],
    description: 'Three lidded enamel tins holding sweet pea, cosmos and pot marigold seeds for sunny borders.',
    isNew: false,
  },
  {
    id: 'copper-trowel',
    name: 'Copper Hand Trowel',
    collectionId: 'garden-shed',
    price: 34.0,
    status: 'sold-out',
    giftFor: ['gardeners'],
    description: 'Solid copper blade on a turned beechwood handle that glides through damp clay soil without rusting.',
    isNew: false,
  },
  {
    id: 'letterpress-card-set',
    name: 'York Rooftops Card Set (6)',
    collectionId: 'paper-post',
    makerId: 'shepherds-press',
    price: 13.5,
    status: 'in-stock',
    giftFor: ['writers'],
    description: 'Six blank cotton cards impressed with chimney pots and swifts, paired with kraft envelopes.',
    isNew: false,
  },
  {
    id: 'cloth-notebook',
    name: 'Cloth-bound Notebook',
    collectionId: 'paper-post',
    makerId: 'shepherds-press',
    price: 19.0,
    status: 'in-stock',
    giftFor: ['writers', 'treat-yourself'],
    description: 'Lay-flat A5 sketchbook bound in teal bookcloth with 160 cream fountain-pen-friendly pages.',
    isNew: true,
  },
  {
    id: 'magpie-brooch',
    name: 'Silver Magpie Brooch',
    collectionId: 'treats-trinkets',
    makerId: 'silver-thread',
    price: 58.0,
    status: 'made-to-order',
    giftFor: ['treat-yourself'],
    description: 'Hand-pierced recycled sterling silver magpie pin with a brushed satin wing and safety catch.',
    isNew: false,
  },
  {
    id: 'stacking-rings',
    name: 'Hammered Stacking Rings (3)',
    collectionId: 'treats-trinkets',
    makerId: 'silver-thread',
    price: 42.0,
    status: 'in-stock',
    giftFor: ['treat-yourself'],
    description: 'Trio of fine hand-forged sterling silver bands that catch the light on their own or worn together.',
    isNew: false,
  },
  {
    id: 'sea-salt-fudge',
    name: 'Whitby Sea Salt Fudge',
    collectionId: 'treats-trinkets',
    makerId: 'moorland-larder',
    price: 6.5,
    status: 'in-stock',
    giftFor: ['treat-yourself', 'cooks'],
    description: 'Buttery, melt-in-the-mouth fudge finished with flakes of Yorkshire coast sea salt in a twine-tied bag.',
    isNew: false,
    containsFood: true,
  },
  {
    id: 'hedgerow-jam',
    name: 'Hedgerow Jam',
    collectionId: 'kitchen-table',
    makerId: 'moorland-larder',
    price: 5.75,
    status: 'few-left',
    giftFor: ['cooks'],
    description: 'Bramble, elderberry and crab apple jam simmered in small batches for warm scones and toast.',
    isNew: false,
    containsFood: true,
  },
];
