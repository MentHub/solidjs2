import { dateTimeFormat } from './cache';

// Calendar arithmetic in an explicit IANA timezone. Nothing here depends on
// the browser's own zone, so results are DST-safe on both sides.

export type TZonedParts = {
  year: number;
  /** 0-based, like Date#getMonth */
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

const zonedFormatter = (timezone: string): Intl.DateTimeFormat =>
  dateTimeFormat('en-US', {
    timeZone: timezone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

export const zonedParts = (epochMs: number, timezone: string): TZonedParts => {
  const values: Record<string, number> = {};
  for (const part of zonedFormatter(timezone).formatToParts(
    new Date(epochMs)
  )) {
    if (part.type === 'literal') continue;
    values[part.type] = Number(part.value);
  }

  return {
    year: values.year,
    month: values.month - 1,
    day: values.day,
    hour: values.hour % 24,
    minute: values.minute,
    second: values.second,
  };
};

/** Offset of `timezone` from UTC at `epochMs`, in seconds east of UTC. */
export const zoneOffsetSeconds = (
  epochMs: number,
  timezone: string
): number => {
  const p = zonedParts(epochMs, timezone);
  const asUtc = Date.UTC(p.year, p.month, p.day, p.hour, p.minute, p.second);
  return (asUtc - Math.floor(epochMs / 1000) * 1000) / 1000;
};

/**
 * Epoch ms of the wall-clock time `year-month-day hour:minute` in `timezone`.
 * Out-of-range fields roll over like `Date.UTC` (e.g. minute 1440 = next day
 * 00:00, day 32 = next month).
 *
 * DST handling (same convention as `new Date(y, m, d, h, mi)`):
 * - overlap (wall time occurs twice, clocks go back): the earlier instant.
 * - gap (wall time does not exist, clocks go forward): shifted forward by the
 *   gap length, e.g. 02:30 on a 02:00→03:00 spring-forward day becomes 03:30.
 */
export const zonedDateTimeMs = (
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timezone: string
): number => {
  const naive = Date.UTC(year, month, day, hour, minute);
  const DAY = 86_400_000;
  const offsetBefore = zoneOffsetSeconds(naive - DAY, timezone) * 1000;
  const offsetAfter = zoneOffsetSeconds(naive + DAY, timezone) * 1000;

  const candidates = [naive - offsetBefore, naive - offsetAfter].filter(
    (e) => naive - zoneOffsetSeconds(e, timezone) * 1000 === e
  );
  if (candidates.length) return Math.min(...candidates);

  // Gap: interpret with the pre-transition offset, which lands after the gap.
  return naive - offsetBefore;
};

/** Epoch ms of 00:00 on the given calendar day as observed in `timezone`. */
export const zonedMidnightMs = (
  year: number,
  month: number,
  day: number,
  timezone: string
): number => zonedDateTimeMs(year, month, day, 0, 0, timezone);

export const startOfZonedDayMs = (
  epochMs: number,
  timezone: string
): number => {
  const p = zonedParts(epochMs, timezone);
  return zonedMidnightMs(p.year, p.month, p.day, timezone);
};

/** Start of the calendar day `days` away from the one containing `epochMs`. */
export const addZonedDays = (
  epochMs: number,
  days: number,
  timezone: string
): number => {
  const p = zonedParts(epochMs, timezone);
  return zonedMidnightMs(p.year, p.month, p.day + days, timezone);
};

/** 0 (Sunday) - 6 (Saturday) of the calendar day `epochMs` falls on in `timezone`. */
export const zonedWeekday = (epochMs: number, timezone: string): number => {
  const p = zonedParts(epochMs, timezone);
  return new Date(Date.UTC(p.year, p.month, p.day)).getUTCDay();
};

/**
 * Epoch ms of wall-clock `minutes` (0-1440) on the day `days` away from today,
 * where both "today" and the wall clock are in `timezone`.
 */
export const timezoneTime = (
  timezone: TTimezoneISO,
  days: number,
  minutes: TMinute,
  now: TEpochMs = Date.now()
): TEpochMs => {
  const today = zonedParts(now, timezone);
  return zonedDateTimeMs(
    today.year,
    today.month,
    today.day + days,
    0,
    minutes,
    timezone
  );
};
