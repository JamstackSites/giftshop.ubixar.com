export interface Maker {
  /** URL-safe unique identifier referenced by products.makerId. */
  id: string;
  /** Workshop or maker name. */
  name: string;
  /** Craft discipline shown on the postage stamp. */
  craft: string;
  /** Town or city in Yorkshire. */
  town: string;
  /** Whole miles from Low Petergate, York. */
  milesFromShop: number;
  /** Year the workshop started. */
  since: number;
  /** One-sentence workshop story. */
  story: string;
  /** Featured on the Home page album. */
  featured: boolean;
}

export const makers: readonly Maker[] = [
  {
    id: 'hob-and-kiln',
    name: 'Hob & Kiln Pottery',
    craft: 'Wheel-thrown stoneware',
    town: 'Malton',
    milesFromShop: 18,
    since: 2014,
    story: 'Mugs and bowls glazed in sea-fret blues, fired in a kiln behind the bakery on Wheelgate.',
    featured: true,
  },
  {
    id: 'ouse-valley-candles',
    name: 'Ouse Valley Candle Co.',
    craft: 'Hand-poured soy candles',
    town: 'Selby',
    milesFromShop: 14,
    since: 2019,
    story: 'Small-batch soy wax blended with cedarwood, rhubarb and heather in reusable amber jars and tins.',
    featured: true,
  },
  {
    id: 'wren-and-wool',
    name: 'Wren & Wool',
    craft: 'Hand-knitted toys',
    town: 'Pickering',
    milesFromShop: 26,
    since: 2016,
    story: 'Heirloom hares and finger puppets knitted in British wool and stuffed firmly for years of cuddles.',
    featured: true,
  },
  {
    id: 'shepherds-press',
    name: "Shepherd's Press",
    craft: 'Letterpress cards and prints',
    town: 'Helmsley',
    milesFromShop: 24,
    since: 2011,
    story: 'Cotton cards, linen tea towels and cloth-bound notebooks printed on a 1954 Heidelberg platen.',
    featured: true,
  },
  {
    id: 'beck-and-board',
    name: 'Beck & Board',
    craft: 'Turned and carved wood',
    town: 'Thirsk',
    milesFromShop: 23,
    since: 2018,
    story: 'Spoons and serving boards shaped from wind-felled Yorkshire ash and cherry, finished with raw linseed oil.',
    featured: false,
  },
  {
    id: 'moorland-larder',
    name: 'Moorland Larder',
    craft: 'Preserves and fudge',
    town: 'Whitby',
    milesFromShop: 47,
    since: 2009,
    story: 'Open-pan hedgerow jams and crumbly sea-salt fudge cooked in copper kettles a street back from the harbour.',
    featured: false,
  },
  {
    id: 'silver-thread',
    name: 'Silver Thread Studio',
    craft: 'Silver jewellery',
    town: 'York',
    milesFromShop: 1,
    since: 2020,
    story: 'Recycled sterling silver brooches and hammered rings forged in a sunny attic studio inside the city walls.',
    featured: false,
  },
];

export const makerById = new Map(makers.map(maker => [maker.id, maker]));
