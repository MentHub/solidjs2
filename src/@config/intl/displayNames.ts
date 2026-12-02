const cache = new Map<string, Intl.DisplayNames>();

const displayName = (
  userLn: TLanguageISO,
  type: Intl.DisplayNamesType,
  code: string
): string => {
  const key = `${type}|${userLn}`;
  try {
    let names = cache.get(key);
    if (!names) {
      names = new Intl.DisplayNames([userLn], { type });
      cache.set(key, names);
    }
    return names.of(code) || code;
  } catch {
    // Invalid locale, or a malformed code (`of` throws RangeError).
    return code;
  }
};

export const countryName = (cc: TCountryISO, userLn: TLanguageISO) =>
  displayName(userLn, 'region', cc);

export const languageName = (ln: TLanguageISO, userLn: TLanguageISO) =>
  displayName(userLn, 'language', ln);
