import { ft, number } from '@schema/zod';

export const ZTimeYearHelper = number
  .min(1900, ft('schema.year.min_1900'))
  .max(2100, ft('schema.year.max_2100'));
