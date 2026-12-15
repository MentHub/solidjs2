import { Component, css, For } from '@config/solidjs';

export interface StepsProps {
  step: number;
  labels: string[];
  onSelect?: (index: number) => void;
}

export const Steps: Component<StepsProps> = (props) => {
  return (
    <div
      class={css({
        background: '#EBEFF9',
        borderRadius: '20px 20px 0 0',
      })}
    >
      <steps
        class={css({
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          padding: '20px 0',
          maxWidth: '800px',

          margin: '0 auto',
          borderRadius: '20px 20px 0 0',
          background: '#EBEFF9',
          step: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            flex: 1,
            i: {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '2px solid #dcdcdc',
              background: '#EFEFEF',
              zIndex: 2,
              position: 'relative',
              fontStyle: 'normal',
              color: '#3355aa',
              fontWeight: 'bold',
            },
            name: {
              marginTop: '8px',
              fontSize: '12px',
              fontFamily: 'poppins',
              color: '#123859',
              textAlign: 'center',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              top: '18px',
              left: 'calc(50% + 18px)',
              right: '-50%',
              height: '2px',
              background: 'transparent',
              borderTop: '2px dotted #000000',
              zIndex: 1,
            },
            '&:last-child::after': { display: 'none' },
            '&.clickable': { cursor: 'pointer' },
          },
          '.previous i': {
            background: '#3355aa',
            borderColor: '#3355aa',
            color: '#fff',
          },
          '.active i': {
            background: '#BADCFA',
            borderColor: '#123859',
            color: '#000',
          },
        })}
      >
        <For each={props.labels}>
          {(label, index) => (
            <step
              class={[index() < props.step
                  ? 'previous'
                  : index() === props.step
                  ? 'active'
                  : 'next', { clickable: !!props.onSelect }]}
              onClick={() => props.onSelect?.(index())}
            >
              <i>{index() + 1}</i>
              <name>{label}</name>
            </step>
          )}
        </For>
      </steps>
    </div>
  );
};
