import { dateTimeFormat } from './cache';
import { intlLocale } from './locale';
import { zoneOffsetSeconds } from './zoned';

export const browserTimezone = (): TTimezoneISO =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;

/**
 * Localised zone name, e.g. "India Standard Time" / "GMT+5:30".
 * Read from `formatToParts`: slicing a formatted "year + zone" string breaks
 * in locales whose year prefix differs (fr: "2026 heure de l’Inde").
 */
export const timezoneName = (
  timeZone: TTimezoneISO,
  style: 'long' | 'short',
  at: Date | TEpochMs = Date.now(),
  locale = intlLocale()
): string =>
  dateTimeFormat(locale, { timeZone, timeZoneName: style })
    .formatToParts(new Date(at))
    .find((part) => part.type === 'timeZoneName')?.value ?? timeZone;

/**
 * Minutes that `to` is ahead of `from` at `atTime` (e.g. from Asia/Kolkata to
 * UTC = -330). Evaluated at `atTime`, so DST on either side is respected.
 */
export const timezoneOffsetDifference = ({
  from,
  to = browserTimezone(),
  atTime = Date.now(),
}: {
  from: TTimezoneISO;
  to?: TTimezoneISO;
  atTime?: TEpochMs;
}): TMinute =>
  (zoneOffsetSeconds(atTime, to) - zoneOffsetSeconds(atTime, from)) / 60;
