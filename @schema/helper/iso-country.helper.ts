import { ft, string } from '@schema/zod';

export const ZIsoCountryHelper = string.refine(
  (code) => {
    try {
      return !!new Intl.DisplayNames(['en'], { type: 'region' }).of(code);
    } catch {
      return false;
    }
  },
  { message: ft('schema.country.invalid') }
);
