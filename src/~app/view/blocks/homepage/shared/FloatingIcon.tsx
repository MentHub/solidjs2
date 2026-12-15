import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import { FloatingBlob } from '~app/view/blocks/homepage/heroBanner/FloatingBlob';

interface FloatingIconProps {
  icon: string;
  iconColor: string;
  blobBg: string;
  blobSize?: string;
  iconSize?: string;
  blobRadius?: string;
  blobDuration?: string;
}

export const FloatingIcon: Component<FloatingIconProps> = (props) => (
  <div
    class={css({
      position: 'relative',
      width: props.iconSize || '100px',
      height: props.iconSize || '100px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      [screen.mobile]: {
        width: '90px',
        height: '90px',
      },
    })}
  >
    <FloatingBlob
      size={props.blobSize || '90px'}
      color={props.blobBg}
      radius={props.blobRadius || '46% 54% 55% 45% / 52% 46% 54% 48%'}
      position={{ top: '10px', left: '5px' }}
      duration={props.blobDuration || '7s'}
    />
    <span
      class={css({
        position: 'relative',
        zIndex: 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        rotate: '-10deg',
        fontSize: '42px',
        color: props.iconColor,
        [screen.mobile]: {
          fontSize: '30px',
        },
      })}
    >
      <i class={`fa ${props.icon}`} aria-hidden='true' />
    </span>
  </div>
);
