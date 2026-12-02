import { InferSchema, ft, number, object, string, z } from '@schema/zod';

export const ZActivityPostalCheckPostalCode = {
  req: object({
    params: object({
      countryId: string.length(2, ft('org.event.country.required_2_char')),
      postalCode: string.min(5, ft('org.event.postal_code.min_5_char')),
    }),
  }),
  res: z.discriminatedUnion('available', [
    object({
      available: true,
      geo: object({
        lat: number,
        lon: number,
      }),
    }),
    object({
      available: false,
    }),
  ]),
};
export type TActivityPostalCheckPostalCode = InferSchema<
  typeof ZActivityPostalCheckPostalCode
>;
