import { array, boolean, number, object, string, z } from '@schema/zod';

export const ZActivityTypeDeliveryMode = z.enum(['in_person', 'online']);
export type TActivityTypeDeliveryMode = z.infer<
  typeof ZActivityTypeDeliveryMode
>;

export const ZActivityTypeApprovalStatus = z.enum([
  'rejected',
  'approved',
  'requested',
]);
export type TActivityTypeApprovalStatus = z.infer<
  typeof ZActivityTypeApprovalStatus
>;

export const ZActivityTypeApproval = object({
  status: ZActivityTypeApprovalStatus,
  reason: string.optional(),
});
export type TActivityTypeApproval = z.infer<typeof ZActivityTypeApproval>;

export const ZActivityTypeCategory = z.enum([
  'sports', // Skill-based athletic activities
  'fitness', // Exercise and physical wellness
  'arts', // Creative and artistic expression
  'learning', // Knowledge and skill development
  'recreation', // Entertainment and leisure
  'child_care', // Supervision and childcare
]);
export type TActivityTypeCategory = z.infer<typeof ZActivityTypeCategory>;

export const ZActivityTypeType = z.enum([
  'event', // Competitions, tournaments, performances, festivals
  'drop_in', // Open play, casual activities, flexible attendance
  'camp', // Immersive, usually holiday-based experiences
  'workshop', // Focused, hands-on learning experiences
  'class', // Classes, lessons, courses, private/group instruction (the default)
]);
export type TActivityTypeType = z.infer<typeof ZActivityTypeType>;

export const ZActivityTypeCount = object({
  schedule: number,
});
export type TActivityTypeCount = z.infer<typeof ZActivityTypeCount>;

export const ZActivityTypeSchema = object({
  delivery_mode: ZActivityTypeDeliveryMode,
  category_ids: array(ZActivityTypeCategory),
  activity_type: ZActivityTypeType,
  title: string,
  description: string,
  image_url: string,
  age: object({
    min: number.optional(),
    max: number.optional(),
    in_month: boolean,
  }),
});
export type TActivityTypeSchema = z.infer<typeof ZActivityTypeSchema>;
