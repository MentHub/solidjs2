import { t } from '@config/i18n';
import { Component } from '@config/solidjs';

export const ErrorCard: Component<{
  parameter: TStoreResponse;
}> = (props) => {
  return (
    <>
      {t('app.error.error')} {props.parameter?.message}
      <br />
      {props.parameter?.reFetch && (
        <button onClick={props.parameter.reFetch}>
          {t('app.error.retry')}
        </button>
      )}
    </>
  );
};
