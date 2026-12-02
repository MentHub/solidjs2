import { createEffect, createMemo, untrack } from 'solid-js';
import { handleApi, type RouteDef } from './handleApi';

type TResponse<T extends { res: any; req: any }> = TStoreResponse<{
  res: T['res'];
  req: undefined;
}>;

/**
 * SSR-ready read of an API endpoint into a store slot.
 *
 * - **Server**: the request runs inside an async memo, so SSR waits for it
 *   (under `<Loading>`) and serializes the answer into the page. The store is
 *   never written on the server, so module-scope stores stay request-safe.
 * - **Hydration**: the client adopts the server answer without re-requesting,
 *   then copies it into the store.
 * - **Client, slot not cached**: fetches; the read is pending until it lands.
 * - **Client, slot cached**: renders the cached slot immediately (no pending,
 *   no skeleton) and refreshes it in the background through `setResponse`.
 *
 * Read the returned accessor only inside JSX under a `<Loading>` boundary.
 *
 * @example
 * ```ts
 * const activity = useStoreApi({
 *   key: () => params.activityId!,
 *   route: (activityId) => getActivity({ params: { activityId } }),
 *   slot: (activityId) => sampleStore.activity[activityId],
 *   setResponse: (activityId, response) =>
 *     setSampleStore((s) => mergeSlot(s.activity, activityId, response)),
 * });
 * ```
 */
export const useStoreApi = <T extends { res: any; req: any }, K>(props: {
  /** Tracked input (route param, filter…). A change starts a new read. */
  key: () => K;
  route: (key: K) => RouteDef<T>;
  /** The store slot holding the response for `key`. */
  slot: (key: K) => TStoreResponse<T> | undefined;
  /** Merge `response` into the slot for `key`. Runs on the client only. */
  setResponse: (key: K, response: TResponse<T>) => void;
  hideErrorAlert?: boolean;
  /**
   * SSR: hold the first flush (including `<head>`) until this read lands, so
   * data-driven `<Title>`/`<Meta>` are in the initial HTML instead of
   * streaming in as patches. Use for the data a page's head depends on.
   */
  deferStream?: boolean;
}) => {
  // Must stay serializable (SSR → hydration): only the key and the response.
  const source = createMemo<
    { key: K; cached: true } | { key: K; response: TResponse<T> }
  >(
    () => {
      const key = props.key();
      // untracked: writing the slot later must not restart this read
      if (untrack(() => props.slot(key)?.dataUpdatedAt))
        return { key, cached: true };
      return handleApi({
        route: props.route(key),
        hideErrorAlert: props.hideErrorAlert,
      }).then((response) => ({ key, response }));
    },
    // read once: a stream can only be held at creation
    { deferStream: untrack(() => props.deferStream) }
  );

  // The apply phase never runs on the server.
  createEffect(source, (value) => {
    if ('response' in value) {
      props.setResponse(value.key, value.response);
    } else {
      handleApi({
        route: props.route(value.key),
        setResponse: (response) => props.setResponse(value.key, response),
        hideErrorAlert: props.hideErrorAlert,
      });
    }
  });

  return (): TStoreResponse<T> | undefined => {
    const key = props.key();
    const slot = props.slot(key);
    if (slot?.dataUpdatedAt) return slot;
    const value = source();
    return 'response' in value && value.key === key ? value.response : slot;
  };
};
