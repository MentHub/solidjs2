import { Component, css } from '@config/solidjs';

export const Star: Component<{ class?: string; color?: string }> = (
  props
) => (
  <svg
    class={`${css({
      position: 'absolute',
      top: '10px',
      right: '4%',
      width: '64px',
      height: '64px',
      zIndex: 3,
    })} ${props.class ?? ''}`}
    viewBox='0 0 64 64'
    aria-hidden='true'
  >
    <path
      d='M32 5 L38 24 L58 24 L42 36 L48 56 L32 44 L16 56 L22 36 L6 24 L26 24 Z'
      fill={props.color ?? '#ffd91a'}
      stroke='#174a8b'
      stroke-width='2.5'
      stroke-linejoin='round'
    />
  </svg>
);