import { AppStore } from '@app/data/store/App.store';
import { loginHandler } from '@app/utils/loginHandler';
import { Topbar } from '@app/view/nav/Topbar';
import { t } from '@config/i18n';
import { Component, Show, css } from '@config/solidjs';
import { headingSmallerTypography } from '~app/view/typography/headingSmaller';

export const ActivitiesTopbar: Component = () => {
  const { appStore } = AppStore;

  return (
    <Topbar>
      <b>{t('activities.topbar.title')}</b>

      <Show when={appStore.state.loggedIn !== true}>
        <e
          onClick={() => loginHandler()}
          class={css({
            position: 'absolute',
            top: '11px',
            right: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            ...headingSmallerTypography,
            fontSize: '14px',
            height: '28px !important',
            minWidth: '60px',
            padding: '0 20px',
            border: '1px solid #1f3c5c',
            borderRadius: '4px',
            background: '#1f3c5c',
            color: 'white',
            cursor: 'pointer',
            lineHeight: '1',
            '&:hover': { backgroundColor: 'white', color: '#1f3c5c' },
          })}
        >
          <span>{t('app.login_cta')}</span>
        </e>
      </Show>
    </Topbar>
  );
};
