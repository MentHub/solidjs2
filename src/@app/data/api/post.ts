import { authdApi, publicApi, routeDef } from '@config/axios';
import { TAppPushNotificationNewPushToken } from '@schema/app';
import { TAuthSessionLogin } from '@schema/auth/AuthSession.schema';

export const processAuth = (request: TAuthSessionLogin['req']) =>
  routeDef<TAuthSessionLogin>({
    api: () => publicApi.post(`/auth/session`, request.body),
  });

export const newPushNotificationToken = (
  request: TAppPushNotificationNewPushToken['req']
) =>
  routeDef<TAppPushNotificationNewPushToken>({
    api: () => authdApi.post(`/app/push-notification/token`, request.body),
  });
