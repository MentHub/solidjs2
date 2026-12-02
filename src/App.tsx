import { createRouter, css, Loading, Title } from '@config/solidjs';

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

// Stateless and shared by every request; hooks (useParams…) carry the session.
const Router = createRouter({
  routes: [
    { path: '/', component: HomePage },
    { path: '/sample', children: () => import('~sample/SampleRoutes') },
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
