import { css } from '@config/solidjs';
import { BurstRays } from '~app/view/ui/BurstRays';
import { Heart } from '~app/view/ui/Heart';
import { Plane } from '~app/view/ui/Plain';
import { Star } from '~app/view/ui/Star';
import { SunSmile } from '~app/view/ui/SunSmile';

export const HowItWorksDecor = () => (
  <>
    <BurstRays
      size={3.2}
      color='#ffe08a'
      class={css({
        position: 'absolute',
        top: '18%',
        left: '-18px',
      })}
    />
    <SunSmile />
    <BurstRays
      size={3.2}
      flip
      color='#ffe08a'
      class={css({
        position: 'absolute',
        top: '26%',
        right: '-18px',
      })}
    />
    <BurstRays
      size={3.2}
      flip
      color='pink'
      class={css({
        position: 'absolute',
        bottom: '0%',
        right: '0px',
      })}
    />
    <BurstRays
      size={3.2}
      flip
      color='green'
      class={css({
        position: 'absolute',
        bottom: '0%',
        left: '0px',
      })}
    />
    <Star
      color='#7c3aed'
      class={css({
        top: '28%',
        right: '12%',
        width: '44px',
        height: '44px',
      })}
    />
    <Heart
      color='#ec4899'
      class={css({
        top: '52%',
        left: '6%',
        width: '36px',
        height: '36px',
      })}
    />
    <Plane
      color='#0ea5e9'
      class={css({
        top: '76%',
        right: '8%',
        width: '40px',
        height: '40px',
      })}
    />
  </>
);