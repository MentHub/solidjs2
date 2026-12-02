import { ZCallStatusHelper } from '@schema/helper/call-status.helper';
import { boolean, number, object, string, z } from '@schema/zod';
import { ZLastReplyResource } from './reply.resource';

export const ZMeetingMessageResource = object({
  id: number,
  topic: string,
  details: string,
  schedule_epoch: number,
  you_requested: boolean,
  status: ZCallStatusHelper,
  review: z.record(string.regex(/^\d+$/), string), // userId → review text
  updated: number,
  last_reply: ZLastReplyResource,
});
export type TMeetingMessageResource = z.infer<typeof ZMeetingMessageResource>;
