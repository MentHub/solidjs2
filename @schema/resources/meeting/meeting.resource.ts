import { ZIsoTimezoneHelper } from '@schema/helper/iso-timezone.helper';
import { number, object, string, z } from '@schema/zod';
import { ZMeetingDetailsChannelCard } from './meeting.details.channel-card';
import { ZMeetingDetailsChannelMentoring } from './meeting.details.channel-mentoring';

export const ZMeetingResourceRes = object({
  id: string,
  schedule_at: number,
  schedule_end_at: number,
  duration_minutes: number,
  title: string,
  description: string,
  timezone: ZIsoTimezoneHelper,
  count: z.record(string, number),
  details: z.discriminatedUnion('channel', [
    ZMeetingDetailsChannelCard.res,
    ZMeetingDetailsChannelMentoring.res,
  ]),
});
export type TMeetingResourceRes = z.infer<typeof ZMeetingResourceRes>;

export const ZMeetingResourceDetailsReq = z.discriminatedUnion('channel', [
  ZMeetingDetailsChannelCard.req,
  ZMeetingDetailsChannelMentoring.req,
]);
export type TMeetingResourceDetailsReq = z.infer<
  typeof ZMeetingResourceDetailsReq
>;
