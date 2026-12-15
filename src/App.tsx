import { APP_PATH } from '@app/const/appPath';
import { checkSession } from '@app/data/api/get';
import { newPushNotificationToken } from '@app/data/api/post';
import { AppStore } from '@app/data/store/App.store';
import { AuthStore } from '@app/data/store/Auth.store';
import { LocationStore } from '@app/data/store/Location.store';
import { logoutHandler } from '@app/utils/apiHandler/logoutHandler';
import { errorHandler } from '@app/utils/errorHandler/errorHandler';
import { unhandledrejectionHandler } from '@app/utils/errorHandler/unhandledrejectionHandler';
import { logifyPostMessageHandler } from '@app/utils/messageHandler/logifyPostMessageHandler';
import { postMessageHandler } from '@app/utils/messageHandler/postMessageHandler';
import { websocketMessageHandler } from '@app/utils/messageHandler/websocketMessageHandler';
import { registerRequestIntl } from '@app/utils/requestIntl';
import { handleSessionResponse } from '@app/utils/responseHandler/handleSessionResponse';
import { storageHandler } from '@app/utils/storageHandler';
import { tokenHash } from '@app/utils/tokenHash';
import { AppLanguage } from '@app/view/blocks/AppLanguage';
import { NotFoundErrorScreen } from '@app/view/errorScreens/NotFoundErrorScreen';
import { TabbarMobileBottom } from '@app/view/nav/TabbarMobileBottom';
import { TabbarTabletLeft } from '@app/view/nav/TabbarTabletLeft';
import { Loading as LoadingSlot } from '@app/view/theme/Loading';
import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';
import { handleApi, socket } from '@config/axios';
import { t } from '@config/i18n';
import {
  Component,
  createEffect,
  createRouter,
  CsrRouteGate,
  isServer,
  Loading,
  Meta,
  onBrowser,
  ParentProps,
  defineRoutes,
  Show,
  startBrowser,
  Title,
  useHydrated,
  useLocation,
  useNavigate,
} from '@config/solidjs';
import './index.scss';
// Route tables are static (they are small); their pages stay lazy. A lazy
// table only starts loading at hydrate(), and a modulepreloaded page chunk
// then hydrates before the router can match it: hydration ends unclaimed
// and the page re-renders on the client and refetches its data.
import AccountRoutes from '~account/AccountRoutes';
import ActivitiesRoutes from '~activities/ActivitiesRoutes';
import AppRoutes from '~app/AppRoutes';
import { SignupController } from '~app/pages/Signup.controller';
import NearmeRoutes from '~nearme/NearmeRoutes';

type PreloadableRoute = {
  // lazy() components carry `preload`; plain ones (404 screen) don't
  component?: unknown;
  children?: unknown;
};

const preloadRoutes = (routes: readonly PreloadableRoute[]): Promise<unknown> =>
  Promise.all(
    routes.map((route) =>
      Promise.all([
        (
          route.component as { preload?: () => Promise<unknown> } | undefined
        )?.preload?.(),
        Array.isArray(route.children) && preloadRoutes(route.children),
      ])
    )
  );

/**
 * Loads every lazy page. Server: at startup, since a cold module load is
 * async and the stream would flush <head> before a page's `deferStream`
 * data (title/meta) has even started loading. Browser: 5s after start, so
 * later navigations are instant.
 */
export const preloadAllRoutes = () =>
  preloadRoutes([
    ...AppRoutes,
    ...AccountRoutes,
    ...ActivitiesRoutes,
    ...NearmeRoutes,
  ]);

if (isServer) {
  void preloadAllRoutes();
  // each request renders in its own language (?l=) and timezone (cf-timezone)
  registerRequestIntl();
}

// Stateless and shared by every request; hooks (useParams…) carry the session.
const Router = createRouter({
  routes: defineRoutes([
    // CSR shell, blank until the session answers: logged in → /activities,
    // otherwise → /app (handleSessionResponse)
    { path: '/', ssr: false, component: () => null },
    // blank stop for `Link`: clicking the current page passes through here
    // so the page remounts
    { path: '/!', ssr: false, component: () => null },
    { path: '/app', children: AppRoutes },
    { path: '/activities', children: ActivitiesRoutes },
    { path: '/account', children: AccountRoutes },
    { path: '/near-me', children: NearmeRoutes },
    { path: '/*', component: NotFoundErrorScreen },
  ]),
});

const AppLayout: Component<ParentProps> = (props) => {
  const { appStore, setAppStore, setLocale } = AppStore;
  const { authStore, setAuthStore } = AuthStore;
  const { _initializeNavigate, _setLocation, navigate, locationStore } =
    LocationStore;
  const hydrated = useHydrated();

  // from here on Solid can tell when hydration ends: `onBrowser` work
  // (persisted state, listeners) runs then
  startBrowser();

  _initializeNavigate(useNavigate);
  const location = useLocation();
  // the opened URL, then every navigation, goes into LocationStore (browser)
  // (read: plain values, so the write half reads nothing reactive)
  createEffect(
    () => ({
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
    }),
    (current) => _setLocation(current)
  );

  onBrowser(() => {
    window.onunhandledrejection = unhandledrejectionHandler;
    window.onerror = errorHandler;
    window.onmessage = postMessageHandler;
    window.onstorage = storageHandler;

    const invite_code = new URLSearchParams(location.search).get('invite');
    if (invite_code) setAuthStore('flow', 'signupCode', invite_code);

    setTimeout(preloadAllRoutes, 5000);
  });

  // Capacitor (android / ios): app links open inside the app
  if (__CAPACITOR__)
    onBrowser(() => {
      const listener = import('@capacitor/app').then(({ App: CApp }) =>
        CApp.addListener('appUrlOpen', (event: { url: string }) => {
          // url: https://octopus.menthub.com/tabs/tab2
          const url = new URL(event.url);
          const path = url.pathname;

          const logify_token = url.searchParams.get('token') ?? undefined;
          const logify_path = url.searchParams.get('path') ?? undefined;

          const push_token =
            url.searchParams.get('capacitor_push_token') ?? undefined;

          if (logify_token && logify_path) {
            // Login
            logifyPostMessageHandler({
              data: { auth_code: logify_token },
            } as MessageEvent);
            if (logify_path !== '/') navigate(logify_path);
          } else if (push_token) {
            // Push notification
            void tokenHash(push_token).then((hash) => {
              const prevHash = appStore.state.fcmTokenHash;
              if (hash !== prevHash) {
                // Token changed
                handleApi({
                  route: newPushNotificationToken({
                    body: { pushToken: push_token },
                  }),
                  setResponse: (responseBody) => {
                    if (responseBody.data)
                      setAppStore('state', 'fcmTokenHash', hash);
                  },
                });
              }
            });
          } else if (path) {
            // Deep linking
            navigate(path);
          }
        })
      );
      return () => void listener.then((handle) => handle.remove());
    });

  // realtime socket (browser only, CSR and app builds; the SSR website
  // calls the API over HTTP): server pushes land in AppStore.
  // Started once the first session answer is in, so it connects as the
  // right user; a later login or logout reconnects it (the server sees the
  // new session). One effect over both values: it acts on settled values,
  // so the login written by that first answer doesn't restart it at once.
  if (!__SSR__) {
    let socketLogin: typeof appStore.state.loggedIn | undefined;
    createEffect(
      () => ({
        sessionChecked: authStore.session?.isReady === true,
        loggedIn: appStore.state.loggedIn,
      }),
      ({ sessionChecked, loggedIn }) => {
        if (!sessionChecked) return;
        if (!socket._on) {
          socketLogin = loggedIn;
          socket.onMessage = websocketMessageHandler;
          socket.start();
        } else if (socketLogin !== loggedIn) {
          socketLogin = loggedIn;
          socket.changeUser();
        }
      }
    );
    onBrowser(() => () => socket.stop());
  }

  createEffect(
    () => appStore.state.loggedIn,
    (loggedIn) => {
      if (loggedIn === 'iam') setAuthStore('flow', 'showSignupModal', true);
      else if (loggedIn === true)
        setAuthStore('flow', 'showSignupModal', false);
    }
  );

  const handleCloseSignupModal = () => {
    if (appStore.state.loggedIn !== true) logoutHandler();
    setAuthStore('flow', 'showSignupModal', false);
  };

  const handleCheckSession = (options: { auto: boolean }) => {
    handleApi({
      route: checkSession(),
      setResponse: (responseBody) => {
        setAuthStore('session', responseBody);
        if (responseBody.data) {
          handleSessionResponse(responseBody.data, false);
        } else if (
          responseBody.isReady &&
          locationStore.location?.pathname === APP_PATH.root
        ) {
          // no session answer: leave the blank `/` for the public home
          navigate(APP_PATH.web);
        }
      },
      hideErrorAlert: options.auto,
    });
  };

  // at start, and again whenever the connection comes back (browser)
  createEffect(
    () => appStore.isOnline,
    (isOnline) => {
      if (isOnline) handleCheckSession({ auto: true });
    }
  );

  // the tabbars show under `.tabbar` (body: the document is the app root)
  createEffect(
    () => locationStore.ui.tabbar,
    (tabbar) => {
      document.body.classList.toggle('tabbar', tabbar);
    }
  );

  return (
    <>
      {/* defaults: a page's own title/description (SeoHead) replace them */}
      <Title>Octopus</Title>
      <Meta name='description' content={t('app.meta.description')} />
      {/* `ssr: false` routes: the server sends the bare document */}
      <CsrRouteGate>
        {/* root boundary: every page body (and its data effects) sits under one */}
        <Loading fallback={<SkeletonBasic />}>
          {props.children}
          <LoadingSlot
            parameter={authStore.session}
            skeleton={<></>}
            hideError={true}
          />
          {/* visitor-specific UI: only once live, never in the server HTML */}
          <Show when={hydrated() && !appStore.state.i18n.languageInit}>
            <AppLanguage
              value={appStore.state.i18n.language}
              onChange={setLocale}
            />
          </Show>
          <Show when={authStore.flow.showSignupModal}>
            <SignupController onClose={handleCloseSignupModal} />
          </Show>
          <Show when={appStore.state.loggedIn === true}>
            <TabbarTabletLeft />
            <TabbarMobileBottom />
          </Show>
        </Loading>
      </CsrRouteGate>
    </>
  );
};

export default function App() {
  return <Router>{(props) => <AppLayout>{props.children}</AppLayout>}</Router>;
}
