import {
  createEffect,
  createRoot,
  createStore,
  onBrowser,
  reconcile,
} from '@config/solidjs';
import {
  TActivityActivityGetActivity,
  TActivityActivityListSavedActivities,
  TActivityActivitySaveActivity,
  TActivityActivityUnsaveActivity,
  TActivityPostalCheckPostalCode,
  TActivitySearchActivitySearch,
  TActivitySearchActivitySuggestions,
} from '@schema/activity';
import {
  initialActivityState,
  readActivityState,
  storeActivityState,
  TActivityState,
} from './ActivitiesState';

type ActivityStore = {
  state: TActivityState;
  suggestions: TStoreResponse<TActivitySearchActivitySuggestions>;
  activity: Record<string, TStoreResponse<TActivityActivityGetActivity>>;
  saved: TStoreResponse<TActivityActivityListSavedActivities>;
  form: {
    search: TStoreResponse<TActivitySearchActivitySearch>;
    postalCheck: TStoreResponse<TActivityPostalCheckPostalCode>;
  };
  not_form: {
    save: Record<string, TStoreResponse<TActivityActivitySaveActivity>>;
    unsave: Record<string, TStoreResponse<TActivityActivityUnsaveActivity>>;
  };
};

export const ActivityStore = createRoot(() => {
  const [store, setStore] = createStore<ActivityStore>({
    state: initialActivityState,
    form: {
      search: {},
      postalCheck: {},
    },
    suggestions: {},
    activity: {},
    saved: {},
    not_form: {
      save: {},
      unsave: {},
    },
  });

  // persisted filters: loaded once live (the server and the hydrating
  // browser render the defaults), then saved on every change
  onBrowser(() => {
    // merged in place (only what differs from the defaults re-renders)
    const persisted = readActivityState();
    setStore((s) => {
      reconcile(persisted)(s.state);
    });
    createRoot(() =>
      createEffect(
        () => JSON.stringify(store.state),
        (json) => storeActivityState(JSON.parse(json))
      )
    );
  });

  return { activityStore: store, setActivityStore: setStore };
});
