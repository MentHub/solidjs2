import { Component, css } from '@config/solidjs';
import { t } from '@config/i18n';
import { screen } from '@config/style';
import { hand } from '~app/view/blocks/homepage/heroBanner/HeroContent';

export const ActivityButton: Component<{
  onClick?: () => void;
  label?: string;
  icon?: string;
  background?: string;
}> = (props) => {
  return (
    <button
      onClick={props.onClick}
      class={css({
        position: 'relative',
        overflow: 'hidden',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '18px',
        minWidth: '320px',
        height: '68px',
        padding: '0 44px',
        border: 'none',
        borderRadius: '999px',
        background: props.background ?? '#164b9b',
        color: '#fff',
        fontFamily: hand,
        fontSize: '25px',
        fontWeight: 700,
        letterSpacing: '0.06em',
        lineHeight: 1,

        cursor: 'pointer',
        boxShadow: '0 4px 0 rgba(8, 48, 105, 0.15)',
        transition:
          'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
        '&::before': {
          content: "''",
          position: 'absolute',
          top: '7px',
          left: '15%',
          width: '70%',
          height: '2px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.678)',
          filter: 'blur(1px)',
        },
        '&::after': {
          content: "''",
          position: 'absolute',
          bottom: '7px',
          left: '15%',
          width: '70%',
          height: '2px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.137)',
          filter: 'blur(1px)',
        },
        '&:hover': {
          animation: 'jello-horizontal 0.9s both',
        },
        '&:active': {
          transform: 'translateY(1px)',
          boxShadow: '0 2px 0 rgba(8, 48, 105, 0.15)',
        },
        '@keyframes jello-horizontal': {
          '0%': { transform: 'scale3d(1,1,1)' },
          '30%': { transform: 'scale3d(1.25,0.75,1)' },
          '40%': { transform: 'scale3d(0.75,1.25,1)' },
          '50%': { transform: 'scale3d(1.15,0.85,1)' },
          '65%': { transform: 'scale3d(0.95,1.05,1)' },
          '75%': { transform: 'scale3d(1.05,0.95,1)' },
          '100%': { transform: 'scale3d(1,1,1)' },
        },
        [screen.mobile]: {
          minWidth: '0',
          maxWidth: '100%',
          width: '100%',
          height: '56px',
          fontSize: '19px',
          padding: '0 20px',

          '&::before': { top: '3px', width: '70%', height: '2px' },
          '&::after': { bottom: '4px', width: '70%', height: '2px' },
        },
      })}
    >
      <span>{props.label ?? t('app.homepage.hero.cta')}</span>
      {props.icon && <i class={`fa ${props.icon}`} aria-hidden='true' />}
      {/* <i class='fa fa-arrow-right' aria-hidden='true' /> */}
    </button>
  );
};
