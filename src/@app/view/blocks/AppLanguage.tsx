import { updateAppLanguage } from '@app/data/api/patch';
import { AppStore } from '@app/data/store/App.store';
import { TAppLocale, appLocales } from '@app/locale';
import { handleApi } from '@config/axios';
import { t } from '@config/i18n';
import { languageName } from '@config/intl';
import { Component } from '@config/solidjs';
import { ActionDropdown } from '../theme/ActionDropdown';

type Option = {
  label?: string;
  value: string;
  color?: string;
};
export const AppLanguage: Component<{
  value?: string;
  onChange: (value: TAppLocale) => void;
}> = (props) => {
  const { appStore } = AppStore;

  // a function: the highlighted language follows `props.value`
  const options = (): Option[] =>
    appLocales.map((code) => ({
      value: code,
      label: languageName(code, code),
      color: props.value === code ? '#000' : '#888',
    }));

  const updateLanguage = (language: TAppLocale) => {
    if (appStore.state.loggedIn !== true) return;

    handleApi({
      route: updateAppLanguage({ body: { language } }),
      setResponse: () => {},
    });
  };

  return (
    <ActionDropdown
      title={t('app.select_language')}
      onCancel={(e) => {
        if (e.target === e.currentTarget && props.value)
          props.onChange(props.value as TAppLocale);
      }}
      select={{
        onSelect: (value) => {
          updateLanguage(value as TAppLocale);
          props.onChange(value as TAppLocale);
        },
        get options() {
          return options();
        },
        value: props.value,
      }}
    />
  );
};
