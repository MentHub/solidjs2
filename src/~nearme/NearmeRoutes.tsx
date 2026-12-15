import { LocationStore } from '@app/data/store/Location.store';
import { NotFoundErrorScreen } from '@app/view/errorScreens/NotFoundErrorScreen';
import { Component, defineRoutes, lazy, onBrowser } from '@config/solidjs';
import { SiteFrame } from '~app/view/theme/SiteFrame';

const NearmeLayout: Component = (props) => {
  const { showUi } = LocationStore;
  onBrowser(() => showUi('tabbar', false));

  return <SiteFrame>{props.children}</SiteFrame>;
};

export default defineRoutes([
  {
    path: '/',
    component: NearmeLayout,
    children: [
      {
        path: '/',
        component: lazy(() => import('~nearme/pages/Cities.page'), {
          export: 'CitiesPage',
        }),
      },
      {
        path: '/:countrySlug/:regionSlug/:citySlug/:articleId',
        component: lazy(() => import('~nearme/pages/NearmeArticle.page'), {
          export: 'NearmeArticlePage',
        }),
      },
      {
        path: '/:countrySlug/:regionSlug/:citySlug',
        component: lazy(() => import('~nearme/pages/NearmeCity.page'), {
          export: 'NearmeCityPage',
        }),
      },
      { path: '/*', component: NotFoundErrorScreen },
    ],
  },
]);
