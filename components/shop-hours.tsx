import { business } from '../content/business';
import { hoursLabel } from '../lib/hours';
import { TimeZoneNote } from './time-zone-note';

export function ShopHours({ className }: { className: string }) {
  return (
    <>
      <dl className={className}>
        {business.hours.map(entry => (
          <div key={entry.day} className="flex justify-between gap-2 py-1.5">
            <dt className="font-semibold text-ink">{entry.day}</dt>
            <dd className="hand-note text-lg text-muted">{hoursLabel(entry)}</dd>
          </div>
        ))}
      </dl>
      <HolidayClosures />
      <TimeZoneNote />
    </>
  );
}

export function HolidayClosures() {
  if (!business.closures.length) return null;

  const formatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const dates = business.closures.map(({ month, day }) => formatter.format(new Date(Date.UTC(2020, month - 1, day))));
  return (
    <p className="mt-2.5 text-xs text-muted">
      Closed {new Intl.ListFormat('en', { type: 'conjunction' }).format(dates)}.
    </p>
  );
}
