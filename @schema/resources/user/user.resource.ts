import { ZUrlHelper } from '@schema/helper/url.helper';
import { ZUsernameHelper } from '@schema/helper/username.helper';
import { number, object, string, z } from '@schema/zod';

export const ZUserResource = object({
  id: number,
  username: ZUsernameHelper,
  name: string,
  pic: object({ 40: ZUrlHelper, 120: ZUrlHelper, 360: ZUrlHelper }),
  tagline: string,
});

export type TUserResource = z.infer<typeof ZUserResource>;
