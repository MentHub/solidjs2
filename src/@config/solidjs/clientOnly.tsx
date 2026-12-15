import {
  defineRoutes as defineRouterRoutes,
  useRouteMatches,
  type RouteDefinition,
} from '@solidjs/router';
import { httpHeader, isServer, type JSX } from '@solidjs/web';
import { Show, untrack } from 'solid-js';
import { useHydrated } from './useHydrated';

/**
 * Browser-only content inside a server-rendered page: the server and the
 * hydrating browser render `fallback`, the browser swaps in the children
 * once live. For a whole page use the route's `ssr: false` instead.
 */
export const ClientOnly = (props: {
  fallback?: JSX.Element;
  children?: JSX.Element;
}) => {
  const hydrated = useHydrated();
  return (
    <Show when={hydrated()} fallback={props.fallback}>
      {props.children}
    </Show>
  );
};

/** A route; `ssr: false` makes it (and every route under it) pure CSR. */
export type AppRouteDefinition = Omit<RouteDefinition, 'children'> & {
  /**
   * Default `true`. `false`: the server sends the bare document only (no
   * app, no layout, no page); the browser renders everything. See
   * {@link CsrRouteGate}.
   */
  ssr?: boolean;
  /** app routes, or a table already built by `defineRoutes` */
  children?: readonly AppRouteDefinition[] | RouteDefinition['children'];
};

const applySsr = (routes: readonly AppRouteDefinition[]): RouteDefinition[] =>
  routes.map(({ ssr, children, ...route }) => ({
    ...route,
    // read by CsrRouteGate through the matched routes
    info: ssr === false ? { ...route.info, ssr: false } : route.info,
    children: Array.isArray(children)
      ? applySsr(children as readonly AppRouteDefinition[])
      : (children as RouteDefinition['children']),
  }));

/**
 * The router's `defineRoutes`, plus `ssr: false` per route (pure CSR pages:
 * login-only pages, search pages).
 */
export const defineRoutes = (routes: readonly AppRouteDefinition[]) =>
  defineRouterRoutes(applySsr(routes));

/**
 * Wraps the whole app inside the router. When the URL matches an
 * `ssr: false` route, the server renders nothing inside it (the document
 * only, cacheable since it is the same for everyone) and the browser
 * renders the app once live. Otherwise it is transparent. After the first
 * page, client navigations always render (no remount when switching between
 * SSR and CSR routes).
 */
export const CsrRouteGate = (props: { children?: JSX.Element }) => {
  const matches = useRouteMatches();
  const hydrated = useHydrated();
  const csr = () => matches().some((match) => match.route.info?.ssr === false);
  if (isServer && untrack(csr))
    httpHeader('Cache-Control', 'public, max-age=300, s-maxage=86400');
  return <Show when={hydrated() || !csr()}>{props.children}</Show>;
};
