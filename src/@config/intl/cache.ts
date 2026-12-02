// Internal (not re-exported from index): Intl constructors are expensive
// (locale negotiation + ICU data lookup), so each locale/options pair is
// created once and reused. An invalid locale falls back to 'en' instead of
// throwing a RangeError into the view.

const dateTimeFormats = new Map<string, Intl.DateTimeFormat>();
const numberFormats = new Map<string, Intl.NumberFormat>();

export const dateTimeFormat = (
  locale: string,
  options: Intl.DateTimeFormatOptions = {}
): Intl.DateTimeFormat => {
  const key = locale + '|' + JSON.stringify(options);
  let formatter = dateTimeFormats.get(key);
  if (!formatter) {
    try {
      formatter = new Intl.DateTimeFormat(locale, options);
    } catch {
      formatter = new Intl.DateTimeFormat('en', options);
    }
    dateTimeFormats.set(key, formatter);
  }
  return formatter;
};

export const numberFormat = (
  locale: string,
  options: Intl.NumberFormatOptions = {}
): Intl.NumberFormat => {
  const key = locale + '|' + JSON.stringify(options);
  let formatter = numberFormats.get(key);
  if (!formatter) {
    try {
      formatter = new Intl.NumberFormat(locale, options);
    } catch {
      formatter = new Intl.NumberFormat('en', options);
    }
    numberFormats.set(key, formatter);
  }
  return formatter;
};
