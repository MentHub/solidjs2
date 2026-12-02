import {
  ZDayAvailabilityHelper,
  ZWeekAvailabilityHelper,
} from '@schema/helper/availability.helper';
import { array, number, object, string, z } from '@schema/zod';

export const ZActivityPrice = object({
  prices: array(object({ description: string, amount: number })),
  note: string,
  min_amount: number,
  max_amount: number,
});
export type TActivityPrice = z.infer<typeof ZActivityPrice>;

export const ZActivityScheduleType = z.enum([
  'fixed', // Fixed dates, defined duration or enrollment period
  'recurring', // Repeated sessions or regular attendance
]);
export type TActivityScheduleType = z.infer<typeof ZActivityScheduleType>;

export const ZActivityScheduleAdminSchema = object({
  booking_url: string,
  booking_start_date: number,
  first_start_at: number,
  last_end_at: number,
  filters: object({
    price: string,
    impact_radius: string,
  }),
  schedule_type: ZActivityScheduleType,
  price: ZActivityPrice,
  details: object({
    room: string,
    session_duration: string,
    sessions: string,
    source_activity_id: string,
  }),
  dates: ZDayAvailabilityHelper,
  week_schedule: ZWeekAvailabilityHelper,
  source: string,
});

export type TActivityScheduleAdminSchema = z.infer<
  typeof ZActivityScheduleAdminSchema
>;
