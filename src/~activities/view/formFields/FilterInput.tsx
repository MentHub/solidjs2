import { Component, css } from '@config/solidjs';

export const FilterInput: Component<{
  label: string;
  type?: string;
  value?: string | number;
  placeholder?: string;
  width?: string;
  min?: string;
  max?: string;
  step?: string;
  onInput: (value: string) => void;
}> = (props) => {
  return (
    <div
      class={css({
        display: 'flex',
        flexDirection: 'column',
        flex: '0 0 auto',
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
      <input
        type={props.type || 'text'}
        value={props.value ?? ''}
        placeholder={props.placeholder}
        min={props.min}
        max={props.max}
        step={props.step}
        onInput={(e) => props.onInput(e.currentTarget.value)}
        class={css({
          flex: '0 0 auto',
          width: props.width || 'auto',
          minWidth: 0,
          height: '36px',
          boxSizing: 'border-box',
          border: '1px solid #e3e7ee',
          outline: 'none',
          borderRadius: '999px',
          padding: '0 14px',
          fontSize: '13px',
          color: '#14213d',
          backgroundColor: 'white',
          '&:focus': { borderColor: '#14213d' },
          '::placeholder': { color: '#9aa1ad' },
        })}
      />
    </div>
  );
};

export default FilterInput;