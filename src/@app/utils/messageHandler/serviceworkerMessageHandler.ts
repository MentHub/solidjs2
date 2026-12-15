import { LocationStore } from '@app/data/store/Location.store';

export const serviceworkerMessageHandler = async (payload: MessageEvent) => {
  const { navigate } = LocationStore;

  // _log('trace', 'sw.onmessage');
  // _log('Message received 2', payload);
  if (payload.data.isFirebaseMessaging) {
    // _log('sw post message - notification');
    // createPushNotification(payload.data.data);
  } else if (payload.data.isNotificationClick) {
    // _log('sw post message - click', payload.data);
    navigate(payload.data.action);
  }
};
