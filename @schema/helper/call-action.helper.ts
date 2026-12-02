import { z } from '@schema/zod';

export const ZCallActionHelper = z.enum([
  'Withdraw',
  'Reject',
  'Accept',
  'Reschedule',
  'Cancel',
  'Join',
  'Exit',
  'Start',
  'Complete',
]);

export type TCallAction = z.infer<typeof ZCallActionHelper>;
