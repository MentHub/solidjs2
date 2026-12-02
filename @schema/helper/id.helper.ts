import { string } from '@schema/zod';

export const ZIdHelper = string
  .min(3, 'username.id.min_3_char')
  .regex(/^[a-zA-Z0-9]+$/, 'username.id.only_alpha_numeric');
