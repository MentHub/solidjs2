import { isBrowserLive, onBrowser } from '@config/solidjs/browser';
import {
  createEffect,
  createProjection,
  createSignal,
  refresh,
  snapshot,
  untrack,
} from 'solid-js';
import { handleApi, type RouteDef } from './handleApi';

type TResponse<T extends { res: any; req: any }> = TStoreResponse<{
  res: T['res'];
  req: undefined;
}>;

/**
 * What the projection holds: the response, flagged when served from cache,
 * or a not-ready placeholder until the browser fetches (`ssr` off).
 */
type Answer<T extends { res: any; req: any }> = TResponse<T> & {
  fromCache?: boolean;
  browserOnly?: boolean;
};

/** The serializable part of a slot (no `reFetch`, no internal flags). */
const plain = <R extends TStoreResponse<any>>(slot: R): R => {
  const {
    reFetch: _reFetch,
    fromCache: _fromCache,
    browserOnly: _browserOnly,
    ...rest
  } = snapshot(slot) as R & { fromCache?: boolean; browserOnly?: boolean };
  return structuredClone(rest) as R;
};

/** Identity of a read value: equal values (even fresh objects) match. */
const sameKey = (key: unknown) =>
  typeof key === 'string' ? key : JSON.stringify(key);

/**
 * SSR-ready read of an API endpoint, cached in a store slot.
 *
 * Written like `createEffect(read, apply)`: `read` tracks what the data
 * depends on (route params, filters…) and returns it; every other function
 * receives that value. A change starts a new read. `read` may return an
 * object (`() => ({ id: params.id, lang: language() })`); values are
 * compared by content, so it must be JSON-serializable.
 *
 * The page renders from one derived store (a projection) and nothing else:
 * every answer is reconciled into it by `id`, so unchanged records keep
 * their identity (no list rebuilds, no double renders) on a refetch or a
 * key change.
 *
 * - **Server** (`ssr: true`): the projection fetches, the server waits for
 *   the answer before sending anything, and the answer is serialized into
 *   the page. The store slot is not written on the server, so module-scope
 *   stores stay request-safe.
 * - **Hydration** (`ssr: true`): the projection adopts the server answer
 *   without re-requesting; the answer is then copied into the slot.
 * - **`ssr` off**: the server and the hydrating browser render a not-ready
 *   response (`isReady: false`: show a skeleton); the browser fetches once
 *   the page is live, then it behaves like a client visit below.
 * - **Client, nothing cached**: fetches; reads are pending until it lands
 *   (give the page its own `<Loading on={key}>`, see AGENTS.md §3.3).
 * - **Client, cached**: renders the cached answer at once, then refreshes
 *   it in the background (stale content stays on screen; the response reads
 *   `isReady: false` meanwhile, so `Loading` shows its bar).
 *
 * The slot is a cache only: each answer is copied into it through
 * `setResponse` (other views may read it), and `readCache` is read once per
 * key, never while this page shows it.
 *
 * @example
 * ```ts
 * const activity = createHandleApiResource(() => params.id, {
 *   route: (id) => getActivity({ params: { activityId: id } }),
 *   readCache: (id) => activityStore.activity[id],
 *   setResponse: (id, response) => setActivityStore('activity', id, response),
 *   ssr: true,
 * });
 * // JSX: activity().data?.activity.title
 * ```
 */
export const createHandleApiResource = <T extends { res: any; req: any }, K>(
  /** Tracked: returns what the data depends on. A change starts a new read. */
  read: () => K,
  props: {
    route: (key: K) => RouteDef<T>;
    /** The cached response for `key` (a store slot), if any. */
    readCache: (key: K) => TStoreResponse<T> | undefined;
    /** Copy `response` into the cache for `key`. Runs in the browser only. */
    setResponse: (key: K, response: TResponse<T>) => void;
    hideErrorAlert?: boolean;
    /**
     * `true`: the data is part of the server-rendered page. The server loads
     * it and waits for it before sending the first bytes, so data-driven
     * `<Title>`/`<Meta>` are in the initial `<head>` and a 404/301 can still
     * set the status. Use for the data a page's head, status or search
     * engines depend on.
     *
     * `false` (default): loaded only in the browser, once the page is live.
     * The server renders the not-ready state (a skeleton).
     */
    ssr?: boolean;
  }
) => {
  // Keys whose cached answer was shown and whose fresh answer is now asked
  // for. Written by the effect only: the projection's function must stay
  // pure (Solid may run it more than once for one answer).
  const refreshing = new Set<string>();
  let shownKey: string | undefined;
  // read once: a stream can only be held at creation
  const ssr = untrack(() => props.ssr) === true;

  // `ssr` off on a server-rendered page: the server and the hydrating
  // browser render a not-ready placeholder for the first key. Once live, its
  // answer is fetched here, outside the projection, and handed in as a plain
  // value: an async read would hold the mounted page (and every write made
  // as it goes live) with nothing pending on screen. Later keys (client
  // navigations) take the normal path.
  const firstKey = sameKey(untrack(read));
  let usesFirst = !ssr && !isBrowserLive();
  const [firstAnswer, setFirstAnswer] = createSignal<Answer<T>>();
  if (usesFirst)
    onBrowser(() => {
      void handleApi({
        route: props.route(untrack(read)),
        hideErrorAlert: props.hideErrorAlert,
      }).then((answer) => setFirstAnswer(() => answer as Answer<T>));
    });

  const data = createProjection<Answer<T>>(
    () => {
      const key = read();
      if (usesFirst && sameKey(key) === firstKey)
        return (
          firstAnswer() ?? ({ isReady: false, browserOnly: true } as Answer<T>)
        );
      // All cache reads untracked (including the copy): the cache is written
      // from this projection, and reading it back would re-run it for its
      // own answer.
      const cached = untrack(() => {
        const slot = props.readCache(key);
        return slot?.dataUpdatedAt ? plain(slot) : undefined;
      });
      if (cached && !refreshing.has(sameKey(key)))
        return { ...cached, fromCache: true } as Answer<T>;
      return handleApi({
        route: props.route(key),
        hideErrorAlert: props.hideErrorAlert,
      }) as Promise<Answer<T>>;
    },
    null,
    { key: 'id', deferStream: ssr }
  );

  // A fresh answer for the shown key (Retry, or the refresh of a cached
  // answer): until it lands the response reads as not ready while keeping its
  // data, so `Loading` shows its bar over the content, as with `handleApi`
  const [reloading, setReloading] = createSignal(false);
  const reload = () => {
    setReloading(true);
    // next tick: started together, the pending fetch would hold the
    // not-ready state off screen until the answer lands
    setTimeout(() => refresh(data));
  };
  // Retry (ErrorCard)
  const reFetch = () => {
    usesFirst = false;
    refreshing.add(sameKey(untrack(read)));
    reload();
  };
  const response = new Proxy(data, {
    get: (target, key) => {
      if (key === 'reFetch') return reFetch;
      if (key === 'isReady' && reloading()) return false;
      return target[key as keyof typeof target];
    },
  });

  // Browser, after each answer.
  createEffect(
    () => ({
      key: read(),
      updatedAt: data.updatedAt,
      fromCache: data.fromCache === true,
      browserOnly: data.browserOnly === true,
    }),
    ({ key, fromCache, browserOnly }) => {
      setReloading(false);
      // the placeholder before a browser-only fetch: nothing to cache
      if (browserOnly) return;
      const id = sameKey(key);
      // the first key's answer came through `firstAnswer`; from now on every
      // key (that one too, when shown again) takes the normal path
      if (id !== firstKey) usesFirst = false;
      if (id !== shownKey) {
        // a new key: its cached answer may be shown (and refreshed) again
        refreshing.clear();
        shownKey = id;
      }
      if (fromCache) {
        // shown from the cache: ask for a fresh answer in the background
        // (the cached one stays on screen, under the bar, until it lands)
        if (!refreshing.has(id)) {
          refreshing.add(id);
          reload();
        }
        return;
      }
      // a fresh answer: keep the cache in step (one way)
      props.setResponse(key, plain(data));
    }
  );

  return (): TStoreResponse<T> => response;
};
