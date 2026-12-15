import { DEFAULT_LANGUAGE, isAppLocale } from '@app/locale';

type LanguageWeight = { language: TLanguageISO; weight: number };

/**
 * The app language for a visitor: `selectLanguage` (`?l=`) when it is one of
 * `locales` (`@app/locale`), else the best match in `Accept-Language`
 * (`fr-CA,fr;q=0.9,en;q=0.8`), else the default language.
 */
export const getLanguage = (
  acceptLanguage: string,
  selectLanguage?: TLanguageISO | null
): TLanguageISO => {
  if (isAppLocale(selectLanguage)) {
    return selectLanguage;
  }

  // TODO : Country-State analysis for list of default languages, and suggest from that

  const browserLanguages: LanguageWeight[] = acceptLanguage
    .split(',')
    .map((lang) => {
      const [language, weight] = lang.trim().split(';q=');
      return {
        language: language.substring(0, 2).toLowerCase(),
        weight: weight ? parseFloat(weight) : 1.0,
      };
    })
    .sort((a, b) => b.weight - a.weight);

  const match = browserLanguages.find((row) => isAppLocale(row.language));
  return match?.language || DEFAULT_LANGUAGE;
};
