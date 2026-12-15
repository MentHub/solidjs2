import { Topbar } from '@app/view/nav/Topbar';
import { t } from '@config/i18n';
import { Component } from '@config/solidjs';

export const SettingsTopbar: Component = () => {
  return (
    <Topbar>
      <b>{t('account.settings.account')}</b>
    </Topbar>
  );
};
