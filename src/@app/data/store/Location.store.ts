import {
  createRoot,
  createStore,
  NavigateOptions,
  Navigator,
  onBrowser,
  reconcile,
} from '@config/solidjs';

type ShowPanel = '' | 'SidePanel';

/** Plain copy of the router location (what the app reads from it). */
export type StoredLocation = { pathname: string; search: string; hash: string };

type LocationStore = {
  location?: StoredLocation;
  history: string[];
  path: string[];
  ui: { showPanel: ShowPanel; tabbar: boolean };
};

let _navigateTo = (
  _to: string,
  _options?: Partial<NavigateOptions>
) => {
  // defined in initializeNavigate
};

export const LocationStore = createRoot(() => {
  const [store, setStore] = createStore<LocationStore>({
    history: [],
    path: [''],
    ui: { showPanel: '', tabbar: false },
  });

  const _initializeNavigate = (useNavigate: () => Navigator) => {
    _navigateTo = useNavigate();
  };
  // Browser: from App's location effect, with plain values
  const _setLocation = (location: StoredLocation) => {
    const to = location.pathname;
    if (to.length > 1 && to.endsWith('/')) {
      navigate(to.replace(/\/+$/, ''), { replace: true });
      return;
    }
    // in place: readers of unchanged parts (path segments, panel) stay put
    setStore((s) => {
      if (s.location) reconcile(location)(s.location);
      else s.location = location;
      reconcile(to.substring(1).split('/'))(s.path);
      s.history.unshift(to);
      s.ui.showPanel = '';
    });
  };
  const togglePanel = (panel: ShowPanel) => {
    setStore('ui', 'showPanel', panel !== store.ui.showPanel ? panel : '');
  };
  const showUi = (component: 'tabbar', show: boolean) => {
    setStore('ui', component, show);
  };

  onBrowser(() => {
    window.onbeforeunload = () => {
      // maintain scroll position on reload
      history.replaceState({ scrollY: window.scrollY }, '');
    };
  });

  const navigate = (
    to: string,
    options?: Partial<NavigateOptions>
  ) => {
    _navigateTo(to, options);
  };

  const goBack = (n: number) => {
    if (store.history.length > n) {
      const to = store.history[n];
      setStore((s) => {
        s.history.splice(0, n + 1);
      });
      _navigateTo(to);
    } else {
      setStore((s) => {
        s.history.splice(0);
      });
      _navigateTo('/');
    }
  };

  return {
    locationStore: store,
    navigate,
    goBack,
    togglePanel,
    showUi,
    _initializeNavigate,
    _setLocation,
  };
});
