import { LocationStore } from '@app/data/store/Location.store';
import { loginHandler } from '@app/utils/loginHandler';
import { t } from '@config/i18n';
import { ErrorScreenBlock } from '../theme/ErrorScreenBlock';
import loginImage from './media/login.png';

export const AuthRequiredErrorScreen = () => {
  const { navigate } = LocationStore;
  return (
    <ErrorScreenBlock
      data={{
        title: t('app.error.not_logged_in'),
        button2Text: t('app.login_cta'),
        buttonText: t('app.home_cta'),
        image: loginImage,
      }}
      onButton2Click={loginHandler}
      onButtonClick={() => navigate('/')}
    />
  );
};
