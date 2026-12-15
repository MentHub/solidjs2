import { TAppLocale } from '@app/locale';
import { t } from '@config/i18n';
import { languageName } from '@config/intl';
import { Component } from '@config/solidjs';
import { BoxCard } from '~account/view/ui/Box/BoxCard';
import { BoxHeading } from '~account/view/ui/Box/BoxHeading';
import { BoxItems } from '~account/view/ui/Box/BoxItems';

export const SettingsAppCard: Component<{
  language: TAppLocale;
  onLanguageChange: () => void;
}> = (props) => {
  return (
    <BoxCard>
      <BoxHeading>
        {t('account.settings.language')} <i class='fa fa-language' />
      </BoxHeading>
      <BoxItems>
        <item>
          <key>{t('account.settings.app_language')}</key>
          <edit class='click' onClick={props.onLanguageChange}>
            <i class='fa fa-pencil-alt' />
          </edit>
          <value>{languageName(props.language, props.language)}</value>
        </item>
      </BoxItems>
    </BoxCard>
  );
};
