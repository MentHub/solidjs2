import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';

export const StepArrow: Component = () => (
  <svg
    width='44'
    height='30'
    viewBox='0 0 44 30'
    fill='none'
    aria-hidden='true'
    class={css({
      flex: '0 0 auto',
      [screen.mobile]: {
        alignSelf: 'center',
        transform: 'rotate(90deg)',
      },
    })}
  >
    <path
      d='M3 24 C 15 8, 30 6, 41 13'
      stroke='#0f3d7a'
      stroke-width='2.5'
      stroke-linecap='round'
    />
    <path
      d='M34 7 L42 13 L34 19'
      stroke='#0f3d7a'
      stroke-width='2.5'
      stroke-linecap='round'
      stroke-linejoin='round'
    />
  </svg>
);
