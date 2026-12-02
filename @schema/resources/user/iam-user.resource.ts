import { ZIsoCountryHelper } from '@schema/helper/iso-country.helper';
import { ZIsoLanguageHelper } from '@schema/helper/iso-language.helper';
import { number, object, string, z } from '@schema/zod';

export const ZIamUserResource = object({
  id: number,
  tree: number,
  username: string,
  language: ZIsoLanguageHelper,
  country: ZIsoCountryHelper,
  ids: z.record(string, string),
});
export type TIamUserResource = z.infer<typeof ZIamUserResource>;
