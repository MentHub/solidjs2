import { number, object, string, z } from '@schema/zod';

export const ZChargeResource = object({
  account: z.enum(['buyer', 'seller']),
  type: z.enum(['fee', 'commission', 'discount', 'cashback']),
  label: string,
  percent: number.optional(),
  amount: number,
});
export type TChargeResource = z.infer<typeof ZChargeResource>;
