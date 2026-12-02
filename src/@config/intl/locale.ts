type IntlSource = {
  locale: () => TLanguageISO;
  timeZone: () => TTimezoneISO;
};

let intl: IntlSource = {
  locale: () => navigator.language || 'en',
  timeZone: () => Intl.DateTimeFormat().resolvedOptions().timeZone,
};

/**
 * Registers the source of the display locale and default timezone.
 * @config must not import app stores, so the store registers itself here (same
 * pattern as `initI18n`). Pass reactive getters (store reads) so formatted
 * output re-renders when the language or timezone changes.
 */
export const initIntl = (getters: IntlSource) => {
  intl = getters;
};

export const intlLocale = () => intl.locale();
export const intlTimeZone = () => intl.timeZone();
