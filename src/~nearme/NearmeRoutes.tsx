import { defineRoutes, lazy } from '@config/solidjs';

export default defineRoutes([
  {
    path: '/:countrySlug/:regionSlug/:citySlug/:articleId',
    component: lazy(() => import('~nearme/pages/NearmeArticle.page'), {
      export: 'NearmeArticlePage',
    }),
  },
]);
