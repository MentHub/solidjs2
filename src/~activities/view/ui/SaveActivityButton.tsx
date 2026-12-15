import { AppStore } from '@app/data/store/App.store';
import { loginHandler } from '@app/utils/loginHandler';
import { handleApi } from '@config/axios';
import { t } from '@config/i18n';
import { Component, createSignal, css, Show } from '@config/solidjs';
import { TActivityScheduleSavedSchema } from '@schema/resources/activity/schedule-saved.resource';
import { unSaveActivity } from '~activities/data/api/delete';
import { saveActivity } from '~activities/data/api/post';
import { ActivityStore } from '~activities/data/store/Activity.store';

const savedActivityId = (activity: TActivityScheduleSavedSchema) =>
  `${activity.location_id}-${activity.activity_schedule_id}`;

export const SaveActivityButton: Component<{
  activityId: string;
  class?: string;
  label?: string;
}> = (props) => {
  const { appStore } = AppStore;
  const { activityStore, setActivityStore } = ActivityStore;
  const [isLoading, setIsLoading] = createSignal(false);

  const isSaved = () =>
    !!activityStore.saved.data?.activities.some(
      (activity) => savedActivityId(activity) === props.activityId
    );

  const isButtonDisabled = () => !!props.label && isSaved();

  const save = () => {
    const activityId = props.activityId;
    setIsLoading(true);
    handleApi({
      route: saveActivity({ params: { activityId } }),
      setResponse: (responseBody) => {
        setActivityStore('not_form', 'save', activityId, responseBody);
        if (responseBody.isReady) setIsLoading(false);
        if (responseBody.data) {
          const activity = responseBody.data.activity;
          setActivityStore((s) => {
            const list = s.saved.data?.activities;
            if (!list) {
              s.saved.data = { activities: [activity] };
              return;
            }
            const index = list.findIndex(
              (a) => savedActivityId(a) === activityId
            );
            if (index !== -1) list.splice(index, 1);
            list.push(activity);
          });
        }
      },
    });
  };

  const unSave = () => {
    const activityId = props.activityId;
    setIsLoading(true);
    handleApi({
      route: unSaveActivity({ params: { activityId } }),
      setResponse: (responseBody) => {
        setActivityStore('not_form', 'unsave', activityId, responseBody);
        if (responseBody.isReady) setIsLoading(false);
        if (responseBody.isReady && !responseBody.isResponseError) {
          setActivityStore((s) => {
            const list = s.saved.data?.activities;
            if (!list) return;
            for (let i = list.length - 1; i >= 0; i--) {
              if (savedActivityId(list[i]) === activityId) {
                list.splice(i, 1);
              }
            }
          });
        }
      },
    });
  };

  const handleClick = (event: MouseEvent) => {
    event.stopPropagation();
    if (isButtonDisabled() || isLoading()) return;
    if (appStore.state.loggedIn !== true) {
      loginHandler();
      return;
    }
    if (isSaved()) unSave();
    else save();
  };

  return (
    <button
      type='button'
      disabled={isButtonDisabled()}
      aria-pressed={(isSaved()) ? 'true' : 'false'}
      title={
        props.label
          ? isSaved()
            ? t('activities.detail.saved')
            : props.label
          : isSaved()
          ? t('activities.saved.remove')
          : t('activities.detail.save')
      }
      style={
        props.label
          ? undefined
          : {
              color:
                appStore.state.loggedIn === true && isSaved()
                  ? '#1e3a5f'
                  : '#57565C',
            }
      }
      class={[
        css({
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...(props.label ? { padding: '7px 14px' } : {}),
          cursor: 'pointer',
          '&:disabled': {
            background: '#c7ccd4',
            color: '#6b7280',
            cursor: 'default',
          },
        }),
        props.class,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={handleClick}
    >
      <Show
        when={props.label}
        fallback={
          <i
            class={
              isLoading()
                ? 'fas fa-spin fa-spinner'
                : appStore.state.loggedIn === true && isSaved()
                ? 'fas fa-bookmark'
                : 'far fa-bookmark'
            }
            aria-hidden='true'
          />
        }
      >
        {isSaved() ? t('activities.detail.saved') : props.label}
      </Show>
    </button>
  );
};
