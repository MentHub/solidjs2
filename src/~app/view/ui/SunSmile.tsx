import { Component, css } from '@config/solidjs';

export const SunSmile: Component<{ class?: string }> = (props) => (
  <svg
    class={`${css({
      position: 'absolute',
      top: '-6px',
      right: '2%',
      width: '84px',
      height: '84px',
      zIndex: 3,
    })} ${props.class ?? ''}`}
    viewBox='0 0 84 84'
    aria-hidden='true'
  >
    <g stroke='#ffd91a' stroke-width='5' stroke-linecap='round'>
      <line x1='42' y1='4' x2='42' y2='16' />
      <line x1='42' y1='68' x2='42' y2='80' />
      <line x1='4' y1='42' x2='16' y2='42' />
      <line x1='68' y1='42' x2='80' y2='42' />
      <line x1='15' y1='15' x2='23' y2='23' />
      <line x1='61' y1='61' x2='69' y2='69' />
      <line x1='69' y1='15' x2='61' y2='23' />
      <line x1='23' y1='61' x2='15' y2='69' />
    </g>
    <circle
      cx='42'
      cy='42'
      r='17'
      fill='none'
      stroke='#ffd91a'
      stroke-width='5'
    />
    <circle cx='36' cy='39' r='2.4' fill='#f5a301' />
    <circle cx='48' cy='39' r='2.4' fill='#f5a301' />
    <path
      d='M34 47 C37 52 47 52 50 47'
      fill='none'
      stroke='#f5a301'
      stroke-width='3'
      stroke-linecap='round'
    />
  </svg>
);
