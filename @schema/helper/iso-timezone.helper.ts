import { ft, string } from '@schema/zod';

export const ZIsoTimezoneHelper = string.refine(
  (tz) => {
    try {
      Intl.DateTimeFormat(undefined, { timeZone: tz });
      return true;
    } catch {
      return false;
    }
  },
  {
    message: ft('schema.timezone.invalid'),
  }
);
