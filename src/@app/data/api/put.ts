import { publicApi, routeDef } from '@config/axios';
import { TAuthSignupSignup } from '@schema/auth';

export const signUp = (request: TAuthSignupSignup['req']) =>
  routeDef<TAuthSignupSignup>({
    api: () => publicApi.put(`/auth/signup`, request.body),
  });
