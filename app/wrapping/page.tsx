import type { Metadata } from 'next';
import { ClosingCta } from '../../components/closing-cta';
import { PageHead } from '../../components/page-head';
import { WrappingCounter } from '../../components/wrapping-counter';
import { HamperSection, SetAsideSection, WrappingPriceBoard } from '../../components/wrapping-sections';
import { business } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Gift wrapping',
  description:
    `Preview wrapping papers and ribbons at ${site.name}, see per-gift prices, and enquire about bespoke hampers.`,
  alternates: { canonical: absoluteUrl('/wrapping/') },
};

export default function WrappingPage() {
  return (
    <>
      <PageHead eyebrow="At the counter" title="Gift wrapping" art="parcel">
        <p>
          Plain kraft paper, jute twine and a handwritten tag are always free. Try our block-printed sheets and ribbons
          on the parcel below to see how your gift will look.
        </p>
      </PageHead>

      <section className="wrap py-14" aria-label="Interactive wrapping counter">
        <WrappingCounter />
      </section>

      <WrappingPriceBoard title="Counter price board" />

      <HamperSection>
        <HamperSection.Heading>Make a hamper</HamperSection.Heading>
        <HamperSection.Body>
          From £35, we&apos;ll build a woven wicker hamper filled with your choice of stoneware, candles, preserves and
          small treats, tucked into shredded kraft and finished with ribbon. Hampers are made up by enquiry so we can
          choose every piece together.
        </HamperSection.Body>
        <HamperSection.Action>Enquire about a hamper</HamperSection.Action>
      </HamperSection>

      <SetAsideSection>
        <SetAsideSection.Heading>Set aside and wrapped for collection</SetAsideSection.Heading>
        <SetAsideSection.Tags
          items={[
            {
              title: 'Send your wish list',
              body: 'Tell us the item names, your wrapping choice and what to write on the gift tag.',
            },
            {
              title: 'Wait for our reply',
              body: "We'll check the shelves and reply to confirm stock, total price and when it will be ready.",
            },
            {
              title: 'Collect at the counter',
              body: `Pay in the shop and pick up your parcel, or ask for a ${business.postingQuote}.`,
            },
          ]}
        />
      </SetAsideSection>

      <ClosingCta>
        <ClosingCta.Heading>Ready to wrap something special?</ClosingCta.Heading>
        <ClosingCta.Body>
          Paste your wrapping choice into a message and let us know what you&apos;d like us to write on the tag.
        </ClosingCta.Body>
        <ClosingCta.Action>Ask about a gift</ClosingCta.Action>
      </ClosingCta>
    </>
  );
}
