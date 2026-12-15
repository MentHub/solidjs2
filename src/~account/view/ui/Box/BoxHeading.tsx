import { Component, Show, css } from '@config/solidjs';

export const BoxHeading: Component<{
  onAddNew?: () => void;
}> = (props) => {
  return (
    <>
      <Show when={props.onAddNew}>
        <add
          onClick={props.onAddNew}
          class={css({
            float: 'right',
            marginRight: '8px',
            cursor: 'pointer',
          })}
        >
          <i class='fa fa-plus' />
        </add>
      </Show>
      <heading
        class={css({
          display: 'block',
          fontSize: '16px',
          fontWeight: 600,
          lineHeight: '24px',
          marginBottom: '8px',
          '& > i': { float: 'left', lineHeight: '24px', width: '28px' },
        })}
      >
        {props.children}
      </heading>
    </>
  );
};
