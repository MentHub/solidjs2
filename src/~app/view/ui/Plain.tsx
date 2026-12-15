import { Component, css } from '@config/solidjs';

export const Plane: Component<{ class?: string; color?: string }> = (
  props
) => (
  <svg
    class={`${css({
      position: 'absolute',
      top: '10px',
      right: '4%',
      width: '72px',
      height: '72px',
      zIndex: 3,
    })} ${props.class ?? ''}`}
    viewBox='0 0 72 72'
    aria-hidden='true'
  >
    <path
      d='M8 34 L63 9 L43 61 L32 41 Z'
      fill={props.color ?? '#2f80ed'}
      stroke='#174a8b'
      stroke-width='2.5'
      stroke-linejoin='round'
    />

    <path
      d='M8 34 L32 41 L63 9'
      fill='none'
      stroke='#174a8b'
      stroke-width='2.5'
      stroke-linecap='round'
      stroke-linejoin='round'
    />

    <path
      d='M32 41 L36 55'
      fill='none'
      stroke='#174a8b'
      stroke-width='2.5'
      stroke-linecap='round'
    />

    <path
      d='M32 41 L48 30'
      fill='none'
      stroke='#ffffff'
      stroke-width='2'
      stroke-linecap='round'
      opacity='0.8'
    />
  </svg>
);