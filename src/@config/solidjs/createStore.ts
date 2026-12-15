import {
  storePath,
  type PathSetter,
  type StorePathRange,
} from '@solidjs/signals';
import { isServer } from '@solidjs/web';
import { createStore as solidCreateStore, type Store } from 'solid-js';

type W<T> = Exclude<T, null | undefined | number | string | boolean>;
type KeyOf<T> = keyof T;
/** A key, several keys, or for arrays a filter / index range. */
type Part<T, K extends KeyOf<T>> =
  | K
  | readonly K[]
  | (T extends readonly unknown[]
      ? ((item: T[number], index: number) => boolean) | StorePathRange
      : never);

/**
 * The store setter. Takes either form, mixed freely:
 * - Solid 2 draft: `setStore((s) => { s.user.name = 'Ada'; })`
 * - Solid 1 path: `setStore('user', 'name', 'Ada')`, `setStore('list', 0, { done: true })`
 *   (objects merge at the end of the path, a function receives the previous
 *   value, `storePath.DELETE` removes a key)
 */
export type SetStoreFunction<T> = {
  (draft: (state: T) => void | T): void;
  <K1 extends KeyOf<W<T>>>(
    k1: Part<W<T>, K1>,
    value: PathSetter<W<T>[K1]>
  ): void;
  <K1 extends KeyOf<W<T>>, K2 extends KeyOf<W<W<T>[K1]>>>(
    k1: Part<W<T>, K1>,
    k2: Part<W<W<T>[K1]>, K2>,
    value: PathSetter<W<W<T>[K1]>[K2]>
  ): void;
  <
    K1 extends KeyOf<W<T>>,
    K2 extends KeyOf<W<W<T>[K1]>>,
    K3 extends KeyOf<W<W<W<T>[K1]>[K2]>>,
  >(
    k1: Part<W<T>, K1>,
    k2: Part<W<W<T>[K1]>, K2>,
    k3: Part<W<W<W<T>[K1]>[K2]>, K3>,
    value: PathSetter<W<W<W<T>[K1]>[K2]>[K3]>
  ): void;
  <
    K1 extends KeyOf<W<T>>,
    K2 extends KeyOf<W<W<T>[K1]>>,
    K3 extends KeyOf<W<W<W<T>[K1]>[K2]>>,
    K4 extends KeyOf<W<W<W<W<T>[K1]>[K2]>[K3]>>,
  >(
    k1: Part<W<T>, K1>,
    k2: Part<W<W<T>[K1]>, K2>,
    k3: Part<W<W<W<T>[K1]>[K2]>, K3>,
    k4: Part<W<W<W<W<T>[K1]>[K2]>[K3]>, K4>,
    value: PathSetter<W<W<W<W<T>[K1]>[K2]>[K3]>[K4]>
  ): void;
  <
    K1 extends KeyOf<W<T>>,
    K2 extends KeyOf<W<W<T>[K1]>>,
    K3 extends KeyOf<W<W<W<T>[K1]>[K2]>>,
    K4 extends KeyOf<W<W<W<W<T>[K1]>[K2]>[K3]>>,
    K5 extends KeyOf<W<W<W<W<W<T>[K1]>[K2]>[K3]>[K4]>>,
  >(
    k1: Part<W<T>, K1>,
    k2: Part<W<W<T>[K1]>, K2>,
    k3: Part<W<W<W<T>[K1]>[K2]>, K3>,
    k4: Part<W<W<W<W<T>[K1]>[K2]>[K3]>, K4>,
    k5: Part<W<W<W<W<W<T>[K1]>[K2]>[K3]>[K4]>, K5>,
    value: PathSetter<W<W<W<W<W<T>[K1]>[K2]>[K3]>[K4]>[K5]>
  ): void;
  /** deeper paths: untyped */
  (...path: [...(string | number)[], unknown]): void;
};

/**
 * `createStore` for app stores.
 *
 * - The setter takes Solid 2 drafts and Solid 1 paths (see
 *   {@link SetStoreFunction}).
 * - On the server the setter is a silent no-op. Store modules live at module
 *   scope, and one server instance renders every request: a write there would
 *   grow the store across requests and could render one visitor's data for
 *   another. The server only reads a store's initial value; data reaches SSR
 *   through `createHandleApiResource`, and browser-only writes go in
 *   `onBrowser`.
 */
export const createStore = <T extends object>(
  initialValue: T
): [get: Store<T>, set: SetStoreFunction<T>] => {
  const [store, setStore] = solidCreateStore<T>(initialValue as never);
  if (isServer) return [store, () => {}];

  const set = (...args: unknown[]) => {
    if (args.length === 1 && typeof args[0] === 'function') {
      setStore(args[0] as never);
    } else {
      setStore((storePath as (...a: unknown[]) => (state: T) => void)(...args));
    }
  };
  return [store, set as SetStoreFunction<T>];
};

export { storePath };


/**
 * Inside a store draft, shallow-merge `value` into `target[key]` (created if
 * missing). Fields `value` does not carry are kept — the 1.x path-setter
 * merge, e.g. old `data` stays visible while a refresh is in flight.
 *
 * @example
 * setActivityStore((s) => mergeSlot(s.activity, activityId, response));
 */
export const mergeSlot = <T extends object, K extends keyof T>(
  target: T,
  key: K,
  value: Partial<NonNullable<T[K]>>
) => {
  const slot = target[key];
  if (slot) Object.assign(slot, value);
  else target[key] = { ...value } as T[K];
};
