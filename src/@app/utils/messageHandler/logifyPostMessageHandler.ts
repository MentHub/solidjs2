import { processAuth } from '@app/data/api/post';
import { AuthStore } from '@app/data/store/Auth.store';
import { handleApi } from '@config/axios';
import { handleSessionResponse } from '../responseHandler/handleSessionResponse';

export const logifyPostMessageHandler = (event: MessageEvent) => {
  const { setAuthStore } = AuthStore;

  if (event.data.auth_code) {
    handleApi({
      route: processAuth({ body: { auth_code: event.data.auth_code } }),
      setResponse: (responseBody) => {
        setAuthStore('session', responseBody);
        if (responseBody.data) {
          handleSessionResponse(responseBody.data, true);
        }
      },
    });
  }
};
