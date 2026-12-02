import { createRouter, css, isServer, Loading, Title } from '@config/solidjs';

const HomePage = () => (
  <home
    class={css({
      display: 'block',
      padding: '16px',
      fontSize: '1.2em',
      fontWeight: 'bold',
      a: { display: 'block', marginTop: '8px' },
    })}
  >
    This is home
    <a href='/sample/list'>Sample list</a>
  </home>
);

const routeModules = {
  sample: () => import('~sample/SampleRoutes'),
  nearme: () => import('~nearme/NearmeRoutes'),
};

type PreloadableRoute = {
  component?: { preload?: () => Promise<unknown> };
  children?: unknown;
};

const preloadRoutes = (routes: readonly PreloadableRoute[]): Promise<unknown> =>
  Promise.all(
    routes.map((route) =>
      Promise.all([
        route.component?.preload?.(),
        Array.isArray(route.children) && preloadRoutes(route.children),
      ])
    )
  );

/**
 * Loads every domain router and its lazy pages. On the server it runs at
 * startup: a cold module load is async, and the stream would flush <head>
 * before a page's `deferStream` data (title/meta) has even started loading.
 */
export const preloadAllRoutes = () =>
  Promise.all(
    Object.values(routeModules).map((load) =>
      load().then((mod) => preloadRoutes(mod.default))
    )
  );

if (isServer) void preloadAllRoutes();

// Stateless and shared by every request; hooks (useParams…) carry the session.
const Router = createRouter({
  routes: [
    { path: '/', component: HomePage },
    { path: '/sample', children: routeModules.sample },
    { path: '/near-me', children: routeModules.nearme },
  ],
});

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Solid App</Title>
          {/* root boundary: every page body (and its data effects) sits under one */}
          <Loading>{props.children}</Loading>
        </>
      )}
    </Router>
  );
}
