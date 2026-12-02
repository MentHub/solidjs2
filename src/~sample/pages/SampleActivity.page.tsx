import { useStoreApi } from '@config/axios';
import { t } from '@config/i18n';
import { mergeSlot } from '@config/solidStore';
import {
  Component,
  css,
  Loading,
  Meta,
  Show,
  Title,
  useParams,
} from '@config/solidjs';
import { getActivity } from '~sample/data/api/get';
import { SampleStore } from '~sample/data/store/Sample.store';
import { SampleActivityDetail } from '~sample/view/blocks/SampleActivityDetail';
import { SampleSkeleton } from '~sample/view/ui/SampleSkeleton';

export const SampleActivityPage: Component = () => {
  const params = useParams();
  const { sampleStore, setSampleStore } = SampleStore;

  // Visited before → cached slot renders at once and refreshes in background.
  // First visit → pending until the response lands (skeleton below).
  const activity = useStoreApi({
    key: () => params.activityId ?? '',
    route: (activityId) => getActivity({ params: { activityId } }),
    slot: (activityId) => sampleStore.activity[activityId],
    setResponse: (activityId, response) =>
      setSampleStore((s) => mergeSlot(s.activity, activityId, response)),
    // the page title comes from this response
    deferStream: true,
  });

  return (
    <sampleactivitypage
      class={css({
        display: 'block',
        maxWidth: '720px',
        margin: '0 auto',
        padding: '16px',
        '& > a': { display: 'inline-block', marginBottom: '16px' },
      })}
    >
      <a href='/sample/list'>← Back to list</a>
      {t('activities.detail.aria.details')}
      {/* `on` re-arms the skeleton for a new uncached id; a cached id is never pending */}
      <Loading on={params.activityId} fallback={<SampleSkeleton rows={3} />}>
        <Show
          when={activity()?.data}
          fallback={<p>{activity()?.message || 'Activity not found'}</p>}
        >
          {(data) => (
            <>
              <Title>{data().activity.title}</Title>
              <Meta name='description' content={data().activity.description} />
              <SampleActivityDetail activity={data().activity} />
            </>
          )}
        </Show>
      </Loading>
    </sampleactivitypage>
  );
};
