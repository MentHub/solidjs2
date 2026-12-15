import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';

export const ContainerWidth: Component<{ notLoggedin?: boolean }> = (props) => {
  const px = {
    leftBar: 72,
    bigGap: 25,
    maxWidth: 1140,
  };

  return (
    <containerwidth
      class={css({
        display: 'block',
        margin: '0 auto',
        maxWidth: `${px.maxWidth}px`,
        // leftbar overlap margin adjustment
        [`${screen.minTablet} and (max-width: ${px.maxWidth + 2 * (px.leftBar + px.bigGap)}px)`]:
          {
            marginLeft: props.notLoggedin ? 0 : `${px.leftBar + px.bigGap}px`,
            marginRight: props.notLoggedin ? 0 : `${px.bigGap}px`,
          },
      })}
    >
      {props.children}
    </containerwidth>
  );
};
