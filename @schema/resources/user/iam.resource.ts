import { ZIsoTimezoneHelper } from '@schema/helper/iso-timezone.helper';
import { ZUrlHelper } from '@schema/helper/url.helper';
import { object, string, z } from '@schema/zod';

export const ZIamResource = object({
  id: string,
  name: string,
  email: string,
  pic: object({ 40: ZUrlHelper, 120: ZUrlHelper, 360: ZUrlHelper }),
  timezone: ZIsoTimezoneHelper,
});
export type TIamResource = z.infer<typeof ZIamResource>;
