import { APP_PATH } from '@app/const/appPath';
import { LocationStore } from '@app/data/store/Location.store';
import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';
import { t } from '@config/i18n';
import { Component, For, Loading, createMemo, css } from '@config/solidjs';
import { screen } from '@config/style';
import { ActivityBadge } from '~app/view/blocks/homepage/category/ActivityBadge';
import { CategoryCard } from '~app/view/blocks/homepage/category/CategoryCard';
import { hand, navy } from '~app/view/blocks/homepage/heroBanner/HeroContent';
import { Section, SectionHeader } from '~app/view/blocks/homepage/shared';
import academicImg from '~app/view/media/academic.jpg';
import artImg from '~app/view/media/art.webp';
import musicImg from '~app/view/media/music.jpg';
import natureImg from '~app/view/media/nature.jpg';
import photogImg from '~app/view/media/phptography.jpg';
import sportsImg from '~app/view/media/sports.png';
import stemImg from '~app/view/media/stem.jpg';
import { BrushSwipe } from '~app/view/ui/BrushStroke';
import { BurstRays } from '~app/view/ui/BurstRays';

export const HomepageCategories: Component = () => {
  const { navigate } = LocationStore;
  const categories = createMemo(() => [
    {
      title: t('app.homepage.categories.sports.title'),
      imageSrc: sportsImg,
      ring: '#60a5fa',
      ringEdge: '#2563eb',
      label: '#2563eb',
      more: false as const,
    },
    {
      title: t('app.homepage.categories.arts.title'),
      imageSrc: artImg,
      ring: '#f472b6',
      ringEdge: '#db2777',
      label: '#db2777',
      more: false as const,
    },
    {
      title: t('app.homepage.categories.music.title'),
      imageSrc: musicImg,
      ring: '#FFC933',
      ringEdge: '#FFB300',
      label: '#FF7A1A',
      more: false as const,
    },
    {
      title: t('app.homepage.categories.stem.title'),
      imageSrc: stemImg,
      ring: '#22d3ee',
      ringEdge: '#0891b2',
      label: '#0891b2',
      more: false as const,
    },
    {
      title: t('app.homepage.categories.academic.title'),
      imageSrc: academicImg,
      ring: '#a78bfa',
      ringEdge: '#7c3aed',
      label: '#7c3aed',
      more: false as const,
    },
    {
      title: t('app.homepage.categories.nature.title'),
      imageSrc: natureImg,
      ring: '#4ade80',
      ringEdge: '#16a34a',
      label: '#16a34a',
      more: false as const,
    },
    {
      title: t('app.homepage.categories.photography.title'),
      imageSrc: photogImg,
      ring: '#fbbf24',
      ringEdge: '#d97706',
      label: '#d97706',
      more: false as const,
    },
  ]);

  const cards = createMemo(() => [...categories(), { more: true as const }]);

  const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });

  return (
    <Loading fallback={<SkeletonBasic />}>
      <Section>
        <SectionHeader
          label={t('app.homepage.categories.label')}
          title={t('app.homepage.categories.dynamic_title', {
            month: currentMonth,
          })}
        />

        <div class={css({ position: 'relative' })}>
          <For
            each={[
              {
                icon: 'fa-sun',
                color: '#FFC933',
                top: '-16px',
                left: '1%',
                size: '60px',
              },

              {
                icon: 'fa-music',
                color: '#FF7A1A',
                top: '-20px',
                left: '47%',
                size: '56px',
              },
              {
                icon: 'fa-futbol',
                color: '#1f9bf0',
                top: '4%',
                right: '4%',
                size: '60px',
              },
              {
                icon: 'fa-palette',
                color: '#db2777',
                top: '42%',
                left: '-14px',
                size: '52px',
              },
              {
                icon: 'fa-swimmer',
                color: '#1f9bf0',
                top: '50%',
                right: '-8px',
                size: '56px',
              },

              {
                icon: 'fa-camera',
                color: '#d97706',
                bottom: '0',
                right: '12%',
                size: '56px',
              },
            ]}
          >
            {(d) => (
              <ActivityBadge
                icon={d.icon}
                color={d.color}
                size={d.size}
                iconSize='22px'
                class={css({
                  position: 'absolute',
                  zIndex: 1,
                  pointerEvents: 'none',
                  top: (d as { top?: string }).top,
                  bottom: (d as { bottom?: string }).bottom,
                  left: (d as { left?: string }).left,
                  right: (d as { right?: string }).right,
                  [screen.mobile]: { display: 'none' },
                })}
              />
            )}
          </For>
          <grid
            class={css({
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.5rem 1rem',
              justifyItems: 'center',
              maxWidth: '1040px',
              margin: '0 auto',
              marginTop: '2rem',

              [screen.tablet]: { gridTemplateColumns: 'repeat(3, 1fr)' },
              [screen.mobile]: {
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.75rem 0.4rem',
                '& > :nth-child(7)': { display: 'none' },
              },
            })}
          >
            <For each={cards()}>
              {(d) =>
                d.more ? (
                  <article
                    onClick={() => navigate(APP_PATH.userHome)}
                    class={css({
                      width: '100%',
                      maxWidth: '400px',
                      [screen.minTablet]: { maxWidth: '248px' },
                      aspectRatio: '200 / 238',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'transform 0.25s ease',
                      '&:hover': { transform: 'translateY(-4px)' },
                      [screen.mobile]: {
                        gridColumn: '1 / -1',
                        aspectRatio: 'auto',
                        maxWidth: '220px',
                        margin: '0 auto',
                        minHeight: '64px',
                      },
                    })}
                  >
                    <BurstRays color={navy} flip size={4} rotate={45} />
                    <BrushSwipe
                      color='#f9ec5e'
                      edges='both'
                      wipe='once'
                      class={css({
                        display: 'inline-block',
                        padding: '1em 2em 1.1em',
                        transform: 'rotate(-20deg)',
                        maxWidth: '100%',
                        [screen.mobile]: { padding: '0.6em 1em' },
                      })}
                    >
                      <span
                        class={css({
                          fontFamily: hand,
                          fontWeight: 800,
                          color: navy,
                          fontSize: 'clamp(1.5rem, 3vw, 1.9rem)',
                          lineHeight: 1.05,
                          textAlign: 'center',
                          [screen.mobile]: { fontSize: '1.1rem' },
                        })}
                      >
                        {t('app.homepage.categories.more')}
                      </span>
                    </BrushSwipe>
                    <BurstRays color={navy} flip size={4} rotate={-120} />
                  </article>
                ) : (
                  <CategoryCard
                    title={d.title}
                    imageSrc={d.imageSrc}
                    ring={d.ring}
                    ringEdge={d.ringEdge}
                    label={d.label}
                  />
                )
              }
            </For>
          </grid>
        </div>
      </Section>
    </Loading>
  );
};
