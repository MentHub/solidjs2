import { authdApi, routeDef } from '@config/axios';
import type { TAuthSessionCheckLogin } from '@schema/auth/AuthSession.schema';

export const checkSession = () =>
  routeDef<TAuthSessionCheckLogin>({
    api: () => authdApi.get('/auth/session'),
  });
