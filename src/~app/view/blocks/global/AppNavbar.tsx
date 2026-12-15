import { APP_PATH } from '@app/const/appPath';
import { AppStore } from '@app/data/store/App.store';
import { LocationStore } from '@app/data/store/Location.store';
import { deviceInfo } from '@app/utils/deviceInfo';
import { loginHandler } from '@app/utils/loginHandler';
import { t } from '@config/i18n';
import { Component, Show, createSignal, css } from '@config/solidjs';
import { screen } from '@config/style';
import octopusBlueLogo from '~app/view/media/octopus-blue.svg';
import { headingSmallerTypography } from '~app/view/typography/headingSmaller';
import { DownloadAppDrawer } from './DownloadAppDrawer';

const PLAY_STORE_URL = import.meta.env.VITE_PLAY_STORE_URL as string;

export const AppNavbar: Component = () => {
  const { navigate } = LocationStore;
  const { appStore } = AppStore;
  const [showDownloadDrawer, setShowDownloadDrawer] = createSignal(false);

  const handleDownload = () => {
    switch (deviceInfo.os) {
      case 'ios':
        // No App Store build yet: show the PWA install guide instead.
        setShowDownloadDrawer(true);
        return;
      case 'android':
      case 'other':
        window.open(PLAY_STORE_URL, '_blank', 'noopener');
        return;
    }
  };

  return (
    <>
      <nav
        class={css({
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 11,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'white',
          padding: '1rem 4rem',
          paddingTop: 'calc(env(safe-area-inset-top, 0px) + 1rem)',
          [screen.tablet]: { paddingLeft: '2rem', paddingRight: '2rem' },
          [screen.mobile]: {
            padding: '0.75rem 1rem',
            paddingTop: 'calc(env(safe-area-inset-top, 0px) + 0.75rem)',
            flexWrap: 'nowrap',
            gap: '0.5rem',
          },
        })}
      >
        <logo
          class={css({
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            flexShrink: 0,
          })}
          onClick={() => navigate('/')}
        >
          <img
            src={octopusBlueLogo}
            alt={t('app.menthub')}
            class={css({
              height: '4.5rem',
              width: 'auto',
              maxWidth: '18rem',
              [screen.mobile]: {
                height: '3rem',
                maxWidth: '12rem',
              },
            })}
          />
        </logo>

        <div
          class={css({
            display: 'flex',
            gap: '1rem',
            flexShrink: 0,
            [screen.mobile]: { gap: '0.5rem' },
          })}
        >
          {(__CAPACITOR__ || appStore.pwa.installed) &&
            appStore.state.loggedIn !== true && (
              <button
                onClick={() => loginHandler()}
                class={css({
                  ...headingSmallerTypography,
                  fontSize: '20px',
                  padding: '0.4rem 2rem',
                  border: '1px solid #1f3c5c',
                  borderRadius: '4px',
                  background: 'white',
                  color: '#1f3c5c',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: '#2a4d7a',
                    color: 'white',
                  },
                  [screen.mobile]: {
                    padding: '0.2rem 0.8rem',
                    fontSize: '14px',
                  },
                })}
              >
                {t('app.login_cta')}
              </button>
            )}
          {!__CAPACITOR__ && !appStore.pwa.installed && (
            <button
              type='button'
              onClick={handleDownload}
              class={css({
                ...headingSmallerTypography,
                display: 'inline-block',
                fontSize: '20px',
                padding: '0.4rem 2rem',
                border: '1px solid #1f3c5c',
                borderRadius: '4px',
                background: 'white',
                color: '#1f3c5c',
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: '#2a4d7a',
                  color: 'white',
                },
                [screen.mobile]: {
                  padding: '0.2rem 0.8rem',
                  fontSize: '14px',
                },
              })}
            >
              {t('app.download')}
            </button>
          )}
          <button
            onClick={() => navigate(APP_PATH.userHome)}
            class={css({
              ...headingSmallerTypography,
              fontSize: '20px',
              padding: '0.4rem 2rem',
              border: '1px solid #1f3c5c',
              borderRadius: '4px',
              background: '#1f3c5c',
              color: 'white',
              cursor: 'pointer',
              '&:hover': {
                backgroundColor: 'white',
                color: '#1f3c5c',
              },
              [screen.mobile]: {
                padding: '0.2rem 0.8rem',
                fontSize: '14px',
              },
            })}
          >
            {t('app.events')}
          </button>
        </div>
      </nav>

      <Show when={showDownloadDrawer()}>
        <DownloadAppDrawer close={() => setShowDownloadDrawer(false)} />
      </Show>
    </>
  );
};
