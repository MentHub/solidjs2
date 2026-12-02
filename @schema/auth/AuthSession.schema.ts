import { ZSessionResource } from '@schema/resources/auth/session.resource';
import { InferSchema, object, string } from '@schema/zod';

export const ZAuthSessionCheckLogin = { req: null, res: ZSessionResource };
export type TAuthSessionCheckLogin = InferSchema<typeof ZAuthSessionCheckLogin>;

export const ZAuthSessionLogin = {
  req: object({
    body: object({
      auth_code: string.nonempty('Logify token is missing'),
    }),
  }),
  res: ZSessionResource,
};
export type TAuthSessionLogin = InferSchema<typeof ZAuthSessionLogin>;

export const ZAuthSessionLogout = {
  req: null,
  res: ZSessionResource,
};
export type TAuthSessionLogout = InferSchema<typeof ZAuthSessionLogout>;
