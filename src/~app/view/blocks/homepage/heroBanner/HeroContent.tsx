import { APP_PATH } from '@app/const/appPath';
import { LocationStore } from '@app/data/store/Location.store';
import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import { ActivityButton } from '~app/view/blocks/homepage/heroBanner/ActivityButton';
import { BrushSwipe } from '~app/view/ui/BrushStroke';
import { BurstRays } from '~app/view/ui/BurstRays';
import { FooterStoreBadges } from '~app/view/blocks/global/FooterStoreBadges';

// Fredoka One, loaded by HomePage (`@font`, `fredoka-one`)
export const hand = "'fredoka-one','Comic Sans MS',sans-serif";
export const head = "'Poppins',sans-serif";
export const navy = '#0f3d7a';

export const HeroContent: Component = () => {
  const { navigate } = LocationStore;
  return (
    <div
      class={css({
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '1.15rem',
        zIndex: 2,
      })}
    >
      <BrushSwipe
        color='#f9ec5e'
        edges='both'
        wipe='once'
        class={css({
          display: 'inline-block',
          padding: '1em 2em 1.1em',
          transform: 'rotate(-3deg)',
          maxWidth: '100%',
        })}
      >
        <span
          class={css({
            display: 'block',
            fontFamily: hand,
            fontWeight: 800,
            color: navy,
            lineHeight: 1,
            letterSpacing: '0.01em',
          })}
        >
          <span
            class={css({
              display: 'flex',
              alignItems: 'center',
              fontSize: 'clamp(3.2rem, 7vw, 5rem)',
              lineHeight: 0.95,
              [screen.minTablet]: { fontSize: 'clamp(4rem, 9vw, 6.5rem)' },
              gap: '0.2em',
            })}
          >
            <BurstRays color={navy} flip size={0.6} rotate={45} />
            {t('app.homepage.hero.highlight_number')}
            <BurstRays color={navy} size={0.6} rotate={60} />
          </span>
          <span
            class={css({
              display: 'block',
              marginTop: '0.3rem',
              fontSize: 'clamp(1.35rem, 2.9vw, 2.1rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              [screen.minTablet]: { fontSize: 'clamp(1.7rem, 3.7vw, 2.7rem)' },
            })}
          >
            {t('app.homepage.hero.highlight_label')}
          </span>
        </span>
      </BrushSwipe>

      <p
        class={css({
          margin: 0,
          fontFamily: head,
          fontSize: 'clamp(1.1rem, 2.2vw, 1.4rem)',
          fontWeight: 600,
          color: navy,
          lineHeight: 1.5,
          letterSpacing: '0.04em',
          maxWidth: '420px',
        })}
      >
        {t('app.homepage.hero.text')}
      </p>

      <span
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
        })}
      >
        <BurstRays color='#FFD21A' flip size={3} rotate={45} />
        <ActivityButton
          onClick={() => navigate(APP_PATH.userHome)}
          icon='fa-chevron-right'
        />
        <BurstRays color='#FFD21A' size={3} rotate={45} />
      </span>

      <FooterStoreBadges />
    </div>
  );
};
