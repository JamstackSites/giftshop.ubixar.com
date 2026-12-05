'use client';
import { useEffect, useState } from 'react';
import { openingLabel, type DatedClosure, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/** Neutral static output ("Shop hours"); browser refreshes in the business zone every minute. */
export function OpenBadge({
  hours,
  closures = [],
  timeZone,
}: {
  hours: readonly OpeningHours[];
  closures?: readonly DatedClosure[];
  timeZone?: string;
}) {
  const [label, setLabel] = useState('Shop hours');
  const zone = site.timeZone || timeZone || '';

  useEffect(() => {
    const update = () => setLabel(openingLabel(hours, zone, new Date(), closures));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, closures, zone]);

  return <span>{label}</span>;
}
