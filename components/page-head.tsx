import type { ReactNode } from 'react';
import { CabinetDrawerArt } from './artwork/cabinet-motifs';
import { MakerVignette } from './artwork/maker-stamps';
import { BotanicalCorner, ScallopedShelfEdge, SealedParcelArt } from './artwork/ornaments';
import { WrappingParcel } from './artwork/parcel';

export type PageHeadArt = 'cabinet' | 'stamp' | 'parcel' | 'envelope';

type PageHeadProps = {
  eyebrow: string;
  title: string;
  art?: PageHeadArt;
  children?: ReactNode;
};

/** Shelf-edge page banner with scalloped paper trim, botanical corner filigree and bespoke page artwork. */
export function PageHead({ eyebrow, title, art, children }: PageHeadProps) {
  return (
    <section className="relative bg-surface pt-12 pb-10 border-b border-line overflow-x-clip">
      <BotanicalCorner
        className="pointer-events-none absolute top-3 left-3 w-24 h-24 text-twine/20 hidden sm:block no-print"
      />
      <BotanicalCorner
        flipX
        className="pointer-events-none absolute top-3 right-3 w-24 h-24 text-twine/20 hidden sm:block no-print"
      />

      <div className="wrap relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow inline-flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
          {children ? <div className="mt-3 text-lg text-muted">{children}</div> : null}
        </div>

        {art ? (
          <div className="shrink-0 self-start sm:self-end no-print" aria-hidden="true">
            {art === 'cabinet' ? (
              <CabinetDrawerArt className="w-28 h-20" />
            ) : art === 'stamp' ? (
              <div className="stamp-card inline-flex items-center justify-center p-2 -rotate-2">
                <MakerVignette makerId="hob-and-kiln" className="w-16 h-16" />
              </div>
            ) : art === 'parcel' ? (
              <WrappingParcel paper="magpie-sprig" ribbon="accent" tagText="With love" className="w-32 h-auto" />
            ) : (
              <SealedParcelArt className="w-28 h-20" />
            )}
          </div>
        ) : null}
      </div>

      <div className="pointer-events-none absolute inset-x-0 -bottom-4 z-10 overflow-hidden no-print" aria-hidden="true">
        <ScallopedShelfEdge className="w-full h-4 block" />
      </div>
    </section>
  );
}
