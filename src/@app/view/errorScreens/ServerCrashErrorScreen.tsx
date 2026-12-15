import { ErrorScreenBlock } from '@app/view/theme/ErrorScreenBlock';
import { t } from '@config/i18n';
import { useNavigate } from '@config/solidjs';
import serverCrashOne from './media/server-crash-1.png';
import serverCrashTwo from './media/server-crash-2.png';
import serverCrashThree from './media/server-crash-3.png';

interface ScreenData {
  title: string;
  headline: string;
  buttonText: string;
  image: string;
}

export const ServerCrashErrorScreen = () => {
  const navigate = useNavigate();

  const screenDataList: ScreenData[] = [
    {
      headline: t('app.error.server_down_1'),
      title: t('app.error.server_down_title_1'),
      buttonText: t('app.goback_cta'),
      image: serverCrashOne,
    },
    {
      headline: t('app.error.server_down_2'),
      title: t('app.error.server_down_title_2'),
      buttonText: t('app.goback_cta'),
      image: serverCrashTwo,
    },
    {
      headline: t('app.error.server_down_3'),
      title: t('app.error.server_down_title_3'),
      buttonText: t('app.goback_cta'),
      image: serverCrashThree,
    },
  ];

  return (
    <ErrorScreenBlock
      data={screenDataList[Math.floor(Math.random() * screenDataList.length)]}
      onButtonClick={() => navigate(-1)}
    />
  );
};
