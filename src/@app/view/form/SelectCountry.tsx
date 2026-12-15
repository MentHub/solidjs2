import { AppStore } from '@app/data/store/App.store';
import { t } from '@config/i18n';
import { country_codes, countryName } from '@config/intl';
import { Component, createMemo, For } from '@config/solidjs';
import { FormError } from './FormError';

export const SelectCountry: Component<{
  label: string;
  error?: string;
  value?: string;
  onChange: (value: string) => void;
}> = (props) => {
  const { appStore } = AppStore;

  const countries = createMemo(() => {
    const ln = appStore.state.i18n.language;
    return country_codes
      .map((cc) => ({ cc, name: countryName(cc, ln) }))
      .sort((a, b) => a.name.localeCompare(b.name, ln));
  });

  return (
    <selectcountry class='form-field'>
      <label>{props.label}</label>

      <select
        value={props.value || ''}
        onChange={(e) => props.onChange(e.currentTarget.value)}
      >
        <option value=''>{t('app.country.select_country_label')}</option>
        <For each={countries()}>
          {(country) => <option value={country.cc}>{country.name}</option>}
        </For>
      </select>

      <FormError error={props.error} />
    </selectcountry>
  );
};
