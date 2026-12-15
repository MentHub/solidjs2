import { logifyPostMessageHandler } from './logifyPostMessageHandler';

export const postMessageHandler = (event: MessageEvent) => {
  if (event.origin === import.meta.env.VITE_LOGIFY_ORIGIN) {
    logifyPostMessageHandler(event);
  }
};
