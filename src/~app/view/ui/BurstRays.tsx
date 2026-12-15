import { Component, css } from '@config/solidjs';

export const BurstRays: Component<{
  color?: string;
  flip?: boolean;
  rotate?: number;
  size?: number;
  class?: string;
}> = (props) => (
  <svg
    class={`${css({
      width: `${props.size ?? 0.85}em`,
      height: 'auto',
      flex: '0 0 auto',
    })} ${props.class ?? ''}`}
    viewBox='66 6 92 90'
    aria-hidden='true'
    style={
      props.flip || props.rotate
        ? {
            transform: `${props.flip ? 'scaleX(-1) ' : ''}${
              props.rotate ? `rotate(${props.rotate}deg)` : ''
            }`,
          }
        : undefined
    }
  >
    <path
      d='M78 12 C82 8 88 10 89 16 C90 28 87 39 83 48 C80 55 74 54 72 48 C70 42 73 28 78 12Z'
      fill={props.color ?? '#FFD21A'}
    />
    <path
      d='M119 34 C123 30 129 32 130 38 C131 44 124 54 117 62 C111 69 105 66 105 61 C105 55 113 42 119 34Z'
      fill={props.color ?? '#FFD21A'}
    />
    <path
      d='M126 77 C135 73 145 74 149 79 C153 84 148 89 140 91 C130 94 117 93 111 89 C106 86 110 81 116 80 C119 79 123 78 126 77Z'
      fill={props.color ?? '#FFD21A'}
    />
  </svg>
);