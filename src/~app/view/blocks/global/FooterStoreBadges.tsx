import { Component, Dynamic, JSXElement, css } from '@config/solidjs';
import { screen } from '@config/style';

const PLAY_STORE_URL = import.meta.env.VITE_PLAY_STORE_URL as string;
// const APP_STORE_URL = import.meta.env.VITE_APP_STORE_URL as string;

export const PlayStoreIcon: Component = () => (
  <svg viewBox='-0.05 -0.05 29.1 32.3' aria-hidden='true'>
    <path
      fill='#ea4335'
      d='M13.54 15.28.12 29.34a3.64 3.64 0 0 0 5.33 2.16l15.1-8.6z'
    />
    <path
      fill='#fbbc04'
      d='m27.11 12.89-6.53-3.74-7.35 6.45 7.38 7.28 6.48-3.7a3.55 3.55 0 0 0 0-6.29z'
    />
    <path
      fill='#4285f4'
      d='M.12 2.66a3.46 3.46 0 0 0-.12.92v24.84a3.66 3.66 0 0 0 .12.92L14 15.64Z'
    />
    <path
      fill='#34a853'
      d='m13.64 16 6.94-6.85L5.5.51A3.72 3.72 0 0 0 3.63 0 3.64 3.64 0 0 0 .12 2.65Z'
    />
  </svg>
);

export const StoreBadge: Component<{
  icon: JSXElement;
  top: string;
  bottom: string;
  href?: string;
  label: string;
}> = (props) => {
  return (
    <Dynamic
      component={props.href ? 'a' : 'button'}
      target={props.href ? '_blank' : undefined}
      rel={props.href ? 'noopener' : undefined}
      href={props.href}
      type={props.href ? undefined : 'button'}
      disabled={!props.href}
      aria-label={props.label}
      class={css({
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        height: '48px',
        boxSizing: 'border-box',
        padding: '0 18px',
        background: '#000',
        color: '#fff',
        border: 'none',
        borderRadius: '9px',
        textDecoration: 'none',
        fontFamily: 'inherit',
        whiteSpace: 'nowrap',
        transition: 'opacity 0.2s ease',
        cursor: 'pointer',
        '&:hover': {
          opacity: '0.85',
        },
        '&:disabled': {
          opacity: '0.6',
          cursor: 'default',
        },
        [screen.mobile]: {
          padding: '0 14px',
        },
      })}
    >
      <span
        class={css({
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          width: '27px',
          height: '27px',
          '> *': {
            display: 'block',
          },
          svg: {
            width: '100%',
            height: '100%',
          },
          i: {
            fontSize: '27px',
            lineHeight: 1,
          },
          [screen.mobile]: {
            width: '24px',
            height: '24px',
            i: {
              fontSize: '24px',
            },
          },
        })}
      >
        {props.icon}
      </span>

      <span
        class={css({
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          lineHeight: 1.08,
        })}
      >
        <span
          class={css({
            fontSize: '9px',
            fontWeight: 500,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
          })}
        >
          {props.top}
        </span>
        <span
          class={css({
            fontSize: '16px',
            fontWeight: 600,
            letterSpacing: '-0.01em',
          })}
        >
          {props.bottom}
        </span>
      </span>
    </Dynamic>
  );
};

export const FooterStoreBadges: Component = () => {
  // eslint-disable-next-line solid/components-return-once
  if (__CAPACITOR__) return <></>;

  return (
    <badges
      class={css({
        display: 'flex',

        alignItems: 'center',
        justifyContent: 'center',
        gap: '14px',
        width: '100%',
        boxSizing: 'border-box',

        [screen.mobile]: {
          gap: '12px',
        },
      })}
    >
      {/* <StoreBadge
        icon={<i class='fab fa-apple' aria-hidden='true' />}
        top='Download on the'
        bottom='App Store'
        href={APP_STORE_URL}
        label='Download on the App Store'
      /> */}
      <StoreBadge
        icon={<PlayStoreIcon />}
        top='Get it on'
        bottom='Google Play'
        href={PLAY_STORE_URL}
        label='Get it on Google Play'
      />
    </badges>
  );
};
