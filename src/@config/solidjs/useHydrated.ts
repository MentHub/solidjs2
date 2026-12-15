import { createSignal } from 'solid-js';
import { isBrowserLive, onBrowser } from './browser';

/**
 * `false` on the server and while the page hydrates, `true` once it is live
 * in the browser (see `onBrowser`), and at once for components created
 * after that, e.g. on a client navigation.
 *
 * Gate browser-only content behind it: the server and the hydrating client
 * render the same fallback, so hydration matches, then the client swaps in
 * the real content. Store modules' `onBrowser` work (persisted login,
 * language) has run by the time it turns `true`.
 */
export const useHydrated = (): (() => boolean) => {
  const live = isBrowserLive();
  const [hydrated, setHydrated] = createSignal(live);
  if (!live) onBrowser(() => void setHydrated(true));
  return hydrated;
};
