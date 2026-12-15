import { Component, css } from '@config/solidjs';
import { fontScale } from '@font';

export const Contenttabs: Component<{ spread?: boolean }> = (props) => {
  return (
    <toptabs
      class={css({
        background: '#fff',
        display: 'flex',
        height: '40px',
        whiteSpace: 'nowrap',
        overflowX: 'auto',
        padding: '6px 6px 0',
        a: {
          fontSize: fontScale[300],
          flex: props.spread ? 1 : 0,
          lineHeight: '32px',
          color: '#57565C',
          padding: '0 0',
          margin: '0 10px',
          borderBottom: '2px solid #fff',
          i: {
            fontSize: fontScale[300],
            marginRight: '7px',
          },
          '&.active': { color: '#0090E4', borderColor: '#0090E4' },
        },
      })}
    >
      {props.children}
    </toptabs>
  );
};
