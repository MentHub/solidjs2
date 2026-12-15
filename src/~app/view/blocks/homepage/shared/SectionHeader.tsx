import { Component, JSX, css } from '@config/solidjs';
import { screen } from '@config/style';

import { hand, navy } from '~app/view/blocks/homepage/heroBanner/HeroContent';
import { textTypography } from '~app/view/typography/text';
import { BrushSwipe } from '~app/view/ui/BrushStroke';
import { BurstRays } from '~app/view/ui/BurstRays';

export const SectionHeader: Component<{
  label?: string;
  title: string;
  text?: string;
  children?: JSX.Element;
}> = (props) => {
  return (
    <sectionwrapper
      class={css({
        marginBottom: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
      })}
    >
      <div
        class={css({
          position: 'relative',
          display: 'flex',
          alignContent: 'center',
          justifyContent: 'center',
          gap: '0.2rem',
        })}
      >
        <BurstRays size={2} flip color='#ffe08a' rotate={60} />
        <sectionbadge
          class={css({
            display: 'inline-block',
            fontSize: '13px',
            fontWeight: '600',
            color: '#0d9488',
            fontFamily: 'Poppins, sans-serif',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            background: 'rgba(13, 148, 136, 0.1)',
            border: '1px solid #0d9488',
            borderRadius: '999px',
            padding: '0.3em 1em',
            marginBottom: '0.5rem',
          })}
        >
          {props.label}
        </sectionbadge>
        <BurstRays size={2} color='#ffe08a' rotate={60} />
      </div>
      <BrushSwipe
        color='rgb(230, 236, 244)'
        edges='both'
        wipe='once'
        class={css({
          display: 'inline-block',
          margin: '0 0 0.5rem',
        })}
      >
        <span
          class={css({
            fontFamily: hand,
            fontWeight: 800,
            color: navy,
            fontSize: '2.5rem',
            lineHeight: 1.25,
            [screen.mobile]: { fontSize: '1.35rem' },
          })}
          // app translations: may carry <br/>
          // eslint-disable-next-line solid/no-innerhtml
          innerHTML={props.title}
        />
      </BrushSwipe>
      {props.text && (
        <sectionsubtitle
          class={css({
            ...textTypography,
            display: 'block',
            margin: '0 auto 3.5rem',
            fontSize: '1rem',
            color: '#5b6470',
            maxWidth: '600px',
          })}
        >
          {props.text}
        </sectionsubtitle>
      )}
      {props.children}
    </sectionwrapper>
  );
};
