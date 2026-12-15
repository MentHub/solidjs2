import { Component, css } from '@config/solidjs';

export const StepAccent: Component = () => (
  <svg
    width='46'
    height='14'
    viewBox='0 0 46 14'
    fill='none'
    aria-hidden='true'
    class={css({
      position: 'absolute',
      top: '14px',
      right: '16px',
      opacity: 0.85,
    })}
  >
    <path
      d='M2 10 C 8 3, 12 12, 18 7 C 24 2, 28 12, 34 7 C 38 4, 42 5, 44 6'
      stroke='#facc15'
      stroke-width='2.5'
      stroke-linecap='round'
    />
  </svg>
);
