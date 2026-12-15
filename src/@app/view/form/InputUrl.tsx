import { Component } from '@config/solidjs';
import { FormError } from './FormError';

export const InputUrl: Component<{
  label: string;
  error?: string;
  value?: string;
  onChange: (value: string) => void;
}> = (props) => {
  return (
    <inputurl class='form-field'>
      <label>{props.label}</label>
      <input
        type='text'
        value={props.value || ''}
        onInput={(e) => props.onChange(e.currentTarget.value)}
      />
      <FormError error={props.error} />
    </inputurl>
  );
};
