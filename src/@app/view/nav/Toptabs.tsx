import { Component, css } from '@config/solidjs';
import { fontScale } from '@font';

export const Toptabs: Component<{ spread?: boolean }> = (props) => {
  return (
    <toptabs
      class={css({
        background: '#fff',
        display: 'flex',
        height: '40px',
        whiteSpace: 'nowrap',
        overflowX: 'auto',
        a: {
          fontSize: fontScale[300],
          flex: props.spread ? 1 : 0,
          lineHeight: '38px',
          color: '#57565C',
          padding: '0 6px',
          margin: '0',
          textAlign: 'center',
          borderBottom: '2px solid #fff',
          i: {
            fontSize: fontScale[300],
            marginRight: '5px',
          },
          '&.active': { color: '#0090E4', borderColor: '#0090E4' },
        },
      })}
    >
      {props.children}
    </toptabs>
  );
};
