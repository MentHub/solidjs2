import { Component, JSX, css } from '@config/solidjs';

export const Section: Component<{
  children?: JSX.Element;
  style?: JSX.CSSProperties;
}> = (props) => {
  return (
    <section
      class={css({
        padding: 'clamp(2rem, 4vw, 4rem) clamp(1rem, 4vw, 4rem)',
        textAlign: 'center',
      })}
      style={props.style}
    >
      <container
        class={css({
          margin: '0 auto',
          display: 'block',
        })}
      >
        {props.children}
      </container>
    </section>
  );
};
