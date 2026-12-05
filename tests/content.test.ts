import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business, headline, introduction } from '../content/business.ts';
import { collections } from '../content/collections.ts';
import { makers } from '../content/makers.ts';
import { ALLERGEN_NOTE, products } from '../content/products.ts';
import { validateCatalog } from '../content/validate.ts';
import { wrappingExtras, wrappingPapers, wrappingRibbons, wrappingTotalLabel } from '../content/wrapping.ts';
import { site } from '../lib/site.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const baseCatalog = () => ({
  collections,
  makers,
  products,
  papers: wrappingPapers,
  ribbons: wrappingRibbons,
  extras: wrappingExtras,
});

test('business content has actionable required fields', () => {
  assert.ok(headline.trim(), 'Homepage headline is required');
  assert.ok(introduction.trim(), 'Homepage introduction is required');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length >= 4, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
});

test('live shop catalog passes all content validation rules', () => {
  assert.doesNotThrow(() => validateCatalog(baseCatalog()));
  assert.equal(collections.length, 6);
  assert.equal(makers.length, 7);
  assert.equal(products.length, 18);
  assert.equal(wrappingPapers.length, 5);
  assert.equal(wrappingRibbons.length, 4);
  assert.equal(wrappingExtras.length, 3);
});

test('catalog validation fails with the offending item ID on duplicate IDs', () => {
  assert.throws(
    () => validateCatalog({ ...baseCatalog(), products: [...products, products[0]] }),
    new RegExp(products[0].id),
  );
  assert.throws(
    () => validateCatalog({ ...baseCatalog(), makers: [...makers, makers[0]] }),
    new RegExp(makers[0].id),
  );
  assert.throws(
    () => validateCatalog({ ...baseCatalog(), collections: [...collections, collections[0]] }),
    new RegExp(collections[0].id),
  );
  assert.throws(
    () => validateCatalog({ ...baseCatalog(), papers: [...wrappingPapers, wrappingPapers[0]] }),
    new RegExp(wrappingPapers[0].id),
  );
  assert.throws(
    () => validateCatalog({ ...baseCatalog(), ribbons: [...wrappingRibbons, wrappingRibbons[0]] }),
    new RegExp(wrappingRibbons[0].id),
  );
  assert.throws(
    () => validateCatalog({ ...baseCatalog(), extras: [...wrappingExtras, wrappingExtras[0]] }),
    new RegExp(wrappingExtras[0].id),
  );
});

test('catalog validation fails with item ID on bad references, prices, status and empty collections', () => {
  assert.throws(
    () =>
      validateCatalog({
        ...baseCatalog(),
        products: products.map(p => (p.id === 'sea-fret-mug' ? { ...p, collectionId: 'missing-drawer' } : p)),
      }),
    /sea-fret-mug/,
  );

  assert.throws(
    () =>
      validateCatalog({
        ...baseCatalog(),
        products: products.map(p => (p.id === 'sea-fret-mug' ? { ...p, makerId: 'unknown-maker' } : p)),
      }),
    /sea-fret-mug/,
  );

  assert.throws(
    () =>
      validateCatalog({
        ...baseCatalog(),
        products: products.map(p =>
          p.id === 'sea-fret-mug' ? { ...p, giftFor: ['cooks', 'aliens' as never] } : p,
        ),
      }),
    /sea-fret-mug/,
  );

  for (const badPrice of [0, 0.99, 500.01, 12.345]) {
    assert.throws(
      () =>
        validateCatalog({
          ...baseCatalog(),
          products: products.map(p => (p.id === 'fireside-candle' ? { ...p, price: badPrice } : p)),
        }),
      /fireside-candle/,
    );
  }

  assert.throws(
    () =>
      validateCatalog({
        ...baseCatalog(),
        products: products.map(p => (p.id === 'copper-trowel' ? { ...p, status: 'discontinued' as never } : p)),
      }),
    /copper-trowel/,
  );

  assert.throws(
    () =>
      validateCatalog({
        ...baseCatalog(),
        collections: [...collections, { id: 'empty-drawer', name: 'Empty', blurb: 'Nothing here.', motif: 'candle' }],
      }),
    /empty-drawer/,
  );

  // Wrapping prices may be 0 but not negative or > 2 decimals
  assert.throws(
    () =>
      validateCatalog({
        ...baseCatalog(),
        papers: wrappingPapers.map(p => (p.id === 'kraft' ? { ...p, price: -1 } : p)),
      }),
    /kraft/,
  );
  assert.throws(
    () =>
      validateCatalog({
        ...baseCatalog(),
        ribbons: wrappingRibbons.map(r => (r.id === 'berry-velvet' ? { ...r, price: 1.255 } : r)),
      }),
    /berry-velvet/,
  );
});

test('food items carry containsFood and allergen copy matches specification', () => {
  const foodIds = products.filter(p => p.containsFood).map(p => p.id).sort();
  assert.deepEqual(foodIds, ['hedgerow-jam', 'sea-salt-fudge']);
  assert.equal(
    ALLERGEN_NOTE,
    'Made in a kitchen that handles nuts, milk and gluten. Ask us for full ingredients.',
  );
});

test('wrapping counter totals calculate paper plus ribbon per gift with kraft + twine free', () => {
  const kraft = wrappingPapers.find(p => p.id === 'kraft')!;
  const magpie = wrappingPapers.find(p => p.id === 'magpie-sprig')!;
  const twine = wrappingRibbons.find(r => r.id === 'jute-twine')!;
  const berry = wrappingRibbons.find(r => r.id === 'berry-velvet')!;

  assert.equal(wrappingTotalLabel(kraft, twine), 'Free');
  assert.equal(wrappingTotalLabel(kraft, berry), '£1.00 per gift');
  assert.equal(wrappingTotalLabel(magpie, twine), '£2.50 per gift');
  assert.equal(wrappingTotalLabel(magpie, berry), '£3.50 per gift');
});

test('GiftShop structured data derives from business content and escapes JSON-LD', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'GiftShop');
  assert.equal(schema.name, site.name);
  assert.equal(schema.description, site.description);
  assert.equal(schema.email, business.email);
  assert.equal(schema.telephone, business.phone || undefined);
  if (business.address) {
    const { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } = business.address;
    assert.deepEqual(schema.address, {
      '@type': 'PostalAddress',
      streetAddress,
      addressLocality,
      ...(addressRegion ? { addressRegion } : {}),
      ...(postalCode ? { postalCode } : {}),
      addressCountry,
    });
  } else {
    assert.equal(schema.address, undefined);
  }
  const openDays = business.hours.filter(({ opens }) => opens);
  assert.deepEqual(schema.openingHoursSpecification?.map(entry => entry.dayOfWeek),
    openDays.length ? openDays.map(entry => `https://schema.org/${entry.day}`) : undefined);

  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
