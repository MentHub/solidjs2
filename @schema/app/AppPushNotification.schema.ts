import { InferSchema, object, string } from '@schema/zod';

export const ZAppPushNotificationTestPushNotification = {
  req: object({ body: object({ token: string }) }),
  res: object(),
};
export type TAppPushNotificationTestPushNotification = InferSchema<
  typeof ZAppPushNotificationTestPushNotification
>;

export const ZAppPushNotificationNewPushToken = {
  req: object({
    body: object({
      pushToken: string,
    }),
  }),
  res: object(),
};
export type TAppPushNotificationNewPushToken = InferSchema<
  typeof ZAppPushNotificationNewPushToken
>;
