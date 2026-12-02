import { ZIsoTimezoneHelper } from '@schema/helper/iso-timezone.helper';
import { boolean, number, object, string, z } from '@schema/zod';
import {
  ZMeetingChannel,
  ZMeetingMemberRole,
  ZMeetingScheduleBlockType,
  ZMeetingScheduleStatus,
} from './meeting_enum.resource';

const ZMeetingScheduleDetails = {
  meeting: object({
    type: z.literal('meeting'),
    channel: ZMeetingChannel,
    title: string,
    going: boolean,
    status: ZMeetingScheduleStatus,
    role: ZMeetingMemberRole,
  }),
  block: object({
    type: ZMeetingScheduleBlockType,
    reason: string,
  }),
};

export const ZMeetingScheduleResource = object({
  id: string,
  schedule_at: number,
  schedule_end_at: number,
  timezone: ZIsoTimezoneHelper,
  theme: string,
  details: z.discriminatedUnion('type', [
    ZMeetingScheduleDetails.meeting,
    ZMeetingScheduleDetails.block,
  ]),
});
export type TMeetingScheduleResource = z.infer<typeof ZMeetingScheduleResource>;
