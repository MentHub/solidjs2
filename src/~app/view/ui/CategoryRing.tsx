import { Component, createUniqueId } from '@config/solidjs';

export const CategoryRing: Component<{
  ring: string;
  ringEdge: string;
  class?: string;
}> = (props) => {
  const uid = createUniqueId().replace(/[^a-zA-Z0-9]/g, '');
  const roughId = `roughCircle${uid}`;
  return (
    <svg
      class={props.class}
      viewBox='0 0 160 160'
      aria-hidden='true'
    >
      <defs>
        <filter id={roughId} x='-20%' y='-20%' width='140%' height='140%'>
          <feTurbulence
            type='fractalNoise'
            baseFrequency='0.012 0.03'
            numOctaves='3'
            seed='7'
            result='noise'
          />
          <feDisplacementMap
            in='SourceGraphic'
            in2='noise'
            scale='10'
            xChannelSelector='R'
            yChannelSelector='G'
          />
        </filter>
      </defs>
      <circle
        cx='80'
        cy='80'
        r='72'
        fill={props.ring}
        filter={`url(#${roughId})`}
      />
      <circle
        cx='80'
        cy='80'
        r='72'
        fill='none'
        stroke={props.ringEdge}
        stroke-width='2'
        filter={`url(#${roughId})`}
        opacity='0.5'
      />
    </svg>
  );
};