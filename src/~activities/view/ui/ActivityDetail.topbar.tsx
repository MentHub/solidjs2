import { LocationStore } from '@app/data/store/Location.store';
import { Topbar } from '@app/view/nav/Topbar';
import { t } from '@config/i18n';
import { Component, css, useParams } from '@config/solidjs';
import { screen } from '@config/style';
import { ActivityStore } from '~activities/data/store/Activity.store';
import { ActivityDetailActions } from '~activities/view/blocks/activitydetail/ActivityDetailActions';

export const ActivityDetailTopbar: Component = () => {
  const { locationStore, navigate } = LocationStore;
  const params = useParams<{ id: string }>();
  const { activityStore } = ActivityStore;
  const activity = () => activityStore.activity[params.id].data?.activity;

  return (
    <Topbar
      backButton={{
        onClick:
          locationStore.history.length === 1
            ? () => navigate('/activities')
            : undefined,
      }}
    >
      <b>{t('activities.detail.topbar.title')}</b>
      <r
        class={css({
          position: 'absolute',
          right: '0',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          height: '40px',
          [screen.mobile]: { right: '4px' },
        })}
      >
        <ActivityDetailActions
          activityId={params.id}
          title={activity()?.title || ''}
        />
      </r>
    </Topbar>
  );
};
