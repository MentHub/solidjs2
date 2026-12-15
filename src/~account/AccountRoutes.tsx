import { LocationStore } from '@app/data/store/Location.store';
import { withLogin } from '@app/view/auth/RouteWithLogin';
import { ContainerApp } from '@app/view/blocks/ContainerApp';
import { NotFoundErrorScreen } from '@app/view/errorScreens/NotFoundErrorScreen';
import { Sidepanel } from '@app/view/nav/Sidepanel';
import { Component, defineRoutes, lazy, onBrowser } from '@config/solidjs';

const AccountLayout: Component = (props) => {
  const { showUi } = LocationStore;
  onBrowser(() => showUi('tabbar', true));

  return (
    <ContainerApp>
      <Sidepanel />
      <contents>{props.children}</contents>
    </ContainerApp>
  );
};

export default defineRoutes([
  {
    path: '/',
    ssr: false,
    component: withLogin(AccountLayout),
    children: [
      {
        path: '/',
        component: lazy(() => import('~account/pages/Settings.page'), {
          export: 'SettingsPage',
        }),
      },
      { path: '/*', component: NotFoundErrorScreen },
    ],
  },
]);
