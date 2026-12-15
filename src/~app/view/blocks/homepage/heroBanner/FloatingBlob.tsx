import { Component, css } from '@config/solidjs';

interface FloatingBlobProps {
  size: string;
  color: string;
  radius: string;
  position: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
  };
  duration?: string;
  delay?: string;
}

export const FloatingBlob: Component<FloatingBlobProps> = (props) => {
  return (
    <div
      style={{ ...props.position }}
      class={css({
        position: 'absolute',
        width: props.size,
        height: props.size,
        borderRadius: props.radius,
        background: props.color,
        zIndex: 0,
        pointerEvents: 'none',
        animation: `floatBlob ${props.duration ?? '7s'} ease-in-out ${
          props.delay ?? '0s'
        } infinite`,
      })}
    />
  );
};