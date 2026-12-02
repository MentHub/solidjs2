import { array, number, object, string, z } from '@schema/zod';
import { ZActivityLocationSchema } from './location.resource';
import { ZActivityScheduleAdminSchema } from './schedule-admin.resource';
import { ZActivityTypeCategory, ZActivityTypeType } from './type.resource';

export const ZActivityScheduleEnrichedSchema = object({
  location_id: string,
  provider_id: string,
  location: ZActivityLocationSchema,

  activity_type_id: string,
  title: string,
  category_ids: array(ZActivityTypeCategory),
  activity_type: ZActivityTypeType,
  description: string,
  image_url: string,

  activity_schedule_id: string,
  schedule_type: ZActivityScheduleAdminSchema.shape.schedule_type,
  price: ZActivityScheduleAdminSchema.shape.price,
  slug: string,
  filters: ZActivityScheduleAdminSchema.shape.filters.extend({
    min_age: string.optional(),
    max_age: string.optional(),
  }),
  details: ZActivityScheduleAdminSchema.shape.details.extend({
    age: string,
    day: string,
    time: string,
    venue: string,
  }),
  booking_url: string,
  booking_start_date: number,
  first_start_at: number,
  last_end_at: number,
  dates: array(
    object({
      start: number,
      end: number,
    })
  ),
  week_schedule: ZActivityScheduleAdminSchema.shape.week_schedule,
  updated_at: number,
});
export type TActivityScheduleEnrichedSchema = z.infer<
  typeof ZActivityScheduleEnrichedSchema
>;
