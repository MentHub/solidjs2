import { authSignout } from '@app/data/api/delete';
import { AppStore } from '@app/data/store/App.store';
import { AuthStore } from '@app/data/store/Auth.store';
import { handleApi } from '@config/axios';

export const logoutHandler = () => {
  const { setAppStore } = AppStore;
  const { setAuthStore } = AuthStore;

  handleApi({
    route: authSignout(),
    setResponse: (responseBody) => {
      setAuthStore('session', responseBody);
      if (responseBody.data) {
        setAppStore('state', 'loggedIn', false);
      }
    },
  });
};
