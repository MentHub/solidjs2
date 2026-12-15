import { Component, JSXElement } from '@config/solidjs';
import { FormError } from './FormError';

export const Input: Component<{
  label?: string | JSXElement;
  error?: string;
  value?: string;
  onChange: (value: string) => void;
}> = (props) => {
  return (
    <inputfield class='form-field'>
      <label>{props.label}</label>
      <input
        type='text'
        value={props.value || ''}
        onInput={(e) => props.onChange(e.currentTarget.value)}
      />
      <FormError error={props.error} />
    </inputfield>
  );
};
