import { LocationStore } from '@app/data/store/Location.store';
import { NotFoundErrorScreen } from '@app/view/errorScreens/NotFoundErrorScreen';
import { Component, defineRoutes, lazy, onBrowser } from '@config/solidjs';
import { SiteFrame } from '~app/view/theme/SiteFrame';

const AppLayout: Component = (props) => {
  const { showUi } = LocationStore;
  onBrowser(() => showUi('tabbar', false));

  return <SiteFrame>{props.children}</SiteFrame>;
};

export default defineRoutes([
  {
    path: '/',
    component: AppLayout,
    children: [
      {
        path: '/',
        component: lazy(() => import('~app/pages/Home.page'), {
          export: 'HomePage',
        }),
      },
      { path: '/*', component: NotFoundErrorScreen },
    ],
  },
]);
