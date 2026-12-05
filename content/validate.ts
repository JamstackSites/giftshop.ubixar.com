import type { Collection } from './collections.ts';
import type { Maker } from './makers.ts';
import { GIFT_FOR_OPTIONS, type GiftForTag, type Product, type ProductStatus } from './products.ts';
import type { WrappingExtra, WrappingPaper, WrappingRibbon } from './wrapping.ts';

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VALID_STATUSES = new Set<ProductStatus>(['in-stock', 'few-left', 'sold-out', 'made-to-order']);
const VALID_GIFT_FOR = new Set<GiftForTag>(GIFT_FOR_OPTIONS.map(option => option.id));

function hasAtMostTwoDecimals(value: number): boolean {
  return Number.isFinite(value) && Math.abs(Math.round(value * 100) - value * 100) < 1e-9;
}

function assertUniqueIds(items: readonly { id: string }[], kind: string): Set<string> {
  const seen = new Set<string>();
  for (const item of items) {
    if (!item.id || !URL_SAFE_ID.test(item.id)) {
      throw new Error(`${kind} "${item.id || '(blank)'}": id must be URL-safe lowercase kebab-case`);
    }
    if (seen.has(item.id)) {
      throw new Error(`${kind} "${item.id}": duplicate id`);
    }
    seen.add(item.id);
  }
  return seen;
}

export function validateCatalog(data: {
  collections: readonly Collection[];
  makers: readonly Maker[];
  products: readonly Product[];
  papers: readonly WrappingPaper[];
  ribbons: readonly WrappingRibbon[];
  extras: readonly WrappingExtra[];
}): void {
  const collectionIds = assertUniqueIds(data.collections, 'collection');
  const makerIds = assertUniqueIds(data.makers, 'maker');
  assertUniqueIds(data.products, 'product');
  assertUniqueIds(data.papers, 'paper');
  assertUniqueIds(data.ribbons, 'ribbon');
  assertUniqueIds(data.extras, 'extra');

  for (const collection of data.collections) {
    if (!collection.name.trim() || !collection.blurb.trim()) {
      throw new Error(`collection "${collection.id}": name and blurb are required`);
    }
  }

  for (const maker of data.makers) {
    if (!maker.name.trim() || !maker.craft.trim() || !maker.town.trim() || !maker.story.trim()) {
      throw new Error(`maker "${maker.id}": name, craft, town and story are required`);
    }
    if (!Number.isInteger(maker.milesFromShop) || maker.milesFromShop < 0) {
      throw new Error(`maker "${maker.id}": milesFromShop must be a non-negative integer`);
    }
    if (!Number.isInteger(maker.since) || maker.since < 1800 || maker.since > 2100) {
      throw new Error(`maker "${maker.id}": since must be a valid year`);
    }
  }

  const productCountByCollection = new Map<string, number>();
  for (const id of collectionIds) productCountByCollection.set(id, 0);

  for (const product of data.products) {
    if (!product.name.trim() || !product.description.trim()) {
      throw new Error(`product "${product.id}": name and description are required`);
    }
    if (!collectionIds.has(product.collectionId)) {
      throw new Error(`product "${product.id}": unknown collectionId "${product.collectionId}"`);
    }
    if (product.makerId !== undefined && !makerIds.has(product.makerId)) {
      throw new Error(`product "${product.id}": unknown makerId "${product.makerId}"`);
    }
    if (!hasAtMostTwoDecimals(product.price) || product.price < 1 || product.price > 500) {
      throw new Error(`product "${product.id}": price ${product.price} must be between 1 and 500 with at most two decimals`);
    }
    if (!VALID_STATUSES.has(product.status)) {
      throw new Error(`product "${product.id}": unknown status "${String(product.status)}"`);
    }
    if (!product.giftFor.length) {
      throw new Error(`product "${product.id}": giftFor must include at least one recipient tag`);
    }
    for (const tag of product.giftFor) {
      if (!VALID_GIFT_FOR.has(tag)) {
        throw new Error(`product "${product.id}": unknown giftFor value "${String(tag)}"`);
      }
    }
    productCountByCollection.set(
      product.collectionId,
      (productCountByCollection.get(product.collectionId) ?? 0) + 1,
    );
  }

  for (const [collectionId, count] of productCountByCollection) {
    if (count === 0) {
      throw new Error(`collection "${collectionId}": must contain at least one product`);
    }
  }

  for (const paper of data.papers) {
    if (!paper.name.trim() || !paper.note.trim()) {
      throw new Error(`paper "${paper.id}": name and note are required`);
    }
    if (!hasAtMostTwoDecimals(paper.price) || paper.price < 0 || paper.price > 500) {
      throw new Error(`paper "${paper.id}": price ${paper.price} must be between 0 and 500 with at most two decimals`);
    }
  }

  for (const ribbon of data.ribbons) {
    if (!ribbon.name.trim()) {
      throw new Error(`ribbon "${ribbon.id}": name is required`);
    }
    if (!hasAtMostTwoDecimals(ribbon.price) || ribbon.price < 0 || ribbon.price > 500) {
      throw new Error(`ribbon "${ribbon.id}": price ${ribbon.price} must be between 0 and 500 with at most two decimals`);
    }
  }

  for (const extra of data.extras) {
    if (!extra.name.trim() || !extra.note.trim()) {
      throw new Error(`extra "${extra.id}": name and note are required`);
    }
    if (!hasAtMostTwoDecimals(extra.price) || extra.price < 0 || extra.price > 500) {
      throw new Error(`extra "${extra.id}": price ${extra.price} must be between 0 and 500 with at most two decimals`);
    }
  }
}
