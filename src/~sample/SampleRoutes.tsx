import { defineRoutes, lazy } from '@config/solidjs';

export default defineRoutes([
  {
    path: '/list',
    component: lazy(() => import('~sample/pages/SampleList.page'), {
      export: 'SampleListPage',
    }),
  },
  {
    path: '/activity/:activityId',
    component: lazy(() => import('~sample/pages/SampleActivity.page'), {
      export: 'SampleActivityPage',
    }),
  },
]);
