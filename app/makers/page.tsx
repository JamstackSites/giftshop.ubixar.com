import type { Metadata } from 'next';
import { ClosingCta } from '../../components/closing-cta';
import { DistanceMapStrip, MakerLetter, MakersStampSheet } from '../../components/makers-sections';
import { PageHead } from '../../components/page-head';
import { showMakerDistances } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Makers',
  description:
    `Meet the potters, chandlers, knitters, letterpress printers, woodworkers, preserve makers and jewellers whose work is on the shelves at ${site.name}.`,
  alternates: { canonical: absoluteUrl('/makers/') },
};

export default function MakersPage() {
  return (
    <>
      <PageHead eyebrow="Independent workshops" title="Our makers" art="stamp">
        <p>
          Meet the people who throw our stoneware, print our cards and stir our small-batch preserves.
          Each stamp tells the story of a workshop behind the pieces on our shelves.
        </p>
      </PageHead>

      <MakersStampSheet />

      {showMakerDistances && (
        <DistanceMapStrip>
          <DistanceMapStrip.Heading>Distance travelled</DistanceMapStrip.Heading>
          <DistanceMapStrip.Body>
            Each stamp shows how many miles the workshop sits from our front door. Keeping our shelf list close
            to home means small batches, quick restocks and a real story behind every parcel.
          </DistanceMapStrip.Body>
        </DistanceMapStrip>
      )}

      <MakerLetter>
        <MakerLetter.Heading>Are you an independent maker?</MakerLetter.Heading>
        <MakerLetter.Body>
          We&apos;re always glad to hear from potters, printers, weavers and small-batch makers. Tell us what you make,
          where your workshop is and send a link to a few photos. We read every note between busy spells at the counter.
        </MakerLetter.Body>
        <MakerLetter.Link>Introduce your work</MakerLetter.Link>
      </MakerLetter>

      <ClosingCta>
        <ClosingCta.Heading>Looking for a piece by a favourite maker?</ClosingCta.Heading>
        <ClosingCta.Body>
          Kiln loads and small batches sell through quickly. Ask us what&apos;s on the shelf today or when the next
          delivery is due.
        </ClosingCta.Body>
        <ClosingCta.Action>Ask about a gift</ClosingCta.Action>
      </ClosingCta>
    </>
  );
}
