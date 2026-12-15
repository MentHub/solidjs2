import { ErrorScreenBlock } from '@app/view/theme/ErrorScreenBlock';
import { t } from '@config/i18n';
import {
  Component,
  httpStatus,
  Meta,
  Title,
  useNavigate,
} from '@config/solidjs';

/**
 * 404 page body. SSR: the response is sent with status 404 (when rendered
 * before the head is flushed: outside `<Loading>`, or under a `deferStream`
 * or `createHandleApiResource(…, { ssr: true })` read), so search engines
 * drop the URL instead of indexing a soft 404.
 */
export const NotFoundErrorScreen: Component<{ message?: string }> = (props) => {
  httpStatus(404);
  const navigate = useNavigate();

  return (
    <>
      <Title>{t('app.error.not_found')}</Title>
      <Meta name='robots' content='noindex' />
      <ErrorScreenBlock
        data={{
          title: props.message || t('app.error.not_found'),
          buttonText: t('app.home_cta'),
          image: '',
          lottie: `/media/page-not-found.lottie`,
        }}
        buttonMarginTop='0px'
        onButtonClick={() => navigate('/app')}
      />
    </>
  );
};
