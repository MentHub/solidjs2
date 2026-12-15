import { createRoot, createStore } from '@config/solidjs';
import { TActivitySearchActivitySearch } from '@schema/activity';

type NearmeStore = {
  activities: Record<string, TStoreResponse<TActivitySearchActivitySearch>>;
};

export const NearmeStore = createRoot(() => {
  const [store, setStore] = createStore<NearmeStore>({
    activities: {},
  });

  return { nearmeStore: store, setNearmeStore: setStore };
});
