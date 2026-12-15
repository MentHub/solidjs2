import { AuthStore } from '@app/data/store/Auth.store';
import { Input } from '@app/view/form/Input';
import { InputPhone } from '@app/view/form/InputPhone';
import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';
import { BoxCard } from '~app/view/ui/Box/BoxCard';
import { InputCode } from '~app/view/theme/InputCode';

type SignupFormProps = {
  validate: () => any;
  understandsReward: () => string | undefined;
  setUnderstandsReward: (v: string) => void;
  understandsTasks: () => string | undefined;
  setUnderstandsTasks: (v: string) => void;
};

export const SignupForm: Component<SignupFormProps> = (props) => {
  const { authStore, setAuthStore } = AuthStore;

  return (
    <BoxCard>
      <div
        class={css({
          padding: '10px 25px 0',
          maxWidth: '600px',
          margin: '0 auto',
        })}
      >
        <Input
          label={t('app_signup.city_label')}
          value={authStore.form.signup.request?.body.city}
          onChange={(value) => {
            setAuthStore('form', 'signup', 'request', 'body', 'city', value);
            props.validate();
          }}
          error={authStore.form.signup.error?.request?.['body.city']}
        />

        <inputfield class='form-field'>
          <label>Mobile number</label>
          <InputPhone
            value={{
              phone: authStore.form.signup.request?.body.phone || '',
              cc: authStore.form.signup.request?.body.country || '',
              isd: authStore.form.signup.request?.body.isd || 0,
            }}
            onChange={(contact) => {
              setAuthStore(
                'form',
                'signup',
                'request',
                'body',
                'phone',
                contact.phone
              );
              setAuthStore(
                'form',
                'signup',
                'request',
                'body',
                'country',
                contact.cc
              );
              setAuthStore(
                'form',
                'signup',
                'request',
                'body',
                'isd',
                contact.isd
              );
              props.validate();
            }}
            error={authStore.form.signup.error?.request?.['body.phone']}
          />
        </inputfield>

        {authStore.form.signup.error?.request?.['body.referCode'] && (
          <InputCode
            label={t('app_signup.signup_code_label')}
            value={authStore.form.signup.request?.body.referCode}
            onChange={(value) => {
              setAuthStore(
                'form',
                'signup',
                'request',
                'body',
                'referCode',
                value
              );
              props.validate();
            }}
            error={authStore.form.signup.error?.request?.['body.referCode']}
          />
        )}
      </div>
    </BoxCard>
  );
};
