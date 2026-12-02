import { ZCurrencyHelper } from '@schema/helper/currency.helper';
import { ZIsoCountryHelper } from '@schema/helper/iso-country.helper';
import { ZIsoTimezoneHelper } from '@schema/helper/iso-timezone.helper';
import { number, object, string, z } from '@schema/zod';

export const ZActivityLocationCount = object({
  schedule: number,
  type: number,
});
export type TActivityLocationCount = z.infer<typeof ZActivityLocationCount>;

export const ZActivityLocationTrackType = object({
  end_at: string,
  total: number,
});
export type TActivityLocationTrack = z.infer<typeof ZActivityLocationTrackType>;

export const ZActivityLocationSchema = object({
  venue: string,
  lat: string,
  lon: string,
  address: string,
  city: string,
  region_code: string,
  postal_code: string,
  country_code: ZIsoCountryHelper,
  timezone: ZIsoTimezoneHelper,
  currency_code: ZCurrencyHelper,
});

export type TActivityLocationSchema = z.infer<typeof ZActivityLocationSchema>;

export const ZActivityLocationAccessRole = z.enum(['owner', 'manager']);
export type TActivityLocationAccessRole = z.infer<
  typeof ZActivityLocationAccessRole
>;
