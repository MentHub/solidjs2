import { ft, string } from '@schema/zod';

export const ZIsoDateHelper = string.refine(
  (date) => {
    return date === new Date(date).toISOString().substring(0, 10);
  },
  { message: ft('schema.date.invalid') }
);
