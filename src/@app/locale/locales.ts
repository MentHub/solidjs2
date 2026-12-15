export type TAppLocale = (typeof appLocales)[number];
/** Languages the app is offered in (`public/locales/<ln>`). */
export const appLocales = ['en', 'es', 'fr'] as const;
if (__TEST__) (appLocales as any).push('pt');

/** Whether `ln` is one of {@link appLocales}. */
export const isAppLocale = (ln: string | null | undefined): ln is TAppLocale =>
  !!ln && (appLocales as readonly string[]).includes(ln);

/** Served without `?l=`; every other language is `?l=<ln>`. */
export const DEFAULT_LANGUAGE: TAppLocale = 'en';

/** The URL of `path` in `ln`: `/x` for the default language, `/x?l=fr` otherwise. */
export const languagePath = (path: string, ln: TLanguageISO) =>
  ln === DEFAULT_LANGUAGE ? path : `${path}?l=${encodeURIComponent(ln)}`;

/** SSR timezone when the CDN sends no (valid) `cf-timezone` header. */
export const DEFAULT_TIMEZONE: TTimezoneISO = 'America/Toronto';
