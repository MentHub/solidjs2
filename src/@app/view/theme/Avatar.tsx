import { fileUrl } from '@app/utils/fileUrl';
import { getInitials } from '@app/utils/getInitials';
import { Component, createSignal, Show, css } from '@config/solidjs';

type Props = {
  name: string;
  src?: string;
  size?: number;
  fontSize?: number;
};

export const Avatar: Component<Props> = (props) => {
  const size = () => props.size || 40;
  const fontSize = () => props.fontSize || 14;
  const [hasError, setHasError] = createSignal(false);

  const hasSrc = () => props.src && props.src.trim() !== '';
  const showImage = () => hasSrc() && !hasError();

  return (
    <avatar
      class={css({
        width: `${size()}px`,
        height: `${size()}px`,
        borderRadius: '50%',
        overflow: 'hidden',
        backgroundColor: '#E5E7EB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      })}
    >
      <Show when={showImage()} fallback={<Initials name={props.name} fontSize={fontSize()} />}>
        <img
          src={fileUrl(props.src!)}
          onError={() => setHasError(true)}
          class={css({
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          })}
        />
      </Show>
    </avatar>
  );
};

const Initials: Component<{ name: string; fontSize: number }> = (props) => (
  <initials
    class={css({
      fontSize: `${props.fontSize}px`,
      fontWeight: 600,
      color: '#666',
    })}
  >
    {getInitials(props.name)}
  </initials>
);
