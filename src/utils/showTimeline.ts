import { parseBroadcastDate, STATION_TIMEZONE } from '@/lib/broadcastTime';

export type ShowDateKey = string;

export function isDateKey(value: string | null | undefined): value is ShowDateKey {
  if (!value) return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/** Convert a timestamp or station wall-clock string to its Pacific calendar date. */
export function getStationDateKey(value: string | Date): ShowDateKey {
  const date = parseBroadcastDate(value);
  if (Number.isNaN(date.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: STATION_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

/** Date construction for the calendar, deliberately in the browser's local zone. */
export function dateKeyToCalendarDate(dateKey: ShowDateKey): Date {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, (month ?? 1) - 1, day);
}

export function calendarDateToKey(date: Date): ShowDateKey {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToDateKey(dateKey: ShowDateKey, days: number): ShowDateKey {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, (month ?? 1) - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** Seven days with the selected or latest show date in the centre. */
export function getWeekDateKeys(anchorDate: ShowDateKey): ShowDateKey[] {
  return Array.from({ length: 7 }, (_, index) => addDaysToDateKey(anchorDate, index - 3));
}

export function formatDateKey(
  dateKey: ShowDateKey,
  options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' },
): string {
  return dateKeyToCalendarDate(dateKey).toLocaleDateString('en-US', options);
}

export function filterByDateKey<T extends { dateKey: ShowDateKey }>(
  items: T[],
  selectedDate: ShowDateKey | null,
): T[] {
  return selectedDate ? items.filter((item) => item.dateKey === selectedDate) : items;
}

export function findAdjacentShowDate(
  availableDates: ShowDateKey[],
  selectedDate: ShowDateKey,
  direction: 'previous' | 'next',
): ShowDateKey | null {
  const dates = Array.from(new Set(availableDates.filter(isDateKey))).sort();
  if (direction === 'previous') {
    return dates.filter((date) => date < selectedDate).at(-1) ?? null;
  }
  return dates.find((date) => date > selectedDate) ?? null;
}

/** Preserve the first episode for each number so fresh RSS metadata wins. */
export function dedupeByEpisodeNumber<T extends { episodeNumber?: number }>(episodes: T[]): T[] {
  const seen = new Set<number>();
  return episodes.filter((episode) => {
    const number = episode.episodeNumber;
    if (!number) return true;
    if (seen.has(number)) return false;
    seen.add(number);
    return true;
  });
}
