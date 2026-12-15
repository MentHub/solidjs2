import { Topbar } from '@app/view/nav/Topbar';
import { t } from '@config/i18n';
import { Component } from '@config/solidjs';

export const SavedActivitiesTopbar: Component = () => {
  return (
    <Topbar>
      <b>{t('activities.saved.topbar.title')}</b>
    </Topbar>
  );
};
