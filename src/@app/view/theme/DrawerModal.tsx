import {
  Component,
  css,
  Loading,
  onBrowser,
} from '@config/solidjs';
import { screen } from '@config/style';
import { LoadingBar } from './Loading';

export const DrawerModal: Component<{
  close: () => void;
  title?: string;
  width?: string;
  closeOnOutsideClick?: boolean;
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
          justifyContent: 'center',
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1200,
          [screen.mobile]: { alignItems: 'flex-end' },
          [screen.minTablet]: { alignItems: 'center' },
          modal: {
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
              borderRadius: '20px 20px 0 0',
              boxShadow: '0 -4px 20px rgba(0,0,0,0.2)',
              width: '100%',
              margin: 0,
              paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0px)',
              modalcontents: { maxHeight: '85vh' },
            },
            [screen.minTablet]: {
              borderRadius: '12px',
              boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
              width: props.width ?? '500px',
              margin: 'auto',
              modalcontents: {
                maxHeight: '90vh',
                borderRadius: '12px',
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
        })}
        onClick={() => {
          if (props.closeOnOutsideClick !== false) props.close();
        }}
      >
        <modal onClick={(e) => e.stopPropagation()}>
          {props.title && <h>{props.title}</h>}
          <modalcontents
            class={css({
              doublecolumn: {
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '16px',
                margin: '16px 0',
                '.form-field': { margin: 0 },
              },
              '.form-field': {
                display: 'block',
                margin: '16px 0',
                fontSize: '15px',
                label: {
                  fontSize: '14px',
                  color: '#212121',
                  fontWeight: '500',
                },
                inputphone: {
                  color: '#606060',
                  background: '#F7FBFF7A',
                  width: '100%',
                  border: '1px solid #004B8C7A',
                  borderRadius: '4px',
                  outline: 'none',
                  '&:focus-within': {
                    outline: '1px solid #27e',
                    borderColor: '#27e',
                  },
                  '& > input': {
                    margin: 0,
                    border: 0,
                    background: 'transparent',
                    '&:focus': { outline: 0 },
                  },
                },
                '& > input, & > select, & > textarea': {
                  margin: '3px 0 1px',
                  padding: '2px 8px',
                  display: 'block',
                  color: '#606060',
                  background: '#F7FBFF7A',
                  width: '100%',
                  border: '1px solid #004B8C7A',
                  borderRadius: '4px',
                  outline: 'none',
                  '&:focus': { outline: '1px solid #27e', borderColor: '#27e' },
                },
                input: { height: '36px' },
                select: { paddingLeft: '4px', height: '36px' },
                checkoption: {
                  background: '#F7FBFF7A',
                  border: '1px solid #004B8C7A',
                  borderRadius: '4px',
                },
                error: { fontSize: '13px', color: '#c44' },
              },
            })}
          >
            {props.children}
          </modalcontents>
        </modal>
      </close>
    </Loading>
  );
};
