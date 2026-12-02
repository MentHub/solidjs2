import { ZActivitySearchFilter } from '@schema/resources/activity/activity-search-filter.resource';
import { ZActivityScheduleListSchema } from '@schema/resources/activity/schedule-list.resource';
import { InferSchema, array, boolean, number, object, z } from '@schema/zod';

export const ZActivitySearchActivitySuggestions = {
  req: object({
    query: object({
      page: z.coerce.number().int().min(1).default(1),
      size: z.coerce.number().int().min(1).max(100).default(100),
    }),
  }),
  res: object({
    activities: array(ZActivityScheduleListSchema),
    pagination: object({
      page: number.min(1),
      size: number.min(1).max(100),
      total: number.min(0),
      total_pages: number.min(0),
      has_next: boolean,
    }),
  }),
};
export type TActivitySearchActivitySuggestions = InferSchema<
  typeof ZActivitySearchActivitySuggestions
>;

export const ZActivitySearchActivitySearch = {
  req: object({
    body: ZActivitySearchFilter,
  }),
  res: object({
    activities: array(ZActivityScheduleListSchema),
  }),
};
export type TActivitySearchActivitySearch = InferSchema<
  typeof ZActivitySearchActivitySearch
>;
