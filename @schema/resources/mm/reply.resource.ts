import { number, object, string, z } from '@schema/zod';

export const ZReplyDbJsonResource = object({
  category: string,
  message: string,
});
export type TReplyDbJson = z.infer<typeof ZReplyDbJsonResource>;

export const ZLastReplyResource = ZReplyDbJsonResource.extend({
  sent_by: number,
});
export type TLastReplyResource = z.infer<typeof ZLastReplyResource>;
