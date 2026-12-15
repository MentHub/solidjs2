import { Component, css } from '@config/solidjs';

export const BoxItems: Component<{ hideTopBorder?: boolean }> = (props) => {
  return (
    <items
      class={[css({
        display: 'block',
        item: {
          display: 'block',
          overflow: 'hidden',
          padding: '10px 0',
          borderTop: '1px solid #ddd',
          key: {
            float: 'left',
            color: '#666',
          },
          value: {
            float: 'right',
            fontWeight: 'bold',
            textAlign: 'right',
          },
          edit: {
            float: 'right',
            marginLeft: '10px',
            fontSize: '12px',
            color: '#6b7280',
            cursor: 'pointer',
          },
        },
        '&.hidetopborder item': { borderTop: '0' },
      }), { hidetopborder: props.hideTopBorder }]}
    >
      {props.children}
    </items>
  );
};
