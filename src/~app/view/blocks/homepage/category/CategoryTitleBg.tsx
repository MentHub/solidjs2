import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import { CategoryLabelBg } from '~app/view/ui/CategoryLabelBg';

export const CategoryTitleBg: Component<{
  title: string;
  label?: string;
  text?: string;
}> = (props) => {
  const label = () => props.label ?? '#FF7A1A';
  return (
    <div
      class={css({
        position: 'relative',
        width: '100%',
        height: '100%',
      })}
    >
      <CategoryLabelBg
        color={label()}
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
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
color: props.text ?? '#fff',
            fontWeight: 800,
            fontSize: '21px',
            letterSpacing: '0.3px',
            textShadow: '0 1px 2px rgba(0,0,0,0.15)',
            fontFamily: 'Poppins,sans-serif',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            padding: '0 12px',
            boxSizing: 'border-box',
            '@supports (font-size: 1cqw)': { fontSize: '10.5cqw' },
            [screen.mobile]: { fontSize: '15px', padding: '0 8px' },
        })}
      >
        {props.title}
      </div>
    </div>
  );
};
