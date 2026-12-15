import {
  Component,
  css,
  Loading,
  onBrowser,
} from '@config/solidjs';
import { screen } from '@config/style';
import { LoadingBar } from './Loading';

export const HybridModal: Component<{
  close?: () => void;
  title?: string;
  isHide?: boolean;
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
          display: props.isHide ? 'none' : 'flex',
          justifyContent: 'center',
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: 50,

          [screen.mobile]: {
            alignItems: 'stretch',
          },
          [screen.minTablet]: {
            alignItems: 'center',
          },

          hybridmodal: {
            display: 'flex',
            flexDirection: 'column',
            background: '#fff',
            transition: 'all 0.25s ease',
            position: 'relative',

            modalcontents: {
              display: 'block',
              overflowY: 'auto',
              flex: 1,
            },

            [screen.mobile]: {
              width: '100%',
              height:
                'calc(100% - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))',
              borderRadius: 0,
            },

            [screen.minTablet]: {
              width: '600px',
              maxHeight: '85vh',
              borderRadius: '12px',
              boxShadow: '0 4px 30px rgba(0,0,0,0.3)',

              modalcontents: {
                maxHeight: '85vh',

                '::-webkit-scrollbar': { width: '8px' },
                '::-webkit-scrollbar-thumb': {
                  backgroundColor: '#ccc',
                  borderRadius: '4px',
                },
                '::-webkit-scrollbar-track': {
                  backgroundColor: '#f5f5f5',
                },

                scrollbarWidth: 'thin',
                scrollbarColor: '#ccc #f5f5f5',
              },
            },
          },
        })}
        onClick={() => props.close?.()}
      >
        <hybridmodal onClick={(e) => e.stopPropagation()}>
          <modalcontents>{props.children}</modalcontents>
        </hybridmodal>
      </close>
    </Loading>
  );
};
