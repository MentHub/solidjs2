import { Component, css, onCleanup, untrack } from '@config/solidjs';
import type { DotLottie } from '@lottiefiles/dotlottie-web';

interface ScreenData {
  title: string;
  headline?: string;
  buttonText: string;
  button2Text?: string;
  image: string;
  lottie?: string;
}

export const ErrorScreenBlock: Component<{
  data: ScreenData;
  onButtonClick?: () => void;
  onButton2Click?: () => void;
  buttonMarginTop?: string;
}> = (props) => {
  let dotLottie: DotLottie | undefined;
  onCleanup(() => dotLottie?.destroy());

  return (
    <errorscreen
      class={css({
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '60px 20px',
        gap: '15px',
      })}
    >
      {props.data.lottie ? (
        <canvas
          ref={(el) => {
            if (!el) return;
            // read once: the player starts with it
            const src = untrack(() => props.data.lottie!);
            // ~300 kB player: loaded only when an animation is shown
            void import('@lottiefiles/dotlottie-web').then((lottie) => {
              if (!el.isConnected) return;
              dotLottie = new lottie.DotLottie({
                canvas: el,
                src,
                autoplay: true,
                loop: true,
              });
            });
          }}
          class={css({
            width: '100%',
            maxWidth: '400px',
            aspectRatio: '1089 / 849',
          })}
        />
      ) : (
        <img
          src={props.data.image}
          alt='illustration'
          class={css({
            width: '200px',
            height: 'auto',
          })}
        />
      )}
      {props.data.headline && (
        <p
          class={css({
            fontSize: '16px',
            color: '#000000',
          })}
          // app translations: may carry <br/>
          // eslint-disable-next-line solid/no-innerhtml
          innerHTML={props.data.headline}
        />
      )}
      <p
        class={css({
          fontSize: '18px',
          fontWeight: '600',
          color: '#123859',
        })}
        // app translations: may carry <br/>
        // eslint-disable-next-line solid/no-innerhtml
        innerHTML={props.data.title}
      />
      <div
        class={css({
          display: 'flex',
          flexDirection: 'row',
          gap: '8px',
          marginTop: props.buttonMarginTop ?? '18px',
        })}
      >
        <button
          class={css({
            backgroundColor: 'transparent',
            border: '1px solid #123859',
            borderRadius: '6px',
            padding: '5px 50px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            color: '#123859',
            '&:hover': {
              backgroundColor: '#123859',
              color: 'white',
            },
          })}
          onClick={props.onButtonClick}
        >
          {props.data.buttonText}
        </button>

        {props.data.button2Text && (
          <button
            class={css({
              backgroundColor: '#123859',
              border: '1px solid #123859',
              borderRadius: '6px',
              padding: '5px 50px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              color: '#ffff',
            })}
            onClick={props.onButton2Click}
          >
            {props.data.button2Text}
          </button>
        )}
      </div>
    </errorscreen>
  );
};
