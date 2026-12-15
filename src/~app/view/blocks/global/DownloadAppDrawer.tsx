import { DrawerModal } from '@app/view/theme/DrawerModal';
import { t } from '@config/i18n';
import { Component, For, Show, createSignal, css } from '@config/solidjs';
import { screen } from '@config/style';
import activitiesImg from '~app/view/media/pwa/activities.png';
import availabilitiesImg from '~app/view/media/pwa/availabilities.png';
import eventImg from '~app/view/media/pwa/event.png';
import findImg from '~app/view/media/pwa/find.png';
import installOneImg from '~app/view/media/pwa/install-1.png';
import installTwoImg from '~app/view/media/pwa/install-2.png';
import installThreeImg from '~app/view/media/pwa/install-3.png';
import installFourImg from '~app/view/media/pwa/install-4.png';
import { DownloadAppHeader } from './DownloadAppHeader';

const screenshots = [
  { src: findImg, alt: () => t('app.download.screenshot.find') },
  { src: activitiesImg, alt: () => t('app.download.screenshot.more') },
  {
    src: availabilitiesImg,
    alt: () => t('app.download.screenshot.availability'),
  },
  { src: eventImg, alt: () => t('app.download.screenshot.events') },
];

const steps = [
  {
    text: () => t('app.install.step1.text'),
    img: installOneImg,
  },
  {
    text: () => t('app.install.step2.text'),
    img: installTwoImg,
  },
  {
    text: () => t('app.install.step3.text'),
    img: installThreeImg,
  },
  {
    text: () => t('app.install.step4.text'),
    img: installFourImg,
  },
];

export const DownloadAppDrawer: Component<{
  close: () => void;
}> = (props) => {
  const [showInstallGuide, setShowInstallGuide] = createSignal(false);

  return (
    <DrawerModal close={props.close} width='480px'>
      <downloadpanel
        class={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '100%',
          maxWidth: '100%',
          padding: '16px 16px 0',
          backgroundColor: '#fff',
          color: '#1f3c5c',
          borderRadius: '8px',
          fontFamily: 'system-ui, sans-serif',
          height: '85vh',
          screenshots: {
            display: 'flex',
            flex: '1 1 auto',
            gap: '8px',
            paddingBottom: '4px',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            img: {
              flex: '0 0 auto',
              width: 'auto',
              height: '100%',
              borderRadius: '12px',
              objectFit: 'cover',
              scrollSnapAlign: 'start',
              backgroundColor: '#eef1f6',
              [screen.minTablet]: { height: '38vh' },
              [screen.desktop]: { height: '44vh' },
            },
          },
          downloadaction: {
            display: 'block',
            button: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              width: '100%',
              padding: '12px 0',
              border: 'none',
              borderRadius: '12px',
              color: '#fff',
              fontSize: '15px',
              fontWeight: 600,
              background: 'linear-gradient(90deg, #4f46e5, #3b82f6)',
              cursor: 'pointer',
              '&:hover': { filter: 'brightness(1.1)' },
              '&:active': { transform: 'scale(0.98)' },
              i: { fontSize: '18px' },
            },
            marginBottom: '16px',
          },
          steps: {
            display: 'flex',
            flex: '1 1 auto',
            flexDirection: 'column',
            background: '#fff',
            gap: '8px',
            overflow: 'scroll',
            margin: '0 -16px',
            padding: '0 16px 16px',
            step: {
              display: 'block',
              background: '#f4f8ff',
              border: '4px solid #e5cb62',
              instruction: {
                display: 'flex',
                alignItems: 'stretch',
                gap: '8px',
                count: {
                  flex: '0 0 auto',
                  width: '32px',
                  height: '32px',
                  lineHeight: '32px',
                  textAlign: 'center',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  background: '#e5cb62',
                  margin: '-4px 0 0 -4px',
                },
                p: {
                  margin: 0,
                  color: '#6b7280',
                  fontSize: '14px',
                  fontFamily: 'poppins',
                  lineHeight: 1.5,
                  h: {
                    padding: '0 2px',
                    color: '#468ae5',
                    fontWeight: 600,
                    margin: '0',
                    display: 'inline-block',
                    fontSize: 'inherit',
                  },
                },
              },
              img: { width: '100%', display: 'block', marginTop: '10px' },
            },
          },
        })}
      >
        <DownloadAppHeader close={props.close} />

        <Show when={!showInstallGuide()}>
          <screenshots>
            <For each={screenshots}>
              {(shot) => <img src={shot.src} alt={shot.alt()} loading='lazy' />}
            </For>
          </screenshots>

          <downloadaction>
            <button type='button' onClick={() => setShowInstallGuide(true)}>
              <i class='fas fa-download' aria-hidden='true' />
              {t('app.download.cta')}
            </button>
          </downloadaction>
        </Show>

        <Show when={showInstallGuide()}>
          <steps>
            <For each={steps}>
              {(step, index) => (
                <step>
                  <instruction>
                    <count>{index() + 1}</count>
                    <p
                      // app translations: may carry markup
                      // eslint-disable-next-line solid/no-innerhtml
                      innerHTML={step.text()}
                    />
                  </instruction>
                  <img src={step.img} loading='lazy' />
                </step>
              )}
            </For>
          </steps>
        </Show>
      </downloadpanel>
    </DrawerModal>
  );
};
