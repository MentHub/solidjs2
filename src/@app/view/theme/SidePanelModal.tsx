import {
  Component,
  css,
  Loading,
  onBrowser,
} from '@config/solidjs';
import { screen } from '@config/style';
import { LoadingBar } from './Loading';

export const SidePanelModal: Component<{
  close: () => void;
  title?: string;
}> = (props) => {
  // lock page scroll while open (browser only)
  onBrowser(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => (document.body.style.overflow = originalOverflow);
  });

  return (
    <Loading fallback={<LoadingBar />}>
      <close
        class={css({
          position: 'fixed',
          inset: 0,
          display: 'flex',
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: 30,
          [screen.mobile]: {
            alignItems: 'flex-end',
            justifyContent: 'center',
          },
          [screen.minTablet]: {
            alignItems: 'stretch',
            justifyContent: 'flex-end',
          },
          sidepanelmodal: {
            display: 'block',
            background: '#fff',
            transition: 'all 0.3s ease',
            h: {
              margin: '20px 20px 4px',
              display: 'block',
              fontSize: '16px',
              fontWeight: '500',
            },
            modalcontents: {
              display: 'block',
              overflowY: 'auto',
            },
            [screen.mobile]: {
              animation: 'sidePanelModalMobileIn 0.24s ease-out',
              borderRadius: '20px 20px 0 0',
              boxShadow: '0 -4px 20px rgba(0,0,0,0.2)',
              width: '100%',
              margin: 0,
              modalcontents: { maxHeight: '70vh' },
            },
            [screen.minTablet]: {
              animation: 'sidePanelModalDesktopIn 0.24s ease-out',
              boxShadow: '-4px 0 30px rgba(0,0,0,0.3)',
              width: '500px',
              maxWidth: '100vw',
              height: '100vh',
              margin: 0,
              modalcontents: {
                height: '100%',
                maxHeight: '100vh',
                borderRadius: '12px 0 0 12px',
                '::-webkit-scrollbar': { width: '8px' },
                '::-webkit-scrollbar-thumb': {
                  backgroundColor: '#ccc',
                  borderRadius: '4px',
                },
                '::-webkit-scrollbar-track': {
                  backgroundColor: '#f5f5f5',
                  borderRadius: '4px',
                },
                scrollbarWidth: 'thin',
                scrollbarColor: '#ccc #f5f5f5',
              },
            },
          },
          '@keyframes sidePanelModalMobileIn': {
            from: { transform: 'translateY(100%)' },
            to: { transform: 'translateY(0)' },
          },
          '@keyframes sidePanelModalDesktopIn': {
            from: { transform: 'translateX(100%)' },
            to: { transform: 'translateX(0)' },
          },
        })}
        onClick={props.close}
      >
        <sidepanelmodal onClick={(e) => e.stopPropagation()}>
          {props.title && <h>{props.title}</h>}
          <modalcontents>{props.children}</modalcontents>
        </sidepanelmodal>
      </close>
    </Loading>
  );
};
