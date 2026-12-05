import type { Metadata } from 'next';
import { ClosingCta } from '../../components/closing-cta';
import { CollectionsBrowser } from '../../components/collections-browser';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Collections',
  description:
    `Browse ceramics, soy candles, knitted toys, garden tools, letterpress stationery and treats on the shelves at ${site.name}.`,
  alternates: { canonical: absoluteUrl('/collections/') },
};

export default function CollectionsPage() {
  return (
    <>
      <PageHead eyebrow="In the cabinet" title="Collections" art="cabinet">
        <p>
          Everything currently on the shelves, arranged by cabinet drawer. Filter by who you&apos;re shopping for or by
          price, then ask us to check stock or wrap a piece for collection.
        </p>
      </PageHead>

      <CollectionsBrowser />

      {/* "Can't see it?" hand-written tag */}
      <section className="wrap pb-16">
        <div className="mx-auto max-w-2xl rounded border-2 border-dashed border-twine bg-surface p-6 sm:p-8 text-center shadow-[4px_4px_0_var(--twine)]">
          <p className="hand-note text-3xl text-ink">Can&apos;t see what you&apos;re looking for?</p>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Our shelves change every week as new kiln loads and prints arrive from our makers. Send us a note and
            we&apos;ll happily check the stockroom or suggest a close match.
          </p>
          <div className="mt-5">
            <SiteLink href="/contact/" className="text-link">
              Send a stock enquiry →
            </SiteLink>
          </div>
        </div>
      </section>

      <ClosingCta>
        <ClosingCta.Heading>Spotted something lovely?</ClosingCta.Heading>
        <ClosingCta.Body>
          Tell us the item name and how you&apos;d like it wrapped — we&apos;ll reply to confirm stock, price and
          collection time.
        </ClosingCta.Body>
        <ClosingCta.Action>Ask about a gift</ClosingCta.Action>
      </ClosingCta>
    </>
  );
}
