import { number, object, string, z } from '@schema/zod';

export const ZPayPalPaymentSchema = object({
  payment_id: string,
  sale_id: string,
  payment_method: string,
  payment_mode: string,

  status: z.union([z.literal('approved'), z.literal('completed'), string]),

  amount: z.object({
    total: number,
    currency: string,
    transaction_fee: number,
  }),

  payer: object({
    payer_id: string,
    email: string,
    country_code: string,
  }),

  merchant: object({
    merchant_id: string,
    email: string,
  }),

  coupon: z
    .object({
      code: string,
      maxAmount: number,
    })
    .optional(),

  created_at: number, // timestamp in ms
});

export type TPayPalPaymentSchema = z.infer<typeof ZPayPalPaymentSchema>;
