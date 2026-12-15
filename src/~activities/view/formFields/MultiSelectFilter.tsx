import { t } from '@config/i18n';
import { Component, For, Show, css } from '@config/solidjs';
import { useFilterDropdown } from './useFilterDropdown';

export type TMultiSelectOption = {
  value: string;
  label: string;
};

export const MultiSelectFilter: Component<{
  label: string;
  options: TMultiSelectOption[];
  value?: string[];
  placeholder?: string;
  onChange: (value: string[]) => void;
}> = (props) => {
  const { open, setOpen, menuRect, setRootRef } = useFilterDropdown(
    undefined,
    220
  );

  const selected = () => props.value ?? [];

  const availableOptions = () =>
    props.options.filter((option) => !selected().includes(option.value));

  const labelFor = (value: string) =>
    props.options.find((option) => option.value === value)?.label ?? value;

  const add = (value: string) => {
    if (selected().includes(value)) return;
    props.onChange([...selected(), value]);
    setOpen(true);
  };

  const remove = (value: string) => {
    props.onChange(selected().filter((item) => item !== value));
  };

  return (
    <div
      ref={setRootRef}
      class={css({
        display: 'flex',
        flexDirection: 'column',
        flex: '0 0 auto',
        minWidth: 0,
        position: 'relative',
      })}
    >
      <label
        class={css({
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.02em',
          color: '#8a92a3',
          marginBottom: '6px',
          paddingLeft: '2px',
        })}
      >
        {props.label}
      </label>

      <control
        role='button'
        tabindex='0'
        aria-haspopup='listbox'
        aria-expanded={(open()) ? 'true' : 'false'}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setOpen((value) => !value);
          }
        }}
        class={css({
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'nowrap',
          gap: '6px',
          minWidth: '140px',
          minHeight: '36px',
          boxSizing: 'border-box',
          border: '1px solid #e3e7ee',
          borderRadius: '999px',
          padding: '4px 30px 4px 12px',
          position: 'relative',
          overflow: 'hidden',
          fontSize: '13px',
          color: '#14213d',
          backgroundColor: 'white',
          cursor: 'pointer',
          '&:hover': { borderColor: '#c7ced9' },
          '&[aria-expanded="true"]': { borderColor: '#14213d' },

          placeholder: {
            flex: '1',
            minWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: '#8a92a3',
          },

          chip: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            flex: 'none',
            maxWidth: '140px',
            padding: '2px 4px 2px 8px',
            borderRadius: '999px',
            backgroundColor: '#eef2f8',
            color: '#14213d',
            fontSize: '12px',
            fontWeight: 600,
            span: {
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            },
            button: {
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
              width: '16px',
              height: '16px',
              padding: 0,
              border: 'none',
              borderRadius: '999px',
              backgroundColor: 'transparent',
              color: '#5b6578',
              cursor: 'pointer',
              '&:hover': { backgroundColor: '#dbe3ee' },
              i: { fontSize: '9px' },
            },
          },
          '& > i': {
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '10px',
            color: '#8a92a3',
            transition: 'transform 0.2s',
          },
          '&[aria-expanded="true"] > i': {
            transform: 'translateY(-50%) rotate(180deg)',
          },
        })}
      >
        <Show when={!selected().length}>
          <placeholder>
            {props.placeholder ?? t('activities.filters.select')}
          </placeholder>
        </Show>
        <For each={selected()}>
          {(value) => (
            <chip>
              <span>{labelFor(value)}</span>
              <button
                type='button'
                aria-label={labelFor(value)}
                onClick={(event) => {
                  event.stopPropagation();
                  remove(value);
                }}
              >
                <i class='fa fa-times' aria-hidden='true' />
              </button>
            </chip>
          )}
        </For>
        <i class='fa fa-chevron-down' aria-hidden='true' />
      </control>

      <Show when={open() && menuRect()}>
        <div
          role='listbox'
          aria-multiselectable='true'
          style={{
            top: `${menuRect()!.top}px`,
            left: `${menuRect()!.left}px`,
            width: `${menuRect()!.width}px`,
          }}
          class={css({
            position: 'fixed',
            zIndex: 20,
            maxHeight: '240px',
            overflowY: 'auto',
            padding: '6px',
            border: '1px solid #e3e7ee',
            borderRadius: '12px',
            backgroundColor: 'white',
            boxShadow: '0 12px 30px rgba(20, 33, 61, 0.14)',
            button: {
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              width: '100%',
              padding: '8px 10px',
              border: 'none',
              borderRadius: '8px',
              backgroundColor: 'transparent',
              color: '#14213d',
              fontSize: '13px',
              textAlign: 'left',
              cursor: 'pointer',
              '&:hover': { backgroundColor: '#f3f5f9' },
            },
          })}
        >
          <For each={availableOptions()}>
            {(option) => (
              <button
                type='button'
                role='option'
                onClick={(event) => {
                  event.stopPropagation();
                  add(option.value);
                }}
              >
                <span>{option.label}</span>
              </button>
            )}
          </For>
        </div>
      </Show>
    </div>
  );
};

export default MultiSelectFilter;
