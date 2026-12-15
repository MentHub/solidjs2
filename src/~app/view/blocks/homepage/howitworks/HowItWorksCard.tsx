import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import { BurstRays } from '~app/view/ui/BurstRays';
import { StepAccent } from '~app/view/ui/StepAccent';
import { FloatingIcon } from '~app/view/blocks/homepage/shared/FloatingIcon';

export type HowItWorksStep = {
  num: string;
  icon: string;
  title: string;
  desc: string;
  cardBg: string;
  iconColor: string;
  badgeBg: string;
  blobBg: string;
};

export const HowItWorksCard: Component<{ step: HowItWorksStep }> = (props) => (
  <article
    class={css({
      position: 'relative',
      flex: '1 1 0',
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: '1.1rem',
      padding: '2.4rem 1.6rem 2rem',
      borderRadius: '1.5rem',
      background: props.step.cardBg,
      border: '1px solid rgba(15,61,122,0.06)',
      boxShadow:
        '0 2px 6px rgba(15,61,122,0.04), 0 14px 34px rgba(15,61,122,0.08)',
      [screen.mobile]: {
        width: '100%',
        padding: '2rem 1.4rem 1.8rem',
      },
    })}
  >
    <StepAccent />
    <span
      class={css({
        position: 'absolute',
        top: '14px',
        left: '14px',
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        fontWeight: '800',
        color: '#ffffff',
        fontFamily: 'Poppins, sans-serif',
        boxShadow: '0 4px 12px rgba(15,61,122,0.18)',
      })}
      style={{ background: props.step.badgeBg }}
    >
      {props.step.num}
    </span>

    <div class={css({ display: 'flex' })}>
      <BurstRays size={2} color='#ffe08a' rotate={240} />
      <FloatingIcon
        icon={props.step.icon}
        iconColor={props.step.iconColor}
        blobBg={props.step.blobBg}
      />
      <BurstRays size={2} color='#ffe08a' rotate={60} />
    </div>
    <h3
      class={css({
        margin: 0,
        fontSize: '1.2rem',
        fontWeight: '700',
        color: '#0f3d7a',
        fontFamily: 'Poppins, sans-serif',
        [screen.mobile]: { fontSize: '1.1rem' },
      })}
    >
      {props.step.title}
    </h3>
    <p
      class={css({
        margin: 0,
        fontSize: '0.92rem',
        lineHeight: 1.65,
        color: '#4b5563',
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '400',
      })}
    >
      {props.step.desc}
    </p>
  </article>
);