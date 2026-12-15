import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import { CategoryImageBg } from '~app/view/blocks/homepage/category/CategoryImageBg';
import { CategoryTitleBg } from '~app/view/blocks/homepage/category/CategoryTitleBg';

export const CategoryCard: Component<{
  title: string;
  imageSrc: string;
  ring?: string;
  ringEdge?: string;
  label?: string;
  onClick?: () => void;
}> = (props) => {
  return (
    <article
      onClick={props.onClick}
      class={css({
        position: 'relative',
        width: '100%',
        maxWidth: '200px',
        [screen.minTablet]: { maxWidth: '248px' },
        [screen.mobile]: { maxWidth: '150px' },
        aspectRatio: '200 / 238',
        containerType: 'inline-size',
        cursor: props.onClick ? 'pointer' : 'default',
        transition: 'transform 0.25s ease',
        '&:hover': { transform: 'translateY(-4px)' },
      })}
    >
      <CategoryImageBg
        title={props.title}
        imageSrc={props.imageSrc}
        ring={props.ring}
        ringEdge={props.ringEdge}
      />
      <div
        class={css({
          position: 'absolute',
          top: '71%',
          left: '6%',
          width: '88%',
          height: '27%',
        })}
      >
        <CategoryTitleBg title={props.title} label={props.label} />
      </div>
    </article>
  );
};
