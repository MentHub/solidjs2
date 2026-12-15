import { shareLink } from '@app/utils/shareLink';
import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import { SaveActivityButton } from '~activities/view/ui/SaveActivityButton';

export const ActivityDetailActions: Component<{
  activityId: string;
  title: string;
}> = (props) => {
  return (
    <actionbtns
      class={css({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      })}
    >
      <SaveActivityButton
        activityId={props.activityId}
        class={css({
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '0',
          background: 'transparent',
          color: '#12233f',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '17px',
          cursor: 'pointer',
          '&:hover': { background: '#f7f9fc' },
          '&:focus-visible': {
            outline: '3px solid #2d5fb4',
            outlineOffset: '2px',
          },
          [screen.mobile]: {
            width: '36px',
            height: '36px',
            fontSize: '15px',
          },
        })}
      />
      <button
        type='button'
        aria-label={t('activities.detail.share')}
        title={t('activities.detail.share')}
        class={css({
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '0',
          background: 'transparent',
          color: '#12233f',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '17px',
          cursor: 'pointer',
          '&:hover': { background: '#f7f9fc' },
          '&:focus-visible': {
            outline: '3px solid #2d5fb4',
            outlineOffset: '2px',
          },
          [screen.mobile]: {
            width: '36px',
            height: '36px',
            fontSize: '15px',
          },
        })}
        onClick={() =>
          shareLink({
            title: props.title,
            text: props.title,
            path: `${import.meta.env.VITE_APP_URL}/activities/${
              props.activityId
            }`,
          })
        }
      >
        <i class='fa fa-share-alt' />
      </button>
    </actionbtns>
  );
};
