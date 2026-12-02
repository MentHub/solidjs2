import { object, string, z } from '@schema/zod';
import { ZMeetingMemberExtended } from './meeting.member';

export const ZMeetingDetailsChannelCard = {
  res: object({
    channel: z.literal('card'),
    meeting_reference: object({
      // Must be flat object as stored as map in scyllaDB
      type: z.literal('card'),
      cardId: string.optional(),
      calendarId: string.optional(),
      // invoiceId: string.optional(),
      canceledBy: z
        .discriminatedUnion('type', [
          z.object({
            type: z.literal('card'),
            name: string,
            cardId: string,
            role: z.enum(['host', 'participant']),
            reason: string,
          }),
          z.object({
            type: z.literal('email'),
            name: string,
            email: string,
            reason: string,
            role: z.enum(['host', 'participant']),
          }),
        ])
        .optional(),
    }),
    members: z.record(string, ZMeetingMemberExtended.res), // need to change as its based on single meeting member
  }),
  req: object({
    channel: z.literal('card'),
    meeting_reference: object({
      cardId: string.optional(),
      calendarId: string.optional(),
    }),
    members: z.record(string, ZMeetingMemberExtended.req), // need to change as its based on single meeting member
  }),
};
export type TMeetingDetailsChannelCard = {
  res: z.infer<typeof ZMeetingDetailsChannelCard.res>;
  req: z.infer<typeof ZMeetingDetailsChannelCard.req>;
};
