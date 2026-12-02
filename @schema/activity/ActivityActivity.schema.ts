import { ZActivityScheduleEnrichedSchema } from '@schema/resources/activity/schedule-enriched.resource';
import { ZActivityScheduleSavedSchema } from '@schema/resources/activity/schedule-saved.resource';
import { InferSchema, array, object, string } from '@schema/zod';

export const ZActivityActivityGetActivity = {
  req: object({
    params: object({
      activityId: string,
    }),
  }),
  res: object({
    activity: ZActivityScheduleEnrichedSchema,
  }),
};
export type TActivityActivityGetActivity = InferSchema<
  typeof ZActivityActivityGetActivity
>;

export const ZActivityActivitySaveActivity = {
  req: object({
    params: object({
      activityId: string,
    }),
  }),
  res: object({
    activity: ZActivityScheduleSavedSchema,
  }),
};
export type TActivityActivitySaveActivity = InferSchema<
  typeof ZActivityActivitySaveActivity
>;

export const ZActivityActivityUnsaveActivity = {
  req: object({
    params: object({
      activityId: string,
    }),
  }),
  res: object(),
};
export type TActivityActivityUnsaveActivity = InferSchema<
  typeof ZActivityActivityUnsaveActivity
>;

export const ZActivityActivityListSavedActivities = {
  req: null,
  res: object({
    activities: array(ZActivityScheduleSavedSchema),
  }),
};
export type TActivityActivityListSavedActivities = InferSchema<
  typeof ZActivityActivityListSavedActivities
>;
