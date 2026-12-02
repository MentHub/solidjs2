import { array, object, string, z } from '@schema/zod';

export const ZCancelReasonsHelper = object({
  withdrawBookingRequest: array(
    object({
      value: string,
      label: string,
      color: string.optional(),
    })
  ),
  rejectBookingRequest: array(
    object({
      value: string,
      label: string,
      color: string.optional(),
    })
  ),
  cancelConfirmedBookingByMentee: array(
    object({
      value: string,
      label: string,
      color: string.optional(),
    })
  ),
  cancelConfirmedBookingByMentor: array(
    object({
      value: string,
      label: string,
      color: string.optional(),
    })
  ),
});

export type TCancelReasonsHelper = z.infer<typeof ZCancelReasonsHelper>;
