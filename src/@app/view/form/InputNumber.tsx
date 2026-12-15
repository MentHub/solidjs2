import { Component } from '@config/solidjs';
import { FormError } from './FormError';

export const InputNumber: Component<{
  label: string;
  error?: string;
  value?: number;
  onChange: (value: number | undefined) => void;
}> = (props) => {
  return (
    <inputyear class='form-field'>
      <label>{props.label}</label>
      <input
        type='number'
        value={props.value || ''}
        onInput={(e) =>
          props.onChange(
            e.currentTarget.value ? +e.currentTarget.value : undefined
          )
        }
      />{' '}
      <FormError error={props.error} />
    </inputyear>
  );
};
