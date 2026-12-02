import { dateTimeFormat } from './cache';
import { intlLocale, intlTimeZone } from './locale';

const presets = {
  dayDateShort: { weekday: 'long', month: 'short', day: 'numeric' },
  dayDateAbbrev: { weekday: 'short', month: 'short', day: 'numeric' },
  dayDateAbbrevYear: {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  },
  isoDate: {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    calendar: 'gregory',
    numberingSystem: 'latn',
  },
  time: { hour: 'numeric', minute: 'numeric' },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

export type DatePreset = keyof typeof presets;

// Cached per locale/options; an invalid locale falls back instead of throwing.
const formatter = (preset: DatePreset, timeZone: TTimezoneISO) =>
  dateTimeFormat(intlLocale(), { ...presets[preset], timeZone });

export const formatDate = (
  value: Date | TEpochMs,
  preset: DatePreset,
  timeZone: TTimezoneISO = intlTimeZone()
) => {
  const date = new Date(value);
  if (isNaN(date.getTime())) return '';
  return formatter(preset, timeZone).format(date);
};

export const localDayDateShortString = (
  value: Date | TEpochMs,
  timeZone: TTimezoneISO = intlTimeZone()
) => formatDate(value, 'dayDateShort', timeZone);

export const localDayDateAbbrevString = (
  value: Date | TEpochMs,
  timeZone: TTimezoneISO = intlTimeZone()
) => formatDate(value, 'dayDateAbbrev', timeZone);

export const localDayDateAbbrevYearString = (
  value: Date | TEpochMs,
  timeZone: TTimezoneISO = intlTimeZone()
) => formatDate(value, 'dayDateAbbrevYear', timeZone);

export const localTimeString = (
  value: Date | TEpochMs,
  timeZone: TTimezoneISO = intlTimeZone()
) => formatDate(value, 'time', timeZone);

export const localIsoDateString = (
  value: Date | TEpochMs,
  timeZone: TTimezoneISO = intlTimeZone()
) => {
  const date = new Date(value);
  if (isNaN(date.getTime())) return '';

  const parts = formatter('isoDate', timeZone).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';

  return `${part('year')}-${part('month')}-${part('day')}`;
};
