import { useStoreApi } from '@config/axios';
import { mergeSlot } from '@config/solidStore';
import { Component, css, Loading, Show } from '@config/solidjs';
import { getSuggestions } from '~sample/data/api/get';
import { SampleStore } from '~sample/data/store/Sample.store';
import { SampleActivityList } from '~sample/view/blocks/SampleActivityList';
import { SampleSkeleton } from '~sample/view/ui/SampleSkeleton';

const SAMPLE_POSTAL_CODE = 'L8N 3Y4';

export const SampleListPage: Component = () => {
  const { sampleStore, setSampleStore } = SampleStore;

  const suggestions = useStoreApi({
    key: () => SAMPLE_POSTAL_CODE,
    route: (postal_code) =>
      getSuggestions({ query: { page: 1, size: 20, postal_code } }),
    slot: () => sampleStore.suggestions,
    setResponse: (_, response) =>
      setSampleStore((s) => mergeSlot(s, 'suggestions', response)),
  });

  return (
    <samplelistpage
      class={css({
        display: 'block',
        maxWidth: '720px',
        margin: '0 auto',
        padding: '16px',
        h1: { margin: '0 0 16px', fontSize: '22px' },
      })}
    >
      <h1>Activities near {SAMPLE_POSTAL_CODE}</h1>
      <Loading fallback={<SampleSkeleton rows={5} />}>
        <Show
          when={suggestions()?.data}
          fallback={<p>{suggestions()?.message || 'No activities found'}</p>}
        >
          {(data) => <SampleActivityList activities={data().activities} />}
        </Show>
      </Loading>
    </samplelistpage>
  );
};
