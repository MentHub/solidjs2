import { ft, string } from '@schema/zod';
import validator from 'validator';

export const ZEmailHelper = string.refine((val) => validator.isEmail(val), {
  message: ft('schema.email.invalid'),
});
