export {
  Base,
  Head,
  Link,
  Meta,
  Script,
  Style,
  Stylesheet,
  Title,
} from '@solidjs/meta';
export {
  createRouter,
  useLocation,
  useNavigate,
  useParams,
  useRouteMatches,
  useSearchParams,
} from '@solidjs/router';
export type {
  Location,
  NavigateOptions,
  Navigator,
  RouteDefinition,
} from '@solidjs/router';
export {
  Dynamic,
  getRequestEvent,
  httpHeader,
  httpStatus,
  HydrationScript,
  isServer,
  Portal,
} from '@solidjs/web';
export type { JSX } from '@solidjs/web';
export {
  children,
  createContext,
  createEffect,
  createMemo,
  createRoot,
  createSignal,
  createUniqueId,
  Errored,
  For,
  isHydrating,
  lazy,
  Loading,
  Match,
  merge,
  omit,
  onCleanup,
  onSettled,
  runWithOwner,
  Show,
  Switch,
  untrack,
  useContext,
  type Accessor,
  type ParentProps,
  type Setter,
} from 'solid-js';
// `Component` includes `children` (AGENTS.md §4.2)
export type { ParentComponent as Component } from 'solid-js';

// stores: server-safe (writes are skipped on the server)
export { reconcile, snapshot } from 'solid-js';
export {
  createStore,
  mergeSlot,
  storePath,
  type SetStoreFunction,
} from './createStore';
export { setStorePath } from './setStorePath';
export {
  validateRequestOrSetStoreError,
  zodValidationErrors,
} from './validateAndSetStore';
export { v4 as uuid } from 'uuid';
export { isBrowserLive, onBrowser, startBrowser } from './browser';
export {
  ClientOnly,
  CsrRouteGate,
  defineRoutes,
} from './clientOnly';
export type { AppRouteDefinition } from './clientOnly';
export { css, injectStyle } from './css';
export { Redirect } from './Redirect';
export { setSignalPath } from './setSignalPath';
export { absoluteUrl, siteOrigin } from './siteUrl';
export { useHydrated } from './useHydrated';
export { useNavigateWithQuery } from './useNavigateWithQuery';
/** Solid 1 name for `JSX.Element`. */
export type JSXElement = import('@solidjs/web').JSX.Element;
