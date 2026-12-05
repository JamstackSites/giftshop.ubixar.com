import { EmptyBox404Art } from '../components/artwork/wrapping-scenes';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="wrap py-16 sm:py-24 flex flex-col items-center text-center">
      <EmptyBox404Art className="w-full max-w-[340px] h-auto" />

      <h1 className="mt-6 font-display text-4xl text-ink sm:text-5xl">Someone&apos;s pinched this page</h1>
      <p className="hand-note mt-2 text-2xl text-muted">Magpies do like shiny things.</p>

      <nav aria-label="Helpful links" className="mt-8 flex flex-wrap justify-center gap-4">
        <SiteLink href="/" className="shop-ticket px-5 py-3 font-display text-lg text-ink no-underline">
          Back to Home
        </SiteLink>
        <SiteLink
          href="/collections/"
          className="shop-ticket px-5 py-3 font-display text-lg text-primary-ink no-underline -rotate-1"
        >
          Browse Collections
        </SiteLink>
        <SiteLink
          href="/contact/"
          className="shop-ticket px-5 py-3 font-display text-lg text-accent no-underline rotate-1"
        >
          Contact the shop
        </SiteLink>
      </nav>
    </section>
  );
}
