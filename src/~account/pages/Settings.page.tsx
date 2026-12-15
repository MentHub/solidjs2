import { AppStore } from '@app/data/store/App.store';
import { Component, css } from '@config/solidjs';
import { SettingsTopbar } from '../view/blocks/Settings.topbar';
import { SettingsAppCard } from '../view/blocks/settings/SettingsApp.card';
import { SettingsTimezoneCard } from '../view/blocks/settings/SettingsTimezone.card';
import { SettingsUserCard } from '../view/blocks/settings/SettingsUser.card';

export const SettingsPage: Component = () => {
  const { appStore, setAppStore } = AppStore;

  return (
    <account class={css({ display: 'block' })}>
      <SettingsTopbar />
      <SettingsUserCard
        name={appStore.state.user?.name}
        picture={appStore.state.user?.pic[360]}
      />
      <SettingsAppCard
        language={appStore.state.i18n.language}
        onLanguageChange={() =>
          setAppStore('state', 'i18n', 'languageInit', false)
        }
      />
      <SettingsTimezoneCard timezone={appStore.state.i18n.timezone} />
    </account>
  );
};
