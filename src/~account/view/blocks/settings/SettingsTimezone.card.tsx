import { logifyPopup } from '@app/utils/logifyPopup';
import { t } from '@config/i18n';
import { timezoneName } from '@config/intl';
import { Component } from '@config/solidjs';
import { BoxCard } from '~account/view/ui/Box/BoxCard';
import { BoxHeading } from '~account/view/ui/Box/BoxHeading';
import { BoxItems } from '~account/view/ui/Box/BoxItems';

export const SettingsTimezoneCard: Component<{
  timezone: TTimezoneISO;
  hideHeading?: boolean;
}> = (props) => {
  return (
    <BoxCard>
      {!props.hideHeading && (
        <BoxHeading>
          {t('account.settings.timezone')} <i class='fa fa-globe-americas' />
        </BoxHeading>
      )}
      <BoxItems hideTopBorder={props.hideHeading}>
        <item>
          <key>{t('account.settings.account_timezone')}</key>
          <edit
            class='click'
            onClick={() => {
              logifyPopup('edit=timezone');
            }}
          >
            <i class='fa fa-pencil-alt' />
          </edit>
          <value>
            {timezoneName(props.timezone, 'long')} (
            {timezoneName(props.timezone, 'short')})
          </value>
        </item>
      </BoxItems>
    </BoxCard>
  );
};
