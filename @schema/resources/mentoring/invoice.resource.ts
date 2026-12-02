import { array, number, object, string, z } from '@schema/zod';
import { ZChargeResource } from './charge.resource';

export const ZInvoiceResource = object({
  charges: array(ZChargeResource),
  currency: string,
  baseRate: number,
  buyerAmount: number,
  sellerAmount: number,
});
export type TInvoiceResource = z.infer<typeof ZInvoiceResource>;
