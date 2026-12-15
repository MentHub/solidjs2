import { Component, JSXElement } from '@config/solidjs';
import { FormError } from './FormError';

export const InputDate: Component<{
  label?: string | JSXElement;
  error?: string;
  value?: string;
  min?: string;
  max?: string;
  onChange: (value: string) => void;
}> = (props) => {
  return (
    <inputfield class='form-field'>
      <label>{props.label}</label>
      <input
        type='date'
        value={props.value || ''}
        min={props.min}
        max={props.max}
        onInput={(e) => props.onChange(e.currentTarget.value)}
        onChange={(e) => props.onChange(e.currentTarget.value)}
      />
      <FormError error={props.error} />
    </inputfield>
  );
};
