import { LocationStore } from '@app/data/store/Location.store';
import { debounce } from '@app/utils/debounce';
import { Loading } from '@app/view/theme/Loading';
import { handleApi } from '@config/axios';
import { t } from '@config/i18n';
import { localIsoDateString } from '@config/intl';
import {
  Component,
  createEffect,
  css,
  onBrowser,
  onCleanup,
  snapshot,
  useLocation,
  validateRequestOrSetStoreError,
} from '@config/solidjs';
import { screen } from '@config/style';
import { ZActivitySearchActivitySearch } from '@schema/activity';
import { getActivitySuggestions } from '~activities/data/api/get';
import { activitySearch } from '~activities/data/api/post';
import { ActivityStore } from '~activities/data/store/Activity.store';
import { ActivityFilterPanel } from '~activities/view/blocks/activities/ActivityFilterPanel';
import { ProgramList } from '~activities/view/blocks/activities/ProgramList';
import { ActivitiesTopbar } from '~activities/view/ui/Activities.topbar';

export const ActivitiesPage: Component = () => {
  const { activityStore, setActivityStore } = ActivityStore;
  const { showUi } = LocationStore;

  const location = useLocation();

  const searchForm = {
    reset: () => {
      setActivityStore('form', 'search', {
        isRequestError: false,
        isReady: true,
        request: {
          body: { fixed: snapshot(activityStore.state.fixed), filters: {} },
        },
      });
    },
    validate: () => {
      return validateRequestOrSetStoreError(
        setActivityStore,
        ['form', 'search'],
        activityStore.form.search.request,
        ZActivitySearchActivitySearch.req
      );
    },
    submit: () => {
      const request = snapshot(searchForm.validate());
      if (!request) return;

      request.body.filters.start_date = localIsoDateString(Date.now());

      handleApi({
        route: activitySearch(request),
        setResponse: (responseBody) => {
          setActivityStore('form', 'search', responseBody);
          if (responseBody.data && responseBody.data.activities.length === 0) {
            handleGetSuggestions();
          }
        },
      });
    },
  };

  const handleGetSuggestions = () => {
    handleApi({
      route: getActivitySuggestions(),
      setResponse: (responseBody) => {
        setActivityStore('suggestions', responseBody);
      },
    });
  };

  // browser only: the server renders the empty form, the browser fills it
  // in (saved filters, `?q=`) once the page is live, then searches
  onBrowser(() => {
    showUi('tabbar', true);
    if (!activityStore.form.search.request) searchForm.reset();

    const queryParam = new URLSearchParams(location.search).get('q');
    if (queryParam && !activityStore.form.search.request?.body.filters.query) {
      setActivityStore(
        'form',
        'search',
        'request',
        'body',
        'filters',
        'query',
        queryParam
      );
    }
  });

  const debouncedSearch = debounce(() => searchForm.submit());

  // the search inputs as one value: serializing reads (tracks) every field,
  // so any change (postal code, distance, a filter) is a new value and
  // searches again; '' while nothing is set
  const searchInputs = () => {
    const fixed = activityStore.form.search.request?.body.fixed;
    const filters = activityStore.form.search.request?.body.filters;
    const hasInput =
      Object.keys(fixed || {}).length + Object.keys(filters || {}).length > 0;
    return hasInput ? JSON.stringify({ fixed, filters }) : '';
  };

  createEffect(searchInputs, (inputs) => {
    if (inputs) debouncedSearch();
  });

  onCleanup(() => debouncedSearch.cancel());

  const activities = () =>
    activityStore.form.search.data?.activities ??
    activityStore.suggestions.data?.activities ??
    [];

  return (
    <>
      <ActivitiesTopbar />

      <programspage>
        <pagecontainer
          class={css({
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            [screen.mobile]: {
              padding: '8px',
            },
          })}
        >
          <ActivityFilterPanel />

          <Loading
            parameter={activityStore.form.search}
            isEmpty={!activities().length}
            emptyLabel={t('activities.empty.default')}
          />

          <ProgramList activities={activities()} />
        </pagecontainer>
      </programspage>
    </>
  );
};
