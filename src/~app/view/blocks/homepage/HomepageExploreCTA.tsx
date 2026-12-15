import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import { ActivityButton } from '~app/view/blocks/homepage/heroBanner/ActivityButton';
import { Section } from '~app/view/blocks/homepage/shared';
import octopusImg from '~app/view/media/octopus-blue.svg';
import { headingTypography } from '~app/view/typography/heading';
import { textTypography } from '~app/view/typography/text';
import { BurstRays } from '~app/view/ui/BurstRays';
import { Heart } from '~app/view/ui/Heart';
import { Plane } from '~app/view/ui/Plain';
import { Star } from '~app/view/ui/Star';
import { StepAccent } from '~app/view/ui/StepAccent';
import { StepArrow } from '~app/view/ui/StepArrow';
import { hand } from './heroBanner/HeroContent';

const CREATE_ACTIVITY_URL =
  (import.meta.env.VITE_MENTHUB_URL as string) + '/org/activity';

export const HomepageExploreCTA: Component = () => {
  return (
    <Section>
      <banner
        class={css({
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          alignItems: 'stretch',
          gap: 'clamp(1rem, 3vw, 3rem)',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '1.5rem',
          background:
            'linear-gradient(180deg, #e3f3fd 0%, #eef9ff 60%, #f4fbff 100%)',

          color: '#123859',
          [screen.maxTablet]: {
            gridTemplateColumns: '1fr',
            textAlign: 'center',
          },
          [screen.mobile]: {
            borderRadius: '1rem',
          },
        })}
      >
        <div
          class={css({
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            [screen.maxTablet]: {
              transform: 'scale(0.85)',
              transformOrigin: 'top center',
            },
            [screen.mobile]: {
              transform: 'scale(0.7)',
              transformOrigin: 'top center',
            },
          })}
        >
          <BurstRays
            color='green'
            size={2.5}
            rotate={260}
            class={css({
              position: 'absolute',
              top: '12%',
              left: '64%',
              zIndex: 1,
              [screen.mobile]: {
                display: 'none',
              },
            })}
          />
          <BurstRays
            color='#ec4899'
            size={2.2}
            class={css({
              position: 'absolute',
              top: '18%',
              right: '12%',
              zIndex: 1,
              [screen.mobile]: {
                display: 'none',
              },
            })}
          />
          <Heart
            color='orange'
            class={css({
              position: 'absolute',
              bottom: '16%',
              left: '1%',
              zIndex: 1,
              rotate: '-40deg',
              [screen.mobile]: {
                bottom: '6%',
                right: '2%',
                width: '40px',
                height: '40px',
              },
            })}
          />
          <BurstRays
            color='#FFD21A'
            flip
            size={3}
            class={css({
              position: 'absolute',
              bottom: '8%',
              right: '3%',
              zIndex: 1,
              [screen.mobile]: {
                bottom: '4%',
                left: '4%',
              },
            })}
          />
          <Star
            color='#ff9e1a'
            class={css({
              top: '16%',
              left: '70%',
              width: '34px',
              height: '34px',
              zIndex: 1,
              [screen.mobile]: {
                display: 'none',
              },
            })}
          />
          <Heart
            color='#ec4899'
            class={css({
              top: '58%',
              left: '46%',
              width: '46px',
              height: '46px',
              zIndex: 1,
              [screen.mobile]: {
                top: 'auto',
                bottom: '26%',
                left: '2%',
                width: '34px',
                height: '34px',
              },
            })}
          />
          <Plane
            color='#0ea5e9'
            class={css({
              top: '44%',
              left: '60%',
              width: '42px',
              height: '42px',
              zIndex: 1,
              [screen.mobile]: {
                top: '88%',
                left: 'auto',
                right: '20%',
                width: '32px',
                height: '32px',
              },
            })}
          />
          <StepAccent />
          <StepArrow />
        </div>
        <div
          class={css({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: 'clamp(2.5rem, 5vw, 4.5rem) clamp(1.25rem, 4vw, 4rem)',
            [screen.maxTablet]: {
              alignItems: 'center',
            },
            [screen.mobile]: {
              padding: '2rem 1.25rem',
            },
          })}
        >
          <ctabadge
            class={css({
              display: 'inline-block',
              fontSize: '13px',
              fontWeight: '600',
              color: '#e05dbf',
              fontFamily: 'Poppins, sans-serif',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              background: 'rgba(224, 93, 191, 0.1)',
              border: '1px solid #e05dbf',
              borderRadius: '999px',
              padding: '0.3em 1em',
              marginBottom: '0.9rem',
            })}
          >
            {t('app.homepage.listbusiness.label')}
          </ctabadge>
          <ctatitle
            class={css({
              ...headingTypography,
              display: 'block',
              margin: '0 0 0.75rem',
              fontSize: 'clamp(1.8rem, 4vw, 2.75rem)',
              fontWeight: '700',
              color: '#123859',
              lineHeight: 1.3,
              maxWidth: '680px',
              textAlign: 'left',
              [screen.maxTablet]: {
                textAlign: 'center',
              },
            })}
          >
            {t('app.homepage.listbusiness.title')}
          </ctatitle>
          <ctatext
            class={css({
              ...textTypography,
              display: 'block',
              margin: '0 0 2rem',
              fontSize: '1rem',
              color: 'rgba(18, 56, 89, 0.85)',
              lineHeight: 1.7,
              maxWidth: '560px',
              textAlign: 'left',
              [screen.maxTablet]: {
                textAlign: 'center',
              },
            })}
          >
            {t('app.homepage.listbusiness.text')}
          </ctatext>
          <actions
            class={css({
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.2rem',
              padding: '12px 34px',
              fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)',
              fontWeight: 700,
              fontFamily: hand,
              [screen.maxTablet]: {
                width: '100%',
                maxWidth: '440px',
                padding: '12px 0',
              },
              [screen.mobile]: {
                gap: 0,
                fontSize: '1rem',
                maxWidth: '320px',
              },
            })}
          >
            <BurstRays
              color='#FFD21A'
              flip
              size={3}
              rotate={45}
              class={css({
                [screen.mobile]: {
                  display: 'none',
                },
              })}
            />
            <ActivityButton
              label={t('app.activity')}
              background='#da6666'
              onClick={() => {
                window.open(CREATE_ACTIVITY_URL, '_blank');
              }}
            />
            <BurstRays
              color='#FFD21A'
              size={3}
              rotate={45}
              class={css({
                [screen.mobile]: {
                  display: 'none',
                },
              })}
            />
          </actions>
        </div>
        <div
          class={css({
            position: 'relative',
            width: '100%',
            height: '100%',
            minHeight: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            [screen.maxTablet]: {
              minHeight: 'clamp(260px, 40vw, 360px)',
            },
            [screen.mobile]: {
              minHeight: '220px',
            },
          })}
        >
          <img
            src={octopusImg}
            alt=''
            class={css({
              width: 'min(85%, 500px)',
              height: 'auto',
              objectFit: 'contain',
              animation: 'octopusFloat 5s ease-in-out infinite',
              '@keyframes octopusFloat': {
                '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                '50%': { transform: 'translateY(-14px) rotate(-3deg)' },
              },
              [screen.mobile]: {
                width: 'min(72%, 280px)',
              },
            })}
            onError={(e) =>
              ((e.currentTarget as HTMLImageElement).style.display = 'none')
            }
          />
        </div>
      </banner>
    </Section>
  );
};
