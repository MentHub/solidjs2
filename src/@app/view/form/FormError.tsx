import { t } from '@config/i18n';
import { Component, Loading } from '@config/solidjs';

export const FormError: Component<{
  error?: string;
  hide?: boolean;
}> = (props) => {
  return (
    <Loading>
      {props.error && !props.hide && <error>{t(props.error)}</error>}
    </Loading>
  );
};
