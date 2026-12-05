export type CollectionMotifKey =
  | 'candle'
  | 'teapot'
  | 'knitted-hare'
  | 'seed-tin'
  | 'envelope'
  | 'brooch';

export interface Collection {
  /** URL-safe unique identifier; also used as the /collections/#<id> anchor. */
  id: string;
  /** Display name shown on the type-case cabinet and drawer brass label. */
  name: string;
  /** One-sentence description of the collection. */
  blurb: string;
  /** Bespoke block-print SVG motif key. */
  motif: CollectionMotifKey;
}

export const collections: readonly Collection[] = [
  {
    id: 'home-hearth',
    name: 'Home & Hearth',
    blurb: 'Candles, throws and stoneware for slow evenings.',
    motif: 'candle',
  },
  {
    id: 'kitchen-table',
    name: 'The Kitchen Table',
    blurb: 'Things that make a kitchen feel lived in.',
    motif: 'teapot',
  },
  {
    id: 'little-ones',
    name: 'Little Ones',
    blurb: 'Soft, safe and handmade for small hands.',
    motif: 'knitted-hare',
  },
  {
    id: 'garden-shed',
    name: 'Garden Shed',
    blurb: 'For people who are happiest with soil on their boots.',
    motif: 'seed-tin',
  },
  {
    id: 'paper-post',
    name: 'Paper & Post',
    blurb: 'Letterpress cards, notebooks and things to write with.',
    motif: 'envelope',
  },
  {
    id: 'treats-trinkets',
    name: 'Treats & Trinkets',
    blurb: 'Small, shiny and hard to resist.',
    motif: 'brooch',
  },
];
