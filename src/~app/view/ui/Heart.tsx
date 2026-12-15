import { Component, css } from '@config/solidjs';

export const Heart: Component<{ class?: string; color?: string }> = (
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
      d='M32 55 C28 51 10 39 10 24 C10 15 16 10 24 10 C28 10 31 13 32 17 C33 13 36 10 40 10 C48 10 54 15 54 24 C54 39 36 51 32 55 Z'
      fill={props.color ?? '#2f80ed'}
      stroke='#174a8b'
      stroke-width='2.5'
      stroke-linejoin='round'
    />
    <path
      d='M20 19 C23 16 27 16 29 19'
      fill='none'
      stroke='#ffffff'
      stroke-width='2'
      stroke-linecap='round'
      opacity='0.8'
    />
  </svg>
);