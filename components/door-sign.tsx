'use client';
import { useEffect, useState } from 'react';
import { groupOpeningHours, openingStatus, type DatedClosure, type OpeningHours, type OpeningStatus } from '../lib/hours';
import { site } from '../lib/site';

type DoorSignProps = {
  hours: readonly OpeningHours[];
  closures?: readonly DatedClosure[];
  timeZone?: string;
  compact?: boolean;
  className?: string;
};

/**
 * Hanging shop door sign on a twine loop and brass nail.
 * Static/no-JS view stays neutral ("Shop hours" + weekly summary).
 * Browser computes open-now status in the configured time zone and refreshes every minute.
 */
export function DoorSign({ hours, closures = [], timeZone, compact = false, className = '' }: DoorSignProps) {
  const [live, setLive] = useState<OpeningStatus | null>(null);
  const zone = site.timeZone || timeZone || '';

  useEffect(() => {
    const update = () => setLive(openingStatus(hours, zone, new Date(), closures));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, closures, zone]);

  const status = zone ? live : null;
  const badgeText = status ? (status.isOpen ? 'OPEN' : 'CLOSED') : 'HOURS';
  const statusLine = status?.label ?? 'Shop hours';
  const groups = groupOpeningHours(hours);
  const summary = groups.length <= 2
    ? groups.map(({ days, times }) => `${days} ${times}`).join(' · ')
    : 'See weekly opening hours';
  const subLine = status?.todayHours ? `Today ${status.todayHours}` : summary;

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      {/* Brass nail + twine loop */}
      <svg viewBox="0 0 80 28" fill="none" aria-hidden="true" className="w-16 h-6 -mb-1.5">
        <path d="M12 26L40 6L68 26" stroke="var(--twine)" strokeWidth="2.2" strokeDasharray="4 3" strokeLinecap="round" />
        <circle cx="40" cy="6" r="4.5" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.8" />
      </svg>

      {/* Hanging card */}
      <div
        className={`relative rounded border-2 border-ink bg-surface text-center shadow-[3px_3px_0_var(--ink)] ${
          compact ? 'px-3.5 py-2.5 min-w-[11.5rem]' : 'px-5 py-3.5 min-w-[14rem]'
        }`}
      >
        <div
          className={`inline-block rounded-sm border-2 border-ink px-2.5 py-0.5 font-display text-sm tracking-wider ${
            status?.isOpen
              ? 'bg-primary text-on-primary'
              : status
                ? 'bg-accent text-on-primary'
                : 'bg-surface-alt text-ink'
          }`}
        >
          {badgeText}
        </div>
        <p className="mt-1.5 text-xs font-semibold text-ink">{statusLine}</p>
        <p className="hand-note mt-0.5 text-base text-muted">{subLine}</p>
      </div>
    </div>
  );
}
