import { AppStore } from '@app/data/store/App.store';
import { LocationStore } from '@app/data/store/Location.store';
import { Component, css, JSXElement } from '@config/solidjs';
import { fontScale } from '@font';
import { screen } from '@config/style';
import octopusBlueLogo from '~app/view/media/octopus-blue.svg';
import { ContainerWidth } from '../blocks/ContainerWidth';
import { Toptabs } from './Toptabs';

export const Topbar: Component<{
  backButton?: { onClick?: () => void };
  tabs?: JSXElement;
}> = (props) => {
  const { goBack, togglePanel, navigate } = LocationStore;
  const { appStore } = AppStore;

  return (
    <>
      <topbar
        class={css({
          position: 'fixed',
          zIndex: 11,
          top: 0,
          paddingTop: 'calc(env(safe-area-inset-top, 0px) + 0px)',
          left: 0,
          right: 0,
          background: '#fff',
          textAlign: 'center',
          div: {
            position: 'relative',
            padding: '5px',
            lineHeight: '40px',
            height: '50px',
            a: {
              display: 'inline-block',
              lineHeight: '36px',
              color: '#57565C',
              padding: '0 6px',
              margin: '0 6px',
              borderBottom: '2px solid #fff',
              '&.active': { color: '#0090E4', borderColor: '#0090E4' },
            },
            b: {
              fontSize: fontScale[400],
              lineHeight: '36px',
              color: '#57565C',
              float: 'left',
              width: 'calc(100% - 80px)',
            },
            dropdown: {
              cursor: 'pointer',
              position: 'relative',
              margin: '0 6px',
              padding: '0 12px',
              border: '0 solid #ccc',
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
                margin: '5px 0 0',
                padding: '0 12px',
                lineHeight: '40px',
                right: 0,
                listStyle: 'none',
                whiteSpace: 'nowrap',
                boxShadow: '0px 0px 5px rgba(127,127,127,0.5)',
                fontSize: fontScale[300],
                li: {
                  margin: 0,
                  a: { textAlign: 'left', display: 'block', minWidth: '100px' },
                  borderBottom: '1px solid #eee',
                  i: {
                    width: '20px',
                  },
                  '&:last-child': { border: 0 },
                },
              },
            },
          },
          leftbutton: {
            float: 'left',
            width: '40px',
            height: '40px',
            img: {
              float: 'left',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
            },
            i: {
              float: 'left',
              width: '25px',
              textAlign: 'center',
              lineHeight: '40px',
              fontSize: fontScale[300],
            },
          },
          [screen.minTablet]: {
            toptabs: { display: 'none' },
          },
        })}
      >
        <ContainerWidth notLoggedin={appStore.state.loggedIn !== true}>
          <div>
            <leftbutton
              class='click'
              onClick={() => {
                if (props.backButton) {
                  if (props.backButton.onClick) props.backButton.onClick();
                  else goBack(1);
                } else if (appStore.state.loggedIn !== true) {
                  navigate('/app');
                } else {
                  togglePanel('SidePanel');
                }
              }}
            >
              {props.backButton ? (
                <i class='fa fa-arrow-left' />
              ) : appStore.state.loggedIn === true ? (
                <img src={appStore.state.user?.pic['40']} />
              ) : (
                <img
                  src={octopusBlueLogo}
                  alt='Menthub'
                  class={css({
                    borderRadius: '0',
                    width: 'auto',
                    objectFit: 'contain',
                  })}
                />
              )}
            </leftbutton>
            {props.children}
          </div>
        </ContainerWidth>
        {props.tabs && <Toptabs spread={true}>{props.tabs}</Toptabs>}
      </topbar>
    </>
  );
};
