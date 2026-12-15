import { AppStore } from '@app/data/store/App.store';
import { AuthRequiredErrorScreen } from '@app/view/errorScreens/AuthRequiredErrorScreen';
import {
  ClientOnly,
  Component,
  Meta,
  ParentProps,
  Show,
} from '@config/solidjs';

/**
 * Login-only content: the content when logged in, else the login-required
 * screen. Its route must be `ssr: false` (pure CSR): login is only known in
 * the browser. `ClientOnly` keeps it out of the server HTML regardless.
 */
export const RouteWithLogin: Component<
  ParentProps<{ loggedIn: boolean | 'iam' }>
> = (props) => (
  <ClientOnly>
    <Meta name='robots' content='noindex' />
    <Show
      when={props.loggedIn === true}
      fallback={<AuthRequiredErrorScreen />}
    >
      {props.children}
    </Show>
  </ClientOnly>
);

/**
 * A login-only route component, on an `ssr: false` route:
 * `{ path: '/saved', ssr: false, component: withLogin(Page) }`.
 */
export const withLogin = <P extends object>(
  Page: Component<P>
): Component<P> => {
  const Wrapped: Component<P> = (props) => {
    const { appStore } = AppStore;
    return (
      <RouteWithLogin loggedIn={appStore.state.loggedIn}>
        <Page {...props} />
      </RouteWithLogin>
    );
  };
  // lazy() pages keep their preload (preloadAllRoutes)
  (Wrapped as { preload?: unknown }).preload = (
    Page as { preload?: unknown }
  ).preload;
  return Wrapped;
};
