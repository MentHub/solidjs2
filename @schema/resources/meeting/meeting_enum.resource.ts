import { z } from '@schema/zod';

export const ZMeetingChannel = z.enum(['card', 'mentoring']);
export const ZMeetingMemberRole = z.enum(['host', 'participant']);
export const ZMeetingScheduleStatus = z.enum([
  'requested',
  'active',
  'cancelled',
  'in_progress',
  'completed',
]);
export const ZMeetingScheduleBlockType = z.enum([
  'timeoff',
  'not_available',
  'event_block',
]);
export type TMeetingChannel = z.infer<typeof ZMeetingChannel>;
export type TMeetingMemberRole = z.infer<typeof ZMeetingMemberRole>;
export type TMeetingScheduleStatus = z.infer<typeof ZMeetingScheduleStatus>;
export type TMeetingScheduleBlockType = z.infer<
  typeof ZMeetingScheduleBlockType
>;
