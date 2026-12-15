import { Component, For, JSXElement, Loading, css } from '@config/solidjs';
import { LoadingBar } from './Loading';

export const ActionDropdown: Component<{
  title?: JSXElement;
  alignment?: 'left' | 'center' | 'right';
  onCancel: (e: Event) => void;
  select?: {
    value?: string;
    onSelect: (value: string) => void;
    options: { label?: string | JSXElement; value: string; color?: string }[];
  };
  list?: {
    items: {
      label: string | JSXElement;
      onClick: () => void;
      color?: string;
    }[];
  };
}> = (props) => {
  return (
    <Loading fallback={<LoadingBar />}>
      <close
        onClick={props.onCancel}
        class={css({
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.4)',
          zIndex: 9999,
        })}
      >
        <actionmenu
          class={css({
            position: 'fixed',
            zIndex: 10000,
            bottom: 'calc(env(safe-area-inset-bottom, 0px) + 8px)',
            left: '8px',
            right: '8px',
            fontSize: '20px',
            lineHeight: '30px',
            background: '#fff',
            borderRadius: '10px',
            textAlign: props.alignment ?? 'center',
            maxHeight: 'calc(100% - 120px)',
            actiontitle: {
              display: 'block',
              padding: '13px 13px 14px',
              background: '#e8eaf6',
              borderRadius: '10px 10px 0 0',
            },
            dropdown: {
              display: 'block',
              maxHeight: 'calc(100% - 57px)',
              overflowY: 'auto',
            },
            action: {
              display: 'block',
              padding: '13px 13px 14px',
              borderTop: '1px solid rgba(0,0,0,0.4)',
              i: {
                width: '36px',
                display: 'inline-block',
                fontSize: '18px',
              },
            },
          })}
        >
          {props.title && <actiontitle>{props.title}</actiontitle>}
          <dropdown>
            <For each={props.select?.options}>
              {(option) => (
                <action
                  onClick={() => props.select!.onSelect(option.value)}
                  class='click'
                  style={{
                    color: option.color || '#000',
                    'font-weight':
                      option.value === props.select!.value ? 'bold' : 'normal',
                  }}
                >
                  {option.label || option.value}
                </action>
              )}
            </For>
            <For each={props.list?.items}>
              {(item) => (
                <action
                  onClick={item.onClick}
                  class='click'
                  style={{ color: item.color || '#000' }}
                >
                  {item.label}
                </action>
              )}
            </For>
          </dropdown>
        </actionmenu>
      </close>
    </Loading>
  );
};
