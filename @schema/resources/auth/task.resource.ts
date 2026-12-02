import { array, boolean, number, object, string, z } from '@schema/zod';

export const ZTaskTypeEnum = z.enum(['refer', 'accountSetup', 'card']);

export const ZTaskBenefitTypeEnum = z.enum(['bcc', 'username-coupon']);

export const ZTaskGroupStateEnum = z.enum([
  'locked',
  'masked',
  'active',
  'completed',
  'expired',
]);

// -------------------- TASK DATA --------------------

export const ZTaskDataRefer = object({
  code: string,
  tree: number,
  total: number,
});

export const ZTaskData = object({
  refer: ZTaskDataRefer.optional(),
});

// -------------------- TASK COMPLETION DATA --------------------

export const ZTaskCompletionDataSetup = object({
  pic: boolean,
  bio: boolean,
  profession: boolean,
  schedule: boolean,
});

export const ZTaskCompletionDataRefer = object({
  iam_id: string,
  user_id: number,
  user_name: string,
});

export const ZTaskCompletionDataCard = object({
  count: number,
  contact: boolean,
});

export const ZTaskCompletionData = object({
  task_index: number,
  setup: ZTaskCompletionDataSetup.optional(),
  refer: ZTaskCompletionDataRefer.optional(),
  card: ZTaskCompletionDataCard.optional(),
});

export const ZTaskGroup = object({
  group_id: string,
  type: ZTaskTypeEnum,
  data: ZTaskData,
  time_auto_unlock: number.optional(),
  time_expiry: number,
  benefit_type: ZTaskBenefitTypeEnum,
  benefit_per_task: number.optional(),
  benefit_total: number,
  state: ZTaskGroupStateEnum,
  tasks: array(ZTaskCompletionData),
  benefit_paid: number.nullable(),
  time_completed: number.nullable(),
});

export type TTaskTypeEnum = z.infer<typeof ZTaskTypeEnum>;
export type TTaskBenefitTypeEnum = z.infer<typeof ZTaskBenefitTypeEnum>;
export type TTaskGroupStateEnum = z.infer<typeof ZTaskGroupStateEnum>;
export type TTaskGroup = z.infer<typeof ZTaskGroup>;

export type TTaskDataRefer = z.infer<typeof ZTaskDataRefer>;
export type TTaskData = z.infer<typeof ZTaskData>;

export type TTaskCompletionDataSetup = z.infer<typeof ZTaskCompletionDataSetup>;
export type TTaskCompletionDataRefer = z.infer<typeof ZTaskCompletionDataRefer>;
export type TTaskCompletionDataCard = z.infer<typeof ZTaskCompletionDataCard>;
export type TTaskCompletionData = z.infer<typeof ZTaskCompletionData>;
