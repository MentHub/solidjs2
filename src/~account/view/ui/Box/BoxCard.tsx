import { Card } from '@app/view/theme/Card';
import { Component, css } from '@config/solidjs';

export const BoxCard: Component = (props) => {
  return (
    <Card
      tag='section'
      class={css({ fontSize: '14px' })}
    >
      {props.children}
    </Card>
  );
};
