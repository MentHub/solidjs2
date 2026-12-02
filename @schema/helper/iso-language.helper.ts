import { ft, string } from '@schema/zod';

export const ZIsoLanguageHelper = string.refine(
  (code) => {
    try {
      return !!new Intl.DisplayNames(['en'], { type: 'language' }).of(code);
    } catch {
      return false;
    }
  },
  { message: ft('schema.language.invalid') }
);
