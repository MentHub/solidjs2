import { APP_PATH } from '@app/const/appPath';
import { AppStore } from '@app/data/store/App.store';
import { LocationStore } from '@app/data/store/Location.store';
import { logoutHandler } from '@app/utils/apiHandler/logoutHandler';
import { t } from '@config/i18n';
import { Component, createSignal, css, useLocation } from '@config/solidjs';
import { fontScale } from '@font';
import { screen } from '@config/style';
import { Link } from '../theme/Link';

export const TabbarTabletLeft: Component = () => {
  const { navigate } = LocationStore;
  // the router's path, not LocationStore's copy (written by an effect after
  // each navigation): the tabs and their links update in the same render
  const location = useLocation();
  const path = () => location.pathname.split('/').filter(Boolean);
  const { appStore } = AppStore;
  const [dropdownOpen, setDropdownOpen] = createSignal(false);

  return (
    <tabbar-tablet-left
      class={css({
        display: 'none',
        [screen.minTablet]: {
          '.tabbar &': { display: 'block' },
        },
        position: 'fixed',
        top: 0,
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 50px)',
        bottom: 0,
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        left: 0,
        zIndex: 10,
        width: '72px',
        background: '#fff',
        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
        links: {
          display: 'block',
          overflow: 'hidden',
          background: '#fff',
          a: {
            display: 'block',
            padding: '12px 0',
            fontSize: fontScale[100],
            color: '#737c85',
            textAlign: 'center',
            i: {
              display: 'block',
              fontSize: fontScale[500],
              marginBottom: '6px',
            },
            '&.active': {
              color: '#0c273f',
              fontWeight: 'bold',
              background: '#12385920',
            },
          },
        },
        dropdown: {
          cursor: 'pointer',
          textAlign: 'center',
          position: 'fixed',
          padding: '7px 0',
          bottom: 0,
          marginBottom: 'env(safe-area-inset-bottom, 0px)',
          left: 0,
          width: '72px',
          '& > i': {
            background: '#12385920',
            padding: '12px',
            borderRadius: '8px',
          },
          modalclose: {
            cursor: 'default',
            position: 'fixed',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          },
          ul: {
            position: 'absolute',
            background: '#fff',
            left: '64px',
            bottom: '6px',
            listStyle: 'none',
            whiteSpace: 'nowrap',
            boxShadow: '0px 0px 5px rgba(127,127,127,0.5)',
            padding: 0,
            margin: 0,
            borderRadius: '2px',
            width: '180px',
            li: {
              margin: 0,
              padding: '0 18px',
              lineHeight: '40px',
              borderBottom: '1px solid #eee',
              a: {
                textAlign: 'left',
                display: 'block',
                minWidth: '100px',
                textDecoration: 'none',
                color: '#666',
                fontSize: '13px',
                '&.signout': { color: '#e7000b' },
              },
              i: {
                width: '22px',
              },
              '&:last-child': { border: 0 },
            },
          },
        },
        prompt: {
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 'env(safe-area-inset-bottom, 0px)',
          opacity: 0.75,
          fontSize: fontScale[300],
          textAlign: 'center',
          lineHeight: '30px',
          '&.offline': {
            background: '#d5c24d',
            color: '#3b3304',
          },
        },
      })}
    >
      {!appStore.isOnline && (
        <prompt class='offline'>{t('app.tabbar.offline')}</prompt>
      )}

      <links>
        <Link href='/activities' class={{ active: path()[0] === 'activities' }}>
          <i class='fa fa-calendar-alt' />
          Activities
        </Link>
      </links>
      <dropdown
        tabindex='0'
        class='left click'
        onClick={() => setDropdownOpen((state) => !state)}
      >
        <i class='fa fa-cog' />
        <modalclose style={{ display: dropdownOpen() ? 'block' : 'none' }} />
        <ul style={{ display: dropdownOpen() ? 'block' : 'none' }}>
          <li>
            <Link href='/account'>
              <i class='fa fa-cog' /> Settings
            </Link>
          </li>
          <li>
            <a
              class='signout'
              onClick={() => {
                logoutHandler();
                navigate(APP_PATH.web);
              }}
            >
              <i class='fa fa-sign-out-alt' /> Sign out
            </a>
          </li>
        </ul>
      </dropdown>
    </tabbar-tablet-left>
  );
};
