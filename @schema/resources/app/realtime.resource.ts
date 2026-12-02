import { array, number, object, string, z } from '@schema/zod';

export const ZRealtimeType = z.enum([
  'feed',
  'call',
  'message',
  'meeting',
  'transaction',
  'visitor',
  'review',
  'profile',
  'card',
  'contacts',
]);

export type TRealtimeType = z.infer<typeof ZRealtimeType>;

export const ZRealtimeResource = object({
  call: array(string),
  time: z.partialRecord(ZRealtimeType, number),
});

export type TRealtimeResource = z.infer<typeof ZRealtimeResource>;
