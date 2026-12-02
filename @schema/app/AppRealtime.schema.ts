import { ZRealtimeResource } from '@schema/resources/app/realtime.resource';
import { ZOneToOneCallResource } from '@schema/resources/call/one_to_one_call.resource';
import { InferSchema, object, string, z } from '@schema/zod';

export const ZAppRealtimeRealtime = {
  req: null,
  res: object({
    realtime: ZRealtimeResource,
    calls: z.record(string, ZOneToOneCallResource),
  }),
};
export type TAppRealtimeRealtime = InferSchema<typeof ZAppRealtimeRealtime>;
