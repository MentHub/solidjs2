import { Component, Show, css } from '@config/solidjs';
import { screen } from '@config/style';

export const HeroVisual: Component<{ imageSrc?: string }> = (props) => {
  return (
    <div
      class={css({
        position: 'relative',
        width: '100%',
        height: 'clamp(300px, 42vw, 560px)',
        [screen.mobile]: {
          height: 'clamp(200px, 55vw, 320px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        zIndex: 1,
      })}
    >
      <div
        class={css({
          width: '100%',
          height: '100%',
          [screen.mobile]: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
          },
        })}
      >
        <Show when={props.imageSrc}>
          {(src) => (
            <img
              src={src()}
              alt=''
              class={css({
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'bottom center',
                [screen.mobile]: {
                  width: 'auto',
                  maxWidth: '100%',
                  height: '100%',
                  objectPosition: 'center bottom',
                },
              })}
              onError={(e) =>
                ((e.currentTarget as HTMLImageElement).style.display = 'none')
              }
            />
          )}
        </Show>
      </div>
    </div>
  );
};
