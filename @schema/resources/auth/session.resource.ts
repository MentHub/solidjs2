import { ZIsoCountryHelper } from '@schema/helper/iso-country.helper';
import { ZIsoLanguageHelper } from '@schema/helper/iso-language.helper';
import { number, object, string, z } from '@schema/zod';
import { ZIamUserResource } from '../user/iam-user.resource';
import { ZIamResource } from '../user/iam.resource';

export const ZSessionResource = object({
  auth: z.discriminatedUnion('loggedIn', [
    object({
      loggedIn: z.literal(false),
    }),
    object({
      loggedIn: z.literal('iam'),
      iam: ZIamResource,
      signup: object({
        step: number,
        city: string,
        country: ZIsoCountryHelper,
        language: ZIsoLanguageHelper,
      }),
    }),
    object({
      loggedIn: z.literal(true),
      iam: ZIamResource,
      user: ZIamUserResource,
    }),
  ]),
  stats: object({
    day: number,
    hour: number,
    coin: number,
  }),
});
export type TSessionResource = z.infer<typeof ZSessionResource>;
