import { Component, createUniqueId } from '@config/solidjs';

export const CategoryLabelBg: Component<{
  color: string;
  class?: string;
}> = (props) => {
  const uid = createUniqueId().replace(/[^a-zA-Z0-9]/g, '');
  const roughId = `roughLabel${uid}`;
  return (
    <svg
      viewBox='0 0 140 52'
      preserveAspectRatio='none'
      class={props.class}
      aria-hidden='true'
    >
      <defs>
        <filter id={roughId} x='-30%' y='-30%' width='160%' height='160%'>
          <feTurbulence
            type='fractalNoise'
            baseFrequency='0.02 0.05'
            numOctaves='3'
            seed='15'
            result='noise'
          />
          <feDisplacementMap
            in='SourceGraphic'
            in2='noise'
            scale='8'
            xChannelSelector='R'
            yChannelSelector='G'
          />
        </filter>
      </defs>
      <rect
        x='6'
        y='6'
        width='128'
        height='40'
        rx='20'
        fill={props.color}
        filter={`url(#${roughId})`}
      />
    </svg>
  );
};