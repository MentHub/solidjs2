import { ZIsoTimezoneHelper } from '@schema/helper/iso-timezone.helper';
import { array, number, object, string, z } from '@schema/zod';
import { ZActivityScheduleEnrichedSchema } from './schedule-enriched.resource';
import { ZActivityTypeCategory, ZActivityTypeType } from './type.resource';

export const ZActivityScheduleListSchema = object({
  location_id: string,
  distance: string,
  timezone: ZIsoTimezoneHelper,

  activity_type_id: string,
  category_ids: array(ZActivityTypeCategory),
  activity_type: ZActivityTypeType,
  schedule_type: ZActivityScheduleEnrichedSchema.shape.schedule_type,

  title: string,

  activity_schedule_id: string,
  slug: string,
  details: ZActivityScheduleEnrichedSchema.shape.details,
  booking_start_date: number,
  start_at: number,
  end_at: number,
});
export type TActivityScheduleListSchema = z.infer<
  typeof ZActivityScheduleListSchema
>;
