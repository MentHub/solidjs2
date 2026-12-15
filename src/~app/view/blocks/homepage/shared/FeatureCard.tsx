import { Component, JSX, css } from '@config/solidjs';
import { FloatingIcon } from '~app/view/blocks/homepage/shared/FloatingIcon';

export const FeatureCard: Component<{
  icon: string;
  iconColor: string;
  iconBg: string;
  title: string;
  text: string;
  iconSize?: number;
  iconFontSize?: number;
  titleSize?: string;
  gap?: string;
  padding?: string;
  badge?: string;
  style?: JSX.CSSProperties;
  floating?: boolean;
  blobBg?: string;
}> = (props) => {
  return (
    <article
      class={css({
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: props.gap || '0.75rem',
        padding: props.padding || '1.5rem 1.25rem',
        borderRadius: '1.25rem',
        background: '#fff',
        border: '1px solid #eef1f5',
        textAlign: 'center',
        ...(props.style || {}),
      })}
    >
      {props.badge && (
        <number
          class={css({
            position: 'absolute',
            top: '1rem',
            right: '1.25rem',
            fontSize: '2rem',
            fontWeight: '700',
            color: '#eef1f5',
            fontFamily: 'Poppins, sans-serif',
          })}
        >
          {props.badge}
        </number>
      )}
      {props.floating ? (
        <FloatingIcon
          icon={props.icon}
          iconColor={props.iconColor}
          blobBg={props.blobBg || props.iconBg}
        />
      ) : (
        <icon
          class={css({
            width: `${props.iconSize || 60}px`,
            height: `${props.iconSize || 60}px`,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: `${props.iconFontSize || 24}px`,
            color: props.iconColor,
            background: props.iconBg,
          })}
        >
          <i class={`fa ${props.icon}`} />
        </icon>
      )}
      <featuretitle
        class={css({
          display: 'block',
          margin: 0,
          fontSize: props.titleSize || '1.1rem',
          fontWeight: '600',
          color: '#123859',
          fontFamily: 'Poppins, sans-serif',
        })}
      >
        {props.title}
      </featuretitle>
      <featuretext
        class={css({
          display: 'block',
          margin: 0,
          fontSize: '0.9rem',
          color: '#6b7280',
          lineHeight: 1.6,
          fontFamily: 'Poppins, sans-serif',
          fontWeight: '300',
        })}
      >
        {props.text}
      </featuretext>
    </article>
  );
};
