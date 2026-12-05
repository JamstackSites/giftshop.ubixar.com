/** Weekly opening-hours model with optional annual dated closures. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = (typeof DAYS)[number];

const SHORT_DAY: Record<Day, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}

export interface DatedClosure {
  /** Calendar month 1–12. */
  month: number;
  /** Day of month 1–31. */
  day: number;
  /** Human-readable holiday name, e.g. "Christmas Day". */
  label: string;
}

export interface OpeningStatus {
  isOpen: boolean;
  label: string;
  /** Today's hours in local time, or null when closed / neutral. */
  todayHours: string | null;
}

const DAY_CODES = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const entry of schedule.split(';')) {
    const match = /^([A-Za-z]{2})(?:-([A-Za-z]{2}))? (\d{2}:\d{2})[–-](\d{2}:\d{2})$/.exec(entry.trim());
    if (!match) throw new Error(`Invalid opening hours: ${entry.trim()}`);
    const [, start, end, opens, closes] = match;
    const first = DAY_CODES.indexOf(start);
    const last = DAY_CODES.indexOf(end ?? start);
    if (first < 0 || last < first) throw new Error(`Invalid opening days: ${entry.trim()}`);
    for (let day = first; day <= last; day++) {
      if (hours[day].opens) throw new Error(`Opening hours repeat ${hours[day].day}`);
      hours[day] = { day: DAYS[day], opens, closes };
    }
  }
  validateHours(hours);
  return hours;
}

export function hoursLabel({ opens, closes }: OpeningHours): string {
  return opens && closes ? `${opens} – ${closes}` : 'Closed';
}

export function groupOpeningHours(hours: readonly OpeningHours[]) {
  const groups: { first: Day; last: Day; times: string }[] = [];
  for (const entry of hours) {
    const times = hoursLabel(entry);
    const previous = groups.at(-1);
    if (previous?.times === times) {
      previous.last = entry.day;
    } else {
      groups.push({ first: entry.day, last: entry.day, times });
    }
  }
  return groups.map(({ first, last, times }) => ({
    days: first === last ? first : `${SHORT_DAY[first]} – ${SHORT_DAY[last]}`,
    times,
  }));
}

const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

export function validateHours(hours: readonly OpeningHours[]): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || minutes(opens) >= minutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}

function localParts(timeZone: string, date: Date): {
  weekday: Day;
  month: number;
  day: number;
  hour: number;
  minute: number;
} | null {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(date);
  } catch {
    return null;
  }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const weekday = part('weekday') as Day;
  if (!DAYS.includes(weekday)) return null;
  return {
    weekday,
    month: Number(part('month')),
    day: Number(part('day')),
    hour: Number(part('hour')),
    minute: Number(part('minute')),
  };
}

/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingStatus(
  hours: readonly OpeningHours[],
  timeZone: string,
  now = new Date(),
  closures: readonly DatedClosure[] = [],
): OpeningStatus {
  const neutral: OpeningStatus = { isOpen: false, label: 'Shop hours', todayHours: null };
  if (!timeZone || !hours.length) return neutral;
  validateHours(hours);

  const currentParts = localParts(timeZone, now);
  if (!currentParts) return neutral;

  const closure = closures.find(c => c.month === currentParts.month && c.day === currentParts.day);
  if (closure) {
    return { isOpen: false, label: `Closed for ${closure.label}`, todayHours: null };
  }

  const index = DAYS.indexOf(currentParts.weekday);
  const currentMinutes = currentParts.hour * 60 + currentParts.minute;
  const today = hours.find(entry => entry.day === DAYS[index])!;
  const todayHours = today.opens && today.closes ? `${today.opens}–${today.closes}` : null;

  if (today.opens && today.closes && currentMinutes >= minutes(today.opens) && currentMinutes < minutes(today.closes)) {
    return { isOpen: true, label: `Open now · until ${today.closes}`, todayHours };
  }

  if (today.opens && currentMinutes < minutes(today.opens)) {
    return { isOpen: false, label: `Opens ${today.opens} today`, todayHours };
  }

  for (let offset = 1; offset <= 10; offset++) {
    const probe = new Date(now.getTime() + offset * 86_400_000);
    const probeParts = localParts(timeZone, probe);
    if (!probeParts) break;
    const probeClosed = closures.some(c => c.month === probeParts.month && c.day === probeParts.day);
    if (probeClosed) continue;
    const entry = hours.find(value => value.day === probeParts.weekday)!;
    if (entry.opens) {
      return {
        isOpen: false,
        label: `Closed · opens ${SHORT_DAY[probeParts.weekday]} ${entry.opens}`,
        todayHours,
      };
    }
  }

  return { isOpen: false, label: 'Closed · see opening hours', todayHours };
}

export function openingLabel(
  hours: readonly OpeningHours[],
  timeZone: string,
  now = new Date(),
  closures: readonly DatedClosure[] = [],
): string {
  return openingStatus(hours, timeZone, now, closures).label;
}
