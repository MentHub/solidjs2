import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';
import { t } from '@config/i18n';
import { Component, For, Loading, createMemo, css } from '@config/solidjs';
import { screen } from '@config/style';
import { FloatingBlob } from '~app/view/blocks/homepage/heroBanner/FloatingBlob';
import {
  FeatureCard,
  Section,
  SectionHeader,
} from '~app/view/blocks/homepage/shared';
import { BurstRays } from '~app/view/ui/BurstRays';
import { Heart } from '~app/view/ui/Heart';

export const HomepageWhyUs: Component = () => {
  const benefits = createMemo(() => [
    {
      icon: 'fa-map-marker-alt',
      iconColor: '#e11d48',
      blobBg: '#fce7f3',
      title: t('app.homepage.whyus.benefits.local.title'),
      desc: t('app.homepage.whyus.benefits.local.desc'),
    },
    {
      icon: 'fa-shield-alt',
      iconColor: '#2563eb',
      blobBg: '#dbeafe',
      title: t('app.homepage.whyus.benefits.safe.title'),
      desc: t('app.homepage.whyus.benefits.safe.desc'),
    },
    {
      icon: 'fa-sliders-h',
      iconColor: '#7c3aed',
      blobBg: '#ede9fe',
      title: t('app.homepage.whyus.benefits.age.title'),
      desc: t('app.homepage.whyus.benefits.age.desc'),
    },
    {
      icon: 'fa-wallet',
      iconColor: '#d97706',
      blobBg: '#fef3c7',
      title: t('app.homepage.whyus.benefits.budget.title'),
      desc: t('app.homepage.whyus.benefits.budget.desc'),
    },
  ]);

  return (
    <Loading fallback={<SkeletonBasic />}>
      <div
        class={css({
          position: 'relative',
          overflow: 'hidden',
          display: 'block',
          background: '#f3f9fc',
        })}
      >
        <Heart
          color='#ec4899'
          class={css({
            top: '12%',
            left: '6%',
            width: '36px',
            height: '36px',
          })}
        />
        <div
          class={css({
            position: 'absolute',
            top: '30px',
            right: '80px',
            display: 'flex',
            'flex-direction': 'row',
            'align-items': 'center',
            padding: '0.8rem 0.9rem 0.5rem',
            [screen.mobile]: {
              top: '2px',
              right: '-6px',
            },
          })}
        >
          <BurstRays size={2} flip color='#ffe08a' rotate={60} />
          <span
            class={css({
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: '700',
              lineHeight: 1.35,
              textAlign: 'center',
              color: '#0f3d7a',
              fontFamily: 'Poppins, sans-serif',
              rotate: '-20deg',
              [screen.mobile]: {
                fontSize: '0.6rem',
                fontWeight: '500',
              },
            })}
          >
            Happy <br /> Kids <br /> Happy <br />
            Parents
          </span>
          <BurstRays size={2} color='#ffe08a' rotate={20} />
        </div>

        <FloatingBlob
          size='150px'
          color='#fce7f3'
          radius='60% 40% 46% 54% / 48% 56% 44% 52%'
          position={{ bottom: '-30px', left: '-40px' }}
          duration='9s'
        />
        <Section style={{ background: '#f3f9fc' }}>
          <SectionHeader
            label={t('app.homepage.whyus.label')}
            title={t('app.homepage.whyus.title')}
            text={t('app.homepage.whyus.text')}
          />

          <grid
            class={css({
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.25rem',
              [screen.maxTablet]: { gridTemplateColumns: '1fr 1fr' },
              [screen.mobile]: { gridTemplateColumns: '1fr' },
            })}
          >
            <For each={benefits()}>
              {(b) => (
                <FeatureCard
                  icon={b.icon}
                  iconColor={b.iconColor}
                  iconBg={b.blobBg}
                  title={b.title}
                  text={b.desc}
                  floating
                  blobBg={b.blobBg}
                />
              )}
            </For>
          </grid>
        </Section>
      </div>
    </Loading>
  );
};
