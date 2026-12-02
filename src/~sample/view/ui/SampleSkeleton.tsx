import { Component, css, For } from '@config/solidjs';

export const SampleSkeleton: Component<{ rows: number }> = (props) => (
  <skeleton
    class={css({
      display: 'grid',
      gap: '12px',
      skeletonrow: {
        display: 'block',
        height: '56px',
        borderRadius: '12px',
        backgroundColor: '#eef0f4',
      },
    })}
  >
    <For each={Array.from({ length: props.rows })}>
      {() => <skeletonrow />}
    </For>
  </skeleton>
);
