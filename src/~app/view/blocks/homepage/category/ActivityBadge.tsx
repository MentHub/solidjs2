import { Component, css } from '@config/solidjs';

export const ActivityBadge: Component<{
  icon: string;
  color: string;
  size?: string;
  iconSize?: string;
  class?: string;
}> = (props) => (
  <span
    class={`${css({
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      color: '#fff',
      boxShadow: '0 10px 24px rgba(15,61,122,0.25)',
      border: '3px solid rgba(255,255,255,0.85)',
      outline: '2px dashed currentColor',
      outlineOffset: '3px',
    })} ${props.class ?? ''}`}
    style={{
      background: props.color,
      width: props.size ?? '72px',
      height: props.size ?? '72px',
      'font-size': props.iconSize ?? '28px',
    }}
  >
    <i class={`fa ${props.icon}`} />
  </span>
);
