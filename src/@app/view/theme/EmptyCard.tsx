import { Component, css } from '@config/solidjs';
import emptyBoxImage from '../assets/empty-box.svg';

export const EmptyCard: Component<{ label?: string }> = (props) => (
  <empty
    class={css({
      display: 'block',
      textAlign: 'center',
      emptyimage: {
        background: `url("${emptyBoxImage}")`,
        width: '120px',
        height: '120px',
        margin: '0 auto',
        display: 'block',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      },
      span: {
        color: '#999',
      },
    })}
  >
    <emptyimage />
    <span>{props.label}</span>
  </empty>
);
