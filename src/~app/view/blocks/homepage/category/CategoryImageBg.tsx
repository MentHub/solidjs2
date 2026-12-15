import { Component, Show, createSignal, css } from '@config/solidjs';
import { CategoryRing } from '~app/view/ui/CategoryRing';

export const CategoryImageBg: Component<{
  title: string;
  imageSrc: string;
  ring?: string;
  ringEdge?: string;
}> = (props) => {
  const ring = () => props.ring ?? '#FFC933';
  const ringEdge = () => props.ringEdge ?? '#FFB300';
  const [imgOk, setImgOk] = createSignal(true);
  return (
    <div
      class={css({
        position: 'relative',
        width: '100%',
        aspectRatio: '1',
      })}
    >
      <CategoryRing
        ring={ring()}
        ringEdge={ringEdge()}
        class={css({
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        })}
      />

      <div
        class={css({
          position: 'absolute',
          top: '11%',
          left: '11%',
          width: '78%',
          aspectRatio: '1',
          height: 'auto',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '5px solid #fff',
          boxSizing: 'border-box',
          boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
          background: ring(),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        })}
      >
        <Show
          when={imgOk()}
          fallback={
            <span
              class={css({
                color: '#fff',
                fontWeight: 800,
                fontSize: '44px',
                fontFamily: 'Poppins,sans-serif',
                '@supports (font-size: 1cqw)': { fontSize: '24cqw' },
              })}
            >
              {props.title.charAt(0)}
            </span>
          }
        >
          <img
            src={props.imageSrc}
            alt={props.title}
            class={css({
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            })}
            onError={() => setImgOk(false)}
          />
        </Show>
      </div>
    </div>
  );
};
