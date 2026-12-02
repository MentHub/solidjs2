import { number, z } from '@schema/zod';
import { ZActivityScheduleListSchema } from './schedule-list.resource';

export const ZActivityScheduleSavedSchema = ZActivityScheduleListSchema.omit({
  distance: true,
}).extend({
  save_at: number,
});

export type TActivityScheduleSavedSchema = z.infer<
  typeof ZActivityScheduleSavedSchema
>;
