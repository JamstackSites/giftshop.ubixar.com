import { parseOpeningHours, type DatedClosure } from '../lib/hours.ts';

export const headline: string = "Little treasures, beautifully wrapped.";
export const introduction: string = "Ceramics, candles, linens and small joys, most of them made within an hour of York. Pick something lovely and we'll wrap it at the counter — kraft and twine is always free.";
export const publicEmail = "hello@magpieandtwine.example";
export const publicPhone: string = "01632 960 418";
export const serviceArea: string = "UK";

// The address keeps one line per field: street, locality, region, postcode and country code.
const addressDetails: string = "Low Petergate\nYork\nNorth Yorkshire\nYO1\nGB";
const openingSchedule: string = "Mo-Sa 09:30–17:30; Su 11:00–16:00";

const [streetAddress = '', addressLocality = '', addressRegion = '', postalCode = '', addressCountry = ''] =
  addressDetails.split('\n');
const address = streetAddress ? { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } : null;

export const closures: readonly DatedClosure[] = [
  { month: 12, day: 25, label: 'Christmas Day' },
  { month: 12, day: 26, label: 'Boxing Day' },
  { month: 1, day: 1, label: "New Year's Day" },
];

// The illustrated maker map and distances are specific to the demo shop.
export const showMakerDistances: boolean = true;

const postingQuote = serviceArea ? `${serviceArea} posting quote` : 'posting quote';

export const business = {
  email: publicEmail,
  phone: publicPhone,
  address,
  location: [streetAddress, addressLocality, postalCode].filter(Boolean).join(', '),
  mapAddress: [streetAddress, addressLocality, addressRegion, postalCode, addressCountry].filter(Boolean).join(', '),
  hours: parseOpeningHours(openingSchedule),
  closures,
  postingQuote,
  enquiries: {
    title: 'Ask about a gift',
    introduction:
      `Send us a note about a present, ask whether something is on the shelves, or request a hamper or ${postingQuote}. We'll reply to confirm stock, price and collection time.`,
    usefulToInclude: [
      'Who the gift is for and your budget',
      'Any item names from the Collections page',
      'Wrapping paper, ribbon and what to write on the tag',
      `When you'd like to collect, or the destination for a ${postingQuote}`,
    ],
  },
};
