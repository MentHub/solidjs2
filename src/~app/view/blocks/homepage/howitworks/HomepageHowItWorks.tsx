import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';

import { t } from '@config/i18n';
import {
  Component,
  For,
  Show,
  Loading,
  createMemo,
  css,
} from '@config/solidjs';
import { screen } from '@config/style';
import { Section, SectionHeader } from '~app/view/blocks/homepage/shared';
import { StepArrow } from '~app/view/ui/StepArrow';
import { HowItWorksCard } from './HowItWorksCard';
import { HowItWorksDecor } from './HowItWorksDecor';

export const HomepageHowItWorks: Component = () => {
  const steps = createMemo(() => [
    {
      num: '01',
      icon: 'fa-search',
      title: t('app.homepage.howitworks.steps.browse.title'),
      desc: t('app.homepage.howitworks.steps.browse.desc'),
      cardBg: '#eaf3ff',
      iconColor: '#1d4ed8',
      badgeBg: '#1d4ed8',
      blobBg: '#c9e2ff',
    },
    {
      num: '02',
      icon: 'fa-calendar-check',
      title: t('app.homepage.howitworks.steps.enrol.title'),
      desc: t('app.homepage.howitworks.steps.enrol.desc'),
      cardBg: '#f5f3ff',
      iconColor: '#7c3aed',
      badgeBg: '#7c3aed',
      blobBg: '#e2dcff',
    },
  ]);

  return (
    <Loading fallback={<SkeletonBasic />}>
      <div
        class={css({
          position: 'relative',
          overflow: 'hidden',
          background: '#f7f9fc',
          display: 'flex',
          'flex-direction': 'column',
          'align-items': 'center',
        })}
      >
        <HowItWorksDecor />
        <Section
          style={{
            'max-width': '80%',
          }}
        >
          <SectionHeader
            label={t('app.homepage.howitworks.label')}
            title={t('app.homepage.howitworks.title')}
            text={t('app.homepage.howitworks.text')}
          />

          <div
            class={css({
              display: 'flex',
              marginTop: '3rem',
              alignItems: 'center',
              gap: '1rem',
              [screen.mobile]: {
                flexDirection: 'column',
                gap: '0.5rem',
              },
            })}
          >
            <For each={steps()}>
              {(step, i) => (
                <>
                  <HowItWorksCard step={step} />
                  <Show when={i() < steps().length - 1}>
                    <StepArrow />
                  </Show>
                </>
              )}
            </For>
          </div>
        </Section>
      </div>
    </Loading>
  );
};
