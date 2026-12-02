import { createStore } from '@config/solidStore';
import { createRoot } from '@config/solidjs';
import type {
  TActivityActivityGetActivity,
  TActivitySearchActivitySuggestions,
} from '@schema/activity';

type SampleStore = {
  suggestions: TStoreResponse<TActivitySearchActivitySuggestions>;
  activity: Record<string, TStoreResponse<TActivityActivityGetActivity>>;
};

// Module scope is request-safe here: the store is a client-side cache only.
// Server renders read API data through `useStoreApi`'s async memo and never
// write this store, so it stays empty on the server for every request.
export const SampleStore = createRoot(() => {
  const [store, setStore] = createStore<SampleStore>({
    suggestions: {},
    activity: {},
  });

  return { sampleStore: store, setSampleStore: setStore };
});
