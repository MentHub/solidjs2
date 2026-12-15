import { Component, css } from '@config/solidjs';

export const FloatingBar: Component<{ hideLine?: boolean }> = (props) => {
  return (
    <floatingbar
      class={[css({
        position: 'relative',
        display: 'block',
        margin: '6px 0',
        '&.line:before': {
          content: '" "',
          position: 'absolute',
          height: '1px',
          background: '#00000022',
          top: '15px',
          left: '3px',
          right: '10px',
        },
        h: {
          display: 'inline-block',
          color: '#876',
          background: '#e9e5df',
          fontWeight: '500',
          fontSize: '12px',
          padding: '3px 10px',
          position: 'relative',
        },
      }), { line: !props.hideLine }]}
    >
      <h>{props.children}</h>
    </floatingbar>
  );
};
