import { AppStore } from '@app/data/store/App.store';
import { withLogin } from '@app/view/auth/RouteWithLogin';
import { ContainerApp } from '@app/view/blocks/ContainerApp';
import { NotFoundErrorScreen } from '@app/view/errorScreens/NotFoundErrorScreen';
import { Sidepanel } from '@app/view/nav/Sidepanel';
import { handleApi } from '@config/axios';
import {
  Component,
  createEffect,
  defineRoutes,
  lazy,
  Show,
} from '@config/solidjs';
import { getSavedActivities } from '~activities/data/api/get';
import { ActivityStore } from '~activities/data/store/Activity.store';

const ActivitiesLayout: Component = (props) => {
  const { appStore } = AppStore;
  const { activityStore, setActivityStore } = ActivityStore;

  // saved activities mark the save buttons: loaded once logged in (browser)
  createEffect(
    () =>
      appStore.state.loggedIn === true &&
      activityStore.saved.isReady === undefined,
    (load) => {
      if (load)
        handleApi({
          route: getSavedActivities(),
          setResponse: (responseBody) => {
            setActivityStore('saved', responseBody);
          },
        });
    }
  );

  return (
    <ContainerApp
      notLoggedin={appStore.state.loggedIn !== true}
      hideSidepanel={appStore.state.loggedIn !== true}
    >
      <Show when={appStore.state.loggedIn === true}>
        <Sidepanel />
      </Show>
      <contents>{props.children}</contents>
    </ContainerApp>
  );
};

export default defineRoutes([
  {
    path: '/',
    component: ActivitiesLayout,
    children: [
      {
        path: '/',
        ssr: false,
        component: lazy(() => import('~activities/pages/Activities.page'), {
          export: 'ActivitiesPage',
        }),
      },
      {
        path: '/saved',
        ssr: false,
        component: withLogin(
          lazy(() => import('~activities/pages/SavedActivities.page'), {
            export: 'SavedActivitiesPage',
          })
        ),
      },
      {
        path: '/:id',
        component: lazy(() => import('~activities/pages/ActivityDetail.page'), {
          export: 'ActivityDetailPage',
        }),
      },
      { path: '/*', component: NotFoundErrorScreen },
    ],
  },
]);
