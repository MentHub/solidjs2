import { createRoot, createStore } from '@config/solidjs';
import { TAuthSignupSignup } from '@schema/auth';
import { TAuthSessionCheckLogin } from '@schema/auth/AuthSession.schema';

type AuthStore = {
  session: TStoreResponse<TAuthSessionCheckLogin>;
  flow: {
    showSignupModal: boolean;
    signupCode: string;
  };
  form: {
    signup: TStoreResponse<TAuthSignupSignup>;
  };
};

export const AuthStore = createRoot(() => {
  const [store, setStore] = createStore<AuthStore>({
    session: {},
    flow: {
      showSignupModal: false,
      signupCode: '',
    },
    form: {
      signup: {},
    },
  });

  return { authStore: store, setAuthStore: setStore };
});
