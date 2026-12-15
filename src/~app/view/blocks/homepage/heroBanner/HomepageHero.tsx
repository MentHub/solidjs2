import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import { HeroContent } from '~app/view/blocks/homepage/heroBanner/HeroContent';
import { FloatingBlob } from '~app/view/blocks/homepage/heroBanner/FloatingBlob';
import { HeroVisual } from '~app/view/blocks/homepage/heroBanner/HeroVisual';
import { SunSmile } from '~app/view/ui/SunSmile';
import cameraImg from '~app/view/media/camera.png';

export const HomepageHero: Component<{ imageSrc?: string }> = (props) => {
  return (
    <section
      class={css({
        position: 'relative',
        overflow: 'hidden',
        background:
          'linear-gradient(180deg, #e3f3fd 0%, #eef9ff 60%, #f4fbff 100%)',
        margin: '0 clamp(0.5rem, 2vw, 2rem)',
        marginBottom: 'clamp(1rem, 2vw, 2rem)',
        borderRadius: 'clamp(1rem, 2vw, 2rem)',
        boxSizing: 'border-box',
        display: 'grid',
        gridTemplateColumns: '1.05fr 1fr',
        alignItems: 'center',
        gap: 'clamp(1rem, 3vw, 3rem)',
        [screen.mobile]: {
          gridTemplateColumns: '1fr',
          textAlign: 'center',
        },
      })}
    >
      <FloatingBlob
        size='180px'
        color='rgba(207, 238, 194, 0.4)'
        radius='50%'
        position={{ top: '-60px', left: '-40px' }}
        duration='7s'
      />
      <FloatingBlob
        size='90px'
        color='rgba(18, 56, 89, 0.07)'
        radius='50%'
        position={{ bottom: '-55px', left: '-30px' }}
        duration='8s'
        delay='0.6s'
      />
      <FloatingBlob
        size='120px'
        color='rgba(31, 155, 240, 0.18)'
        radius='50%'
        position={{ bottom: '-70px', right: '-45px' }}
        duration='9s'
        delay='1s'
      />
      <FloatingBlob
        size='160px'
        color='rgba(255, 217, 26, 0.2)'
        radius='50%'
        position={{ top: '-90px', right: '-70px' }}
        duration='6.5s'
        delay='0.3s'
      />
      <SunSmile
        class={css({
          top: '30px',
          right: '40px',
          width: '92px',
          height: '92px',
          animation: 'floatBlob 6s ease-in-out infinite',
          [screen.mobile]: {
            top: '16px',
            right: '16px',
            width: '56px',
            height: '56px',
          },
        })}
      />
      <div
        class={css({
          position: 'absolute',
          bottom: '-30px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          pointerEvents: 'none',
        })}
      >
        <img
          src={cameraImg}
          alt=''
          class={css({
            width: '200px',
            height: '200px',
            objectFit: 'contain',

            [screen.mobile]: { width: '54px', height: '54px' },
          })}
        />
      </div>
      <HeroContent />
      <HeroVisual imageSrc={props.imageSrc} />
    </section>
  );
};
