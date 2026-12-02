import { ZCityHelper } from '@schema/helper/city.helper';
import { ZIsoCountryHelper } from '@schema/helper/iso-country.helper';
import { ZLanguageHelper } from '@schema/helper/language.helper';
import { ZSessionResource } from '@schema/resources/auth/session.resource';
import { InferSchema, ft, number, object, string } from '@schema/zod';

export const ZAuthSignupSignup = {
  req: object({
    body: object({
      referCode: string.refine((val) => val === '' || val.length === 9, {
        message: ft('app_signup.signup_code_invalid'),
      }),
      city: ZCityHelper,
      country: ZIsoCountryHelper,
      isd: number,
      phone: string
        .min(6, ft('app_signup.phone_invalid'))
        .max(20, ft('app_signup.phone_invalid')),
      language: ZLanguageHelper,
    }),
  }),
  res: ZSessionResource,
};
export type TAuthSignupSignup = InferSchema<typeof ZAuthSignupSignup>;
