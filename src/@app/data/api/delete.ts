import { authdApi, routeDef } from '@config/axios';
import { TAuthSessionLogout } from '@schema/auth/AuthSession.schema';

export const authSignout = () =>
  routeDef<TAuthSessionLogout>({
    api: () => authdApi.delete(`/auth/session`),
  });
