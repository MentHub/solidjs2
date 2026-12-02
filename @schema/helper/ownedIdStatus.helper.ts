import { number, object, string, z } from '@schema/zod';

export const ZOwnedIdStatusHelper = z.discriminatedUnion('status', [
  object({
    status: z.literal('in_transfer'),
    email: string,
    transferPin: number,
    username: string,
  }),
  object({
    status: z.literal('re_sell'),
    price: number,
    username: string,
  }),
  object({
    status: z.literal(''),
    username: string,
  }),
  object({
    status: z.literal('active'),
    username: string,
  }),
]);

export type TOwnedIdStatusHelper = z.infer<typeof ZOwnedIdStatusHelper>;
