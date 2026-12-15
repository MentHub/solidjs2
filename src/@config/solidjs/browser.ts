import { isServer } from '@solidjs/web';
import {
  getOwner,
  onCleanup,
  onHydrationEnd,
  onSettled,
  runWithOwner,
} from 'solid-js';

// What runs where:
// - server and browser: component bodies, JSX, memos (they must agree, or
//   hydration breaks)
// - server only:        `if (isServer) …`
// - browser only:       `onBrowser(() => …)`: effects' second function,
//                       event handlers

let started = false;
let live = false;
const queue: (() => void)[] = [];

/**
 * Runs `fn` once in the browser, after the page is live: after hydration on
 * a server-rendered page, after mount on a client navigation. Never on the
 * server. Use it for anything the server must not do or must not render
 * differently from the first browser render: reading persisted preferences,
 * resetting forms, window listeners, pushing the location into a store.
 *
 * `fn` may write stores (it runs outside the component's scope) and may
 * return a cleanup, called when the component is disposed. Works in
 * components and at module scope (store modules).
 *
 * @example
 * onBrowser(() => {
 *   window.addEventListener('resize', onResize);
 *   return () => window.removeEventListener('resize', onResize);
 * });
 */
export const onBrowser = (fn: () => void | (() => void)) => {
  if (isServer) return;
  const owner = getOwner();
  let disposed = false;
  let cleanup: void | (() => void);
  if (owner)
    onCleanup(() => {
      disposed = true;
      if (typeof cleanup === 'function') cleanup();
    });
  const run = () => {
    if (!disposed) cleanup = runWithOwner(null, fn);
  };
  if (!live) queue.push(run);
  // Live, in a component: wait until it is on the page. `fn` itself runs
  // outside onSettled (which runs its callback in a tracked scope, where
  // `fn` could not create effects or roots, e.g. a lazily loaded store).
  else if (owner) onSettled(() => queueMicrotask(run));
  else queueMicrotask(run);
};

/**
 * Called once from the app's root component (after `hydrate()` has started,
 * which is when Solid can tell when hydration ends).
 */
export const startBrowser = () => {
  if (isServer || started) return;
  started = true;
  onHydrationEnd(() => {
    live = true;
    for (const fn of queue.splice(0)) fn();
  });
};

/** Browser and live (see {@link onBrowser}). */
export const isBrowserLive = () => live;
