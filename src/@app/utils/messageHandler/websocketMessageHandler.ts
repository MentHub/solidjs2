import { AppStore } from '@app/data/store/App.store';
import { _log } from '../_log';

export const websocketMessageHandler = async (msg: any) => {
  const { setAppStore } = AppStore;
  if (msg.type === 'realtime') {
    if (msg.data?.realtime) setAppStore('realtime', msg.data.realtime);
    if (msg.data?.calls) setAppStore({ calls: msg.data.calls });
  } else {
    _log('[WS] message', msg);
  }
};
