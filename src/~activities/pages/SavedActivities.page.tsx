import { LocationStore } from '@app/data/store/Location.store';
import { Loading } from '@app/view/theme/Loading';
import { handleApi } from '@config/axios';
import { t } from '@config/i18n';
import { Component, createSignal, css, onBrowser, Show } from '@config/solidjs';
import { screen } from '@config/style';
import { getSavedActivities } from '~activities/data/api/get';
import { ActivityStore } from '~activities/data/store/Activity.store';
import { ProgramList } from '~activities/view/blocks/activities/ProgramList';
import { SavedActivitiesSearch } from '~activities/view/blocks/activities/SavedActivitiesSearch';
import { SavedActivitiesTopbar } from '~activities/view/ui/SavedActivities.topbar';

export const SavedActivitiesPage: Component = () => {
  const { activityStore, setActivityStore } = ActivityStore;
  const { showUi } = LocationStore;
  onBrowser(() => showUi('tabbar', true));

  const [query, setQuery] = createSignal('');

  // browser only, once live: a store write while the page renders throws
  // (REACTIVE_WRITE_IN_OWNED_SCOPE), and on a client navigation the page
  // is already live, so handleApi would write `isReady` at once
  onBrowser(() =>
    handleApi({
      route: getSavedActivities(),
      setResponse: (responseBody) => {
        setActivityStore('saved', responseBody);
      },
    })
  );

  const activities = () => activityStore.saved.data?.activities ?? [];

  const filteredActivities = () => {
    const term = query().trim().toLowerCase();
    if (!term) return activities();

    return activities().filter((activity) =>
      [
        activity.title,
        activity.details.venue,
        activity.details.age,
        activity.activity_type,
      ].some((value) => value.toLowerCase().includes(term))
    );
  };

  const emptyLabel = () =>
    query().trim()
      ? t('activities.saved.search.empty')
      : t('activities.saved.empty');

  return (
    <>
      <SavedActivitiesTopbar />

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
          <Show when={activities().length}>
            <SavedActivitiesSearch value={query()} onInput={setQuery} />
          </Show>

          <Loading
            parameter={activityStore.saved}
            isEmpty={activityStore.saved.data && !filteredActivities().length}
            emptyLabel={emptyLabel()}
          />

          <ProgramList activities={filteredActivities()} />
        </pagecontainer>
      </programspage>
    </>
  );
};
