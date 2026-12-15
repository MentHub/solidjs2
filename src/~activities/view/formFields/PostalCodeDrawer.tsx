import { DrawerModal } from '@app/view/theme/DrawerModal';
import { handleApi } from '@config/axios';
import { t } from '@config/i18n';
import {
  Component,
  css,
  onBrowser,
  Show,
  validateRequestOrSetStoreError,
} from '@config/solidjs';
import { ZActivityPostalCheckPostalCode } from '@schema/activity';
import { checkPostalCode } from '~activities/data/api/get';
import { ActivityStore } from '~activities/data/store/Activity.store';

export const PostalCodeDrawer: Component<{
  close: () => void;
  initialValue?: string;
  onSaved: (postalCode: string) => void;
}> = (props) => {
  const { activityStore, setActivityStore } = ActivityStore;

  const postalForm = {
    reset: () => {
      setActivityStore('form', 'postalCheck', {
        isRequestError: false,
        isReady: true,
        message: undefined,
        error: undefined,
        request: {
          params: {
            countryId: activityStore.state.fixed.country ?? 'CA',
            postalCode: props.initialValue ?? '',
          },
        },
      });
    },
    validate: () => {
      return validateRequestOrSetStoreError(
        setActivityStore,
        ['form', 'postalCheck'],
        activityStore.form.postalCheck.request,
        ZActivityPostalCheckPostalCode.req
      );
    },
    submit: () => {
      const request = postalForm.validate();
      if (!request) return;

      handleApi({
        route: checkPostalCode(request),
        setResponse: (responseBody) => {
          setActivityStore('form', 'postalCheck', responseBody);

          if (responseBody.data) {
            if (responseBody.data.available) {
              props.onSaved(request.params.postalCode);
              props.close();
            } else {
              setActivityStore('form', 'postalCheck', {
                message: t('app.events.filters.postal_code.not_available'),
              });
            }
          }
        },
      });
    },
  };

  // browser only: a form is filled in once the page is live
  onBrowser(() => {
    if (!activityStore.form.postalCheck.request) postalForm.reset();
  });

  const fieldError = () => {
    const err = activityStore.form.postalCheck.error?.request;
    const msg = err?.['params.postalCode'] ?? err?.['params.countryId'];
    return msg ? t(msg) : undefined;
  };

  return (
    <DrawerModal close={props.close} closeOnOutsideClick={false}>
      <div
        class={css({
          padding: '16px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
        })}
      >
        <div
          class={css({
            fontSize: '16px',
            fontWeight: 500,
            color: '#212121',
            marginBottom: '16px',
          })}
        >
          {props.initialValue
            ? t('app.events.filters.postal_code.change')
            : t('app.events.filters.postal_code')}
        </div>
        <input
          type='text'
          value={
            activityStore.form.postalCheck.request?.params.postalCode ?? ''
          }
          onInput={(e) =>
            setActivityStore(
              'form',
              'postalCheck',
              'request',
              'params',
              'postalCode',
              e.currentTarget.value
            )
          }
          placeholder={t('app.events.filters.pincode')}
          class={css({
            display: 'block',
            width: '100%',
            height: '36px',
            boxSizing: 'border-box',
            border: '1px solid #d8dce2',
            outline: 'none',
            borderRadius: '999px',
            padding: '0 14px',
            fontSize: '14px',
            color: '#111',
            backgroundColor: 'white',
            '&:focus': { borderColor: '#1e3a5f' },
          })}
        />
        <Show when={fieldError() || activityStore.form.postalCheck.message}>
          <div
            class={css({
              marginTop: '8px',
              fontSize: '13px',
              fontWeight: 600,
              color: '#c0392b',
            })}
            // app translations: may carry <br/>
            // eslint-disable-next-line solid/no-innerhtml
            innerHTML={
              fieldError() || activityStore.form.postalCheck.message || ''
            }
          />
        </Show>
        <div
          class={css({
            display: 'flex',
            gap: '10px',
            marginTop: '16px',
            button: {
              flex: '1',
              height: '42px',
              border: 'none',
              borderRadius: '999px',
              fontSize: '15px',
              fontWeight: 700,
              cursor: 'pointer',
            },
            'button:first-child': {
              background: '#f1f3f5',
              color: '#1e3a5f',
            },
            'button:last-child': {
              background: '#1e3a5f',
              color: '#fff',
              '&:hover': { background: '#164b9b' },
            },
          })}
        >
          <button
            type='button'
            onClick={() => {
              postalForm.reset();
              props.close();
            }}
          >
            {t('app.events.filters.postal_code.cancel')}
          </button>
          <button type='button' onClick={postalForm.submit}>
            {t('app.events.filters.postal_code.save')}
          </button>
        </div>
      </div>
    </DrawerModal>
  );
};

export default PostalCodeDrawer;
