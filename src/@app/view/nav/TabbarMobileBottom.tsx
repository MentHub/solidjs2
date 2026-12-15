import { AppStore } from '@app/data/store/App.store';
import { t } from '@config/i18n';
import { Component, css, useLocation } from '@config/solidjs';
import { fontScale } from '@font';
import { screen } from '@config/style';
import { Link } from '../theme/Link';

export const TabbarMobileBottom: Component = () => {
  // the router's path, not LocationStore's copy (written by an effect after
  // each navigation): the tabs and their links update in the same render
  const location = useLocation();
  const path = () => location.pathname.split('/').filter(Boolean);
  const { appStore } = AppStore;

  return (
    <tabbar-mobile-bottom
      class={css({
        display: 'none',
        [screen.mobile]: {
          '.tabbar &': { display: 'block' },
        },
        position: 'fixed',
        zIndex: 10,
        bottom: 0,
        left: 0,
        right: 0,
        links: {
          display: 'block',
          overflow: 'hidden',
          background: '#fff',
          borderTop: '1px solid #DBDBDB',
          padding: '11px 0 9px',
          paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 9px)',
          a: {
            float: 'left',
            width: '33.33%',
            lineHeight: '11px',
            fontSize: fontScale[150],
            color: '#57565C',
            textAlign: 'center',
            i: {
              display: 'block',
              fontSize: fontScale[550],
              lineHeight: '22px',
              marginBottom: '6px',
            },
            '&.active': { color: '#0090E4' },
          },
        },
        prompt: {
          position: 'absolute',
          height: '30px',
          top: '-30px',
          width: '100%',
          e: {
            display: 'block',
            background: '#007bff',
            color: '#fff',
            border: '0',
            width: '100%',
            padding: '0',
            lineHeight: '30px',
            textAlign: 'center',
          },
          '&.offline': {
            textAlign: 'center',
            lineHeight: '30px',
            background: '#d5c24dcc',
            color: '#3b3304',
          },
        },
      })}
    >
      {!appStore.isOnline && (
        <prompt class='offline'>{t('app.tabbar.offline')}</prompt>
      )}

      <links>
        <Link
          href='/activities'
          class={{
            active: path()[0] === 'activities' && !path()[1],
          }}
        >
          <i class='fa fa-skiing' />
          Find Activities
        </Link>
        <Link
          href='/activities/saved'
          class={{
            active: path()[0] === 'activities' && path()[1] === 'saved',
          }}
        >
          <i class='fa fa-bookmark' />
          Saved Activities
        </Link>
        <Link href='/account' class={{ active: path()[0] === 'account' }}>
          <i class='fa fa-cog' />
          Settings
        </Link>
      </links>
    </tabbar-mobile-bottom>
  );
};
