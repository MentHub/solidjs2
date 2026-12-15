import { Component, css, Dynamic, JSX, omit } from '@config/solidjs';
import { screen } from '@config/style';

export const Card: Component<
  { tag?: string; class?: string } & JSX.HTMLAttributes<HTMLElement>
> = (props) => {
  // omit keeps the rest of props reactive
  const others = omit(props, 'tag', 'class');

  return (
    <Dynamic
      component={props.tag || 'div'}
      class={[
        css({
          display: 'block',
          overflow: 'hidden',
          background: '#fff',
          margin: '4px 0',
          padding: '16px',
          [screen.minTablet]: {
            margin: '6px 0',
            borderRadius: '4px',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
          },
        }),
        props.class,
      ]
        .filter(Boolean)
        .join(' ')}
      {...others}
    >
      {props.children}
    </Dynamic>
  );
};
