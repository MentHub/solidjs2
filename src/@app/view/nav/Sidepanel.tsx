import { APP_PATH } from '@app/const/appPath';
import { AppStore } from '@app/data/store/App.store';
import { LocationStore } from '@app/data/store/Location.store';
import { logoutHandler } from '@app/utils/apiHandler/logoutHandler';
import coverImage from '@app/view/assets/sidenemu-cover.jpg';
import { Card } from '@app/view/theme/Card';
import { Link } from '@app/view/theme/Link';
import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';

export const Sidepanel: Component = () => {
  const { navigate, togglePanel, locationStore } = LocationStore;
  const { appStore } = AppStore;

  return (
    <Card
      tag='panel'
      id='sidepanel'
      class={css({
        padding: 0,
        margin: '0',
        '&.show': { display: 'block' },
        user: {
          display: 'block',
          paddingBottom: '12px',
          marginBottom: '12px',
          borderBottom: '1px solid #E5E7EB',
          cover: {
            background: `url(${coverImage})`,
            width: '100%',
            height: '54px',
            position: 'relative',
            display: 'block',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            [screen.minTablet]: { borderRadius: '4px 4px 0 0' },
            img: {
              width: '80px',
              height: '80px',
              position: 'absolute',
              borderRadius: '80px',
              top: '18px',
              left: '13px',
              border: '3px solid #fff',
              backgroundColor: 'white',
            },
          },
          mydetails: {
            display: 'block',
            padding: '4px 13px',
            marginLeft: '93px',
            fontFamily: 'Arial, sans-serif',
            fontWeight: 'bold',
            fontStyle: 'normal',
            lineHeight: 1.9,
            name: {
              display: 'block',
              color: '#1e3a5f',
              fontSize: '14px',
            },
          },
        },
        linksarea: {
          display: 'block',
          fontWeight: 400,
          fontStyle: 'normal',
          paddingBottom: '12px',
          a: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            color: '#374151',
            textDecoration: 'none',
            fontSize: '14px',
            borderRadius: '6px',
            '&.active': {
              background: '#eef2ff',
              color: '#1e3a5f',
              fontWeight: 600,
            },
            '&:hover': { background: '#f3f4f6' },
            i: { width: '18px', textAlign: 'center' },
            '&.signout': { color: '#e7000b' },
          },
        },
        [screen.mobile]: {
          display:
            locationStore.ui.showPanel === 'SidePanel' ? 'block' : 'none',
          position: 'fixed',
          left: 0,
          width: '80%',
          maxWidth: '320px',
          top: 'env(safe-area-inset-top, 0px)',
          bottom: 'env(safe-area-inset-bottom, 0px)',
          zIndex: 20,
          overflow: 'auto',
        },
        [screen.minTablet]: {
          float: 'left',
          position: 'sticky',
          top: '75px',
          width: '250px',
          close: { display: 'none' },
          '.mobile': { display: 'none' },
          user: { display: 'block' },
        },
      })}
    >
      <user>
        <cover>
          <img src={appStore.state.user?.pic[120]} />
        </cover>

        <mydetails>
          <name>{appStore.state.user?.name}</name>
        </mydetails>
      </user>

      <linksarea>
        <Link href='/app'>
          <i class='fa fa-home' />
          Octopus
        </Link>
        <Link href='/activities'>
          <i class='fa fa-skiing' />
          Find Activity
        </Link>
        <Link href='/activities/saved'>
          <i class='fa fa-bookmark' />
          Saved Activities
        </Link>
        <a
          href={APP_PATH.web}
          class='signout'
          onClick={(event) => {
            event.preventDefault();
            logoutHandler();
            navigate(APP_PATH.web);
            togglePanel('');
          }}
        >
          <i class='fa fa-sign-out-alt' aria-hidden='true' />
          Sign out
        </a>
      </linksarea>

      <close
        onClick={() => togglePanel('')}
        class={css({
          position: 'fixed',
          width: '20%',
          minWidth: 'calc(100% - 320px)',
          right: 0,
          top: 0,
          height: '100vh',
          zIndex: 20,
          background: 'rgba(0,0,0,.65)',
        })}
      />
    </Card>
  );
};
