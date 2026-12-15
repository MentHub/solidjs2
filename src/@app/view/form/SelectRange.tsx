import { Component, css } from '@config/solidjs';

export const SelectRange: Component<{
  min: number;
  max: number;
  step?: number;
  label: string;
  value: number;
  valueString: string;
  onChange: (value: number) => void;
}> = (props) => {
  const progress = () =>
    Math.min(((props.value - props.min) / (props.max - props.min)) * 100, 100);

  const handleInput = (e: InputEvent & { currentTarget: HTMLInputElement }) => {
    const newValue = parseFloat(e.currentTarget.value);
    props.onChange(newValue);
  };

  return (
    <selectrange class='form-field'>
      <label>{props.label}</label>
      <sliderbar
        class={css({
          display: 'block',
          position: 'relative',
          width: '90%',
          height: '8px',
          backgroundColor: '#e5e7eb',
          borderRadius: '9999px',
          overflow: 'visible',
          margin: '50px auto 0',
        })}
      >
        <barfilled
          class={css({
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            backgroundColor: '#7c3aed',
            borderRadius: '9999px',
            transition: 'width 0.4s ease-in-out',
          })}
          style={{ width: `${progress()}%` }}
        />
        <sliderknob
          class={css({
            position: 'absolute',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: '24px',
            height: '24px',
            backgroundColor: '#fff',
            borderRadius: '50%',
            border: '2px solid #7c3aed',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
            transition: 'left 0.4s ease-in-out',
          })}
          style={{ left: `${progress()}%` }}
        >
          <tooltip
            class={css({
              position: 'absolute',
              top: '-40px',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: '#7c3aed',
              color: 'white',
              fontSize: '10px',
              fontWeight: 'bold',
              padding: '4px 10px',
              borderRadius: '6px',
              whiteSpace: 'nowrap',
              '&::after': {
                content: '""',
                position: 'absolute',
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '0',
                height: '0',
                borderLeft: '6px solid transparent',
                borderRight: '6px solid transparent',
                borderTop: '6px solid #7c3aed',
              },
            })}
          >
            {props.valueString}
          </tooltip>
        </sliderknob>

        <input
          type='range'
          min={props.min}
          max={props.max}
          step={props.step ?? 1}
          value={props.value}
          onInput={handleInput}
          class={css({
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '24px',
            opacity: 0,
            cursor: 'pointer',
            appearance: 'none',
          })}
        />
      </sliderbar>
    </selectrange>
  );
};
