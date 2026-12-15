import { getUnicodeSubset, isAppLocale, TAppLocale } from '@app/locale';
import { appDimensions, AppDimensions } from '@app/utils/appDimensions';
import { getLanguage } from '@app/utils/getLanguage';
import { setLanguage } from '@config/i18n';
import { browserTimezone, initIntl } from '@config/intl';
import {
  createEffect,
  createRoot,
  createStore,
  onBrowser,
  reconcile,
} from '@config/solidjs';
import { TRealtimeResource } from '@schema/resources/app/realtime.resource';
import { TOneToOneCallResource } from '@schema/resources/call/one_to_one_call.resource';
import {
  initialAppState,
  readAppState,
  storeAppState,
  TAppState,
} from './AppState';

type AppStore = {
  size: AppDimensions;
  isOnline: boolean;
  permissions: {
    mic: boolean;
    camera: boolean;
  };
  features: {
    screenShare: boolean;
  };
  state: TAppState;
  realtime: TRealtimeResource;
  calls: Record<string, TOneToOneCallResource>;
  pwa: { installed: boolean; installPrompt?: Event & { prompt: () => void } };
};

// The server and the hydrating browser see these values; everything that
// depends on the visitor or the device is filled in by `onBrowser` below.
export const AppStore = createRoot(() => {
  const [store, setStore] = createStore<AppStore>({
    size: appDimensions(),
    isOnline: true,
    permissions: {
      mic: false,
      camera: false,
    },
    features: {
      screenShare: false,
    },
    state: initialAppState,
    realtime: { call: [], time: {} },
    calls: {},
    pwa: { installed: false },
  });

  // in place: a new array would re-render every reader of the subset list
  const setSubset = (ln: TAppLocale) =>
    setStore((s) => {
      const subset = s.state.i18n.subset;
      subset.splice(0, subset.length, ...getUnicodeSubset(ln).reverse());
    });

  const setLocale = (ln: TAppLocale) => {
    setStore('state', 'i18n', 'language', ln);
    setStore('state', 'i18n', 'languageInit', true);
    setSubset(ln);
    void setLanguage(ln);
  };

  // formatted dates follow the store's language and timezone (browser; the
  // server formats with the request's, see @config/intl)
  initIntl({
    locale: () => store.state.i18n.language,
    timeZone: () => store.state.i18n.timezone,
  });

  onBrowser(() => {
    // persisted state: login, user, language, timezone
    const persisted = readAppState();
    // merged in place: unchanged values keep their identity, so only what
    // differs from the server render re-renders
    setStore((s) => {
      reconcile(persisted)(s.state);
    });

    // The page may be a CDN copy rendered for someone else. Language on
    // screen: an explicit `?l=` (a shared link: this visit only, it is not
    // the visitor's choice, `languageInit` stays), else the visitor's saved
    // choice, else the browser's preferred languages. The store (and so
    // localStorage) always holds the language on screen.
    const urlLanguage = new URLSearchParams(location.search).get('l');
    const ln = (
      isAppLocale(urlLanguage)
        ? urlLanguage
        : persisted.i18n.languageInit
        ? persisted.i18n.language
        : getLanguage(navigator.languages.join(','))
    ) as TAppLocale;
    setStore('state', 'i18n', 'language', ln);
    setSubset(ln);
    // also the first load in CSR (the language was unknown until now)
    void setLanguage(ln);

    // the server rendered in the CDN's guess (cf-timezone): a logged-in
    // user's timezone comes with the session, a visitor's from the device
    if (persisted.loggedIn === false)
      setStore('state', 'i18n', 'timezone', browserTimezone());

    // persist from now on (not before: the initial state would overwrite
    // the saved one)
    createRoot(() =>
      createEffect(
        () => JSON.stringify(store.state),
        (json) => storeAppState(JSON.parse(json))
      )
    );

    setStore('isOnline', navigator.onLine);
    setStore('size', appDimensions());
    setStore(
      'features',
      'screenShare',
      !!navigator.mediaDevices?.getDisplayMedia
    );
    setStore(
      'pwa',
      'installed',
      (navigator as any)['standalone'] ||
        window.matchMedia('(display-mode: standalone)').matches
    );

    window.ononline = () => setStore('isOnline', true);
    window.onoffline = () => setStore('isOnline', false);
    window.onresize = () => setStore('size', appDimensions());
    window.addEventListener('beforeinstallprompt', (e) => {
      // Prevents the default mini-infobar or install dialog from appearing on mobile
      e.preventDefault();
      // Save the event because you'll need to trigger it later.
      setStore('pwa', 'installPrompt', e as AppStore['pwa']['installPrompt']);
    });
    window.addEventListener('appinstalled', () => {
      setStore('pwa', { installed: true, installPrompt: undefined });
    });
    window
      .matchMedia('(display-mode: standalone)')
      .addEventListener('change', (e) => {
        setStore('pwa', 'installed', e.matches || store.pwa.installed);
      });
  });

  return { appStore: store, setAppStore: setStore, setLocale };
});
