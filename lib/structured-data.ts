import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/** GiftShop JSON-LD derived from the public configuration and shop details. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address, email, hours, phone } = business;
  const openingHoursSpecification = hours
    .filter(entry => entry.opens && entry.closes)
    .map(({ day, opens, closes }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    }));
  return {
    '@context': 'https://schema.org',
    '@type': 'GiftShop',
    name: site.name,
    description: site.description,
    email,
    ...(phone ? { telephone: phone } : {}),
    ...(url ? { url } : {}),
    ...(address ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.streetAddress,
        addressLocality: address.addressLocality,
        ...(address.addressRegion ? { addressRegion: address.addressRegion } : {}),
        ...(address.postalCode ? { postalCode: address.postalCode } : {}),
        addressCountry: address.addressCountry,
      },
    } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
