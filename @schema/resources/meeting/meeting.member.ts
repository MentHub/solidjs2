import { boolean, object, string, z } from '@schema/zod';
import { ZCardsBriefResource } from '../networking/cards-brief.resource';
import { ZUserResource } from '../user/user.resource';

export const ZMeetingMemberBookingForm = z.record(string, string);
export type TMeetingMemberBookingForm = z.infer<
  typeof ZMeetingMemberBookingForm
>;

export const ZMeetingMemberCore = object({
  role: z.enum(['host', 'participant']),
  going: boolean,
  booking_form: ZMeetingMemberBookingForm,
  review_id: string.optional(),
  invoice_id: string.optional(),
});

export const ZMeetingMember = {
  req: z.discriminatedUnion('type', [
    object({
      type: z.literal('email'),
      name: string,
      email: string,
    }),
    object({
      type: z.literal('card'),
      cardId: string,
    }),
    object({
      type: z.literal('mentoring'),
      userId: string,
    }),
  ]),
  res: z.discriminatedUnion('type', [
    object({
      type: z.literal('email'),
      name: string,
      email: string,
    }),
    object({
      type: z.literal('card'),
      card: ZCardsBriefResource.pick({
        cardId: true,
        name: true,
        profileImage: true,
        company: true,
      }),
    }),
    object({
      type: z.literal('mentoring'),
      user: ZUserResource,
    }),
  ]),
};
export type TMeetingMember = {
  req: z.infer<typeof ZMeetingMember.req>;
  res: z.infer<typeof ZMeetingMember.res>;
};

export const ZMeetingMemberExtended = {
  req: ZMeetingMemberCore.extend({
    details: ZMeetingMember.req,
  }),
  res: ZMeetingMemberCore.extend({
    details: ZMeetingMember.res,
  }),
};
export type TMeetingMemberExtended = {
  req: z.infer<typeof ZMeetingMemberExtended.req>;
  res: z.infer<typeof ZMeetingMemberExtended.res>;
};
