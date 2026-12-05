import type { Metadata } from 'next';
import { CopyEmail } from '../../components/copy-email';
import { DoorSign } from '../../components/door-sign';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { ShopHours } from '../../components/shop-hours';
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '../../components/artwork/ornaments';
import { business } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);

  return (
    <>
      <PageHead eyebrow="Enquiries" title={business.enquiries.title} art="envelope">
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <div className="wrap py-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-start">
        {/* Left: Cream letter sheet with enquiry wording + hosted form or email fallback */}
        <section
          aria-label="Gift enquiry form"
          className="brass-frame p-6 sm:p-8"
        >
          <p className="rounded border border-dashed border-twine bg-bg px-4 py-3 text-sm text-ink">
            <strong>Enquiries only:</strong> we don&apos;t take online orders or payments here. Whether you&apos;re
            asking us to set an item aside, put together a hamper or get a {business.postingQuote}, we&apos;ll reply to confirm
            stock, price and collection time.
          </p>

          <div className="mt-6">
            {hosted ? (
              <JamstacksSupportForm
                siteId={site.jamstacksSite}
                embedUrl={site.jamstacksEmbedUrl}
                email={business.email}
              />
            ) : (
              <div className="rounded border-2 border-dashed border-line bg-bg p-6">
                <h2 className="font-display text-2xl text-ink">Write to us directly</h2>
                <p className="mt-2 text-muted">
                  The online enquiry form is not connected on this preview. Please email{' '}
                  <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Right: Gift-tag panel with email, phone, location, door sign, hours & prompts */}
        <aside aria-label="Shop contact details and hours" className="space-y-6">
          <div className="brass-frame p-6 space-y-4">
            <h2 className="font-display text-2xl text-ink">At the shop</h2>

            <div className="flex items-start gap-2.5 text-sm">
              <EnvelopeIcon className="w-5 h-5 text-primary-ink shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-semibold text-ink">Email</p>
                <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <CopyEmail email={business.email} />
                </div>
              </div>
            </div>

            {business.phone ? (
              <div className="flex items-start gap-2.5 text-sm">
                <PhoneIcon className="w-5 h-5 text-primary-ink shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">Telephone</p>
                  <a className="text-link" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>
                    {business.phone}
                  </a>
                </div>
              </div>
            ) : null}

            {business.location && (
              <div className="flex items-start gap-2.5 text-sm">
                <MapPinIcon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">Shop location</p>
                  <p className="text-muted">{business.location}</p>
                </div>
              </div>
            )}
          </div>

          {/* Useful to include prompts */}
          <div className="rounded border-2 border-dashed border-twine bg-surface-alt/70 p-6">
            <h2 className="font-display text-xl text-ink">Useful to include in your message</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink/90">
              {business.enquiries.usefulToInclude.map(tip => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          {/* Door sign & weekly hours */}
          {business.hours.length > 0 && (
            <div className="rounded border-2 border-ink bg-surface p-6 shadow-[4px_4px_0_var(--ink)]">
              <div className="flex justify-center mb-4">
                <DoorSign hours={business.hours} closures={business.closures} compact />
              </div>
              <ShopHours className="divide-y divide-line/60 text-sm" />
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
