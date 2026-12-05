import type { Metadata } from 'next';
import { ClosingCta } from '../components/closing-cta';
import {
  CabinetSection,
  GiftHelp,
  Hero,
  MakersAlbum,
  NewShelf,
  VisitSection,
  WrappingTeaser,
} from '../components/home-sections';
import { business, headline, introduction } from '../content/business';
import { absoluteUrl } from '../lib/paths';
import { site } from '../lib/site';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

const locality = business.address?.addressLocality;

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Independent gifts & homewares${locality ? ` in ${locality}` : ''}` },
  description: site.description,
  alternates: { canonical: absoluteUrl('/') },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />

      {/* 1. Shop-window hero */}
      <Hero>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>{introduction}</Hero.Introduction>
        <Hero.Actions primary="Ask about a gift" secondary="Browse the collections" />
        <Hero.Ticket>Wrapped free in kraft &amp; twine</Hero.Ticket>
      </Hero>

      {/* 2. New on the shelves */}
      <NewShelf>
        <NewShelf.Heading>New on the shelves</NewShelf.Heading>
        <NewShelf.Link>See all collections →</NewShelf.Link>
      </NewShelf>

      {/* 3. Browse the cabinet */}
      <CabinetSection>
        <CabinetSection.Heading>Browse the cabinet</CabinetSection.Heading>
        <CabinetSection.Intro>
          Six drawers of homewares, small gifts, cards and treats — open a compartment to see what&apos;s in stock.
        </CabinetSection.Intro>
      </CabinetSection>

      {/* 4. Wrapped at the counter */}
      <WrappingTeaser>
        <WrappingTeaser.Heading>Wrapped at the counter</WrappingTeaser.Heading>
        <WrappingTeaser.Body>
          Every gift can be wrapped while you wait. Plain kraft paper and jute twine with a handwritten tag is always
          free, or pick one of our block-printed sheets and velvet ribbons.
        </WrappingTeaser.Body>
      </WrappingTeaser>

      {/* 5. Made down the road */}
      <MakersAlbum>
        <MakersAlbum.Heading>Meet the makers</MakersAlbum.Heading>
        <MakersAlbum.Link>Meet all seven makers →</MakersAlbum.Link>
      </MakersAlbum>

      {/* 6. Stuck for an idea? */}
      <GiftHelp>
        <GiftHelp.Heading>Stuck for an idea?</GiftHelp.Heading>
        <GiftHelp.Steps
          steps={[
            {
              title: "Tell us who it's for",
              body: 'A keen cook, a new baby, a neighbour who loves the garden — even a few clues help.',
            },
            {
              title: 'Give us a budget',
              body: 'Whether it is a £15 thank-you or a bespoke wicker hamper, we will stay within it.',
            },
            {
              title: "We'll suggest a few pieces",
              body: "We'll reply with photos and prices, and can set your choice aside wrapped once we've confirmed.",
            },
          ]}
          ctaLabel="Ask about a gift"
        />
      </GiftHelp>

      {/* 7. Visit the shop */}
      {(business.address || business.hours.length > 0) && (
        <VisitSection>
          <VisitSection.Heading>Visit the shop{locality ? ` in ${locality}` : ''}</VisitSection.Heading>
          {business.hours.length > 0 && (
            <VisitSection.Intro>Check the door sign below before you set off.</VisitSection.Intro>
          )}
        </VisitSection>
      )}

      {/* 8. Closing CTA on berry-gingham wrapping band */}
      <ClosingCta>
        <ClosingCta.Heading>Have someone in mind this week?</ClosingCta.Heading>
        <ClosingCta.Body>
          Write to us with who you&apos;re shopping for and we&apos;ll reply with ideas, stock checks and wrapping options.
        </ClosingCta.Body>
        <ClosingCta.Action>Ask about a gift</ClosingCta.Action>
      </ClosingCta>
    </>
  );
}
