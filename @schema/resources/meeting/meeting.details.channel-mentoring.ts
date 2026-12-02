import { ZLanguageHelper } from '@schema/helper/language.helper';
import { number, object, string, z } from '@schema/zod';
import { ZMeetingMemberExtended } from './meeting.member';

export const ZMeetingDetailsChannelMentoring = {
  res: object({
    channel: z.literal('mentoring'),
    meeting_reference: object({
      // Must be flat object as stored as map in scyllaDB
      type: z.literal('mentoring'),
      mentorId: string,
      menteeId: string,
      invoiceId: string,
      language: ZLanguageHelper,
      canceledBy: object({
        type: z.literal('mentoring'),
        name: string,
        userId: number,
        role: z.enum(['host', 'participant']),
        reason: string,
        status: z.enum(['withdrawn', 'rejected', 'canceled']),
      }).optional(),
    }),
    members: z.record(string, ZMeetingMemberExtended.res), // need to change as its based on single meeting member
  }),
  req: object({
    channel: z.literal('mentoring'),
    meeting_reference: object({
      type: z.literal('mentoring'),
      invoiceId: string,
      mentorId: string,
      menteeId: string,
      language: ZLanguageHelper,
    }),
    members: z.record(string, ZMeetingMemberExtended.req), // need to change as its based on single meeting member
  }),
};

export type TMeetingDetailsChannelMentoring = {
  res: z.infer<typeof ZMeetingDetailsChannelMentoring.res>;
  req: z.infer<typeof ZMeetingDetailsChannelMentoring.req>;
};
