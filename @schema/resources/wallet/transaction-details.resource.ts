import { ZCurrencyHelper } from '@schema/helper/currency.helper';
import { number, object, string, z } from '@schema/zod';

export const ZTransactionEventResource = z.discriminatedUnion('domain', [
  object({
    domain: z.literal('task'),
    task_group_id: string,
    task_index: number,
  }),
  object({
    domain: z.literal('mentoring'),
    meeting: object({
      id: string,
      topic: string,
      schedule: number,
    }),
    conversationId: string,
  }),
]);
export type TTransactionEventResource = z.infer<
  typeof ZTransactionEventResource
>;

export const ZTransactionDomain = z.enum(
  ZTransactionEventResource.options.map((o) => o.shape.domain.value)
);
export type TTransactionDomain = z.infer<typeof ZTransactionDomain>;

export const ZTransactionDetailsResource = z.object({
  status: z.enum(['complete', 'scheduled', 'cancelled']),
  amount: z.record(
    ZCurrencyHelper,
    z.object({
      free: number,
      escrow: number,
    })
  ),
  description: string,
  event: ZTransactionEventResource,
});
export type TTransactionDetailsResource = z.infer<
  typeof ZTransactionDetailsResource
>;
