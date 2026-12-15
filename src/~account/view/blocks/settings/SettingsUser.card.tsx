import { logifyPopup } from '@app/utils/logifyPopup';
import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';
import { BoxCard } from '~account/view/ui/Box/BoxCard';
import { BoxHeading } from '~account/view/ui/Box/BoxHeading';
import { BoxItems } from '~account/view/ui/Box/BoxItems';

export const SettingsUserCard: Component<{
  name?: string;
  picture?: string;
}> = (props) => {
  return (
    <BoxCard>
      <BoxHeading>
        {t('account.settings.account')} <i class='fa fa-id-card' />
      </BoxHeading>
      <BoxItems>
        <item>
          <key>{t('account.settings.account_name')}</key>
          <edit
            class='click'
            onClick={() => {
              logifyPopup('edit=name');
            }}
          >
            <i class='fa fa-pencil-alt' />
          </edit>
          <value>{props.name}</value>
        </item>
        <item>
          <key>{t('account.settings.account_picture')}</key>
          <edit
            class='click'
            onClick={() => {
              logifyPopup('edit=picture');
            }}
          >
            <i class='fa fa-pencil-alt' />
          </edit>
          <value>
            <img
              class={css({
                height: '100px',
                width: '100px',
                borderRadius: '50%',
              })}
              src={props.picture}
            />
          </value>
        </item>
      </BoxItems>
    </BoxCard>
  );
};
