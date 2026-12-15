import { language_codes, languageName } from '@config/intl';
import { Component, For } from '@config/solidjs';
import { FormError } from './FormError';

export const SelectLanguage: Component<{
  label: string;
  value?: string;
  error?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  filter?: string[];
}> = (props) => {
  return (
    <selectlanguage class='form-field'>
      <label>{props.label}</label>

      <select
        disabled={props.disabled}
        value={props.value}
        onChange={(e) => props.onChange(e.currentTarget.value)}
      >
        <For
          each={language_codes.filter(
            (code) => !props.filter || props.filter.includes(code)
          )}
        >
          {(code) => <option value={code}>{languageName(code, code)}</option>}
        </For>
      </select>

      <FormError error={props.error} />
    </selectlanguage>
  );
};
