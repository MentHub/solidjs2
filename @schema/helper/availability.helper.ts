import { array, number, object, z } from '@schema/zod';

export const ZDayAvailabilityHelper = array(
  object({
    start: number,
    end: number,
  })
);
export type TDayAvailabilityHelper = z.infer<typeof ZDayAvailabilityHelper>;

export const ZWeekAvailabilityHelper = array(ZDayAvailabilityHelper).length(7);
export type TWeekAvailabilityHelper = z.infer<typeof ZWeekAvailabilityHelper>;
