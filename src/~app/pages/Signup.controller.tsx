import { checkSession } from '@app/data/api/get';
import { signUp } from '@app/data/api/put';
import { AppStore } from '@app/data/store/App.store';
import { AuthStore } from '@app/data/store/Auth.store';
import { handleSessionResponse } from '@app/utils/responseHandler/handleSessionResponse';
import { DrawerModal } from '@app/view/theme/DrawerModal';
import { handleApi } from '@config/axios';
import { t } from '@config/i18n';
import { findCountryIsd } from '@config/intl';
import {
  Component,
  createEffect,
  createSignal,
  css,
  onBrowser,
  validateRequestOrSetStoreError,
} from '@config/solidjs';
import { ZAuthSignupSignup } from '@schema/auth';
import { TSessionResource } from '@schema/resources/auth/session.resource';
import { Steps } from '~app/view/theme/Steps';
import { SignupForm } from '../view/blocks/signup/Signup.form';

export const SignupController: Component<{ onClose: () => void }> = (props) => {
  const { appStore } = AppStore;
  const { authStore, setAuthStore } = AuthStore;
  const [signupStep, setSignupStep] = createSignal<number>();
  const [understandsReward, setUnderstandsReward] = createSignal<string>();
  const [understandsTasks, setUnderstandsTasks] = createSignal<string>();

  let timer: ReturnType<typeof setTimeout>;

  const signUpForm = {
    reset: () => {
      if (authStore.session.data?.auth.loggedIn !== 'iam') return;

      setAuthStore('form', 'signup', {
        isRequestError: true,
        isReady: true,
        request: {
          body: {
            referCode: authStore.flow.signupCode,
            city: '',
            country: authStore.session.data.auth.signup.country,
            phone: '',
            isd:
              findCountryIsd(appStore.state.i18n.language, {
                cc: authStore.session.data.auth.signup.country,
              })?.isd || 0,
            language: appStore.state.i18n.language,
          },
        },
      });
    },
    validate: () => {
      return validateRequestOrSetStoreError(
        setAuthStore,
        ['form', 'signup'],
        authStore.form.signup.request,
        ZAuthSignupSignup.req
      );
    },
    submit: () => {
      const request = signUpForm.validate();
      if (!request) return;

      handleApi({
        route: signUp(request),
        setResponse: (responseBody) => {
          setAuthStore('form', 'signup', responseBody);
          setAuthStore('session', responseBody);
          if (responseBody.data) {
            signUpForm.checkProgress(responseBody.data);
          }
        },
      });
    },
    checkProgress: (session: TSessionResource) => {
      if (session.auth.loggedIn === true) {
        handleSessionResponse(session, true);
      } else if (session.auth.loggedIn === 'iam' && session.auth.signup.step) {
        setSignupStep(session.auth.signup.step);

        clearTimeout(timer);
        timer = setTimeout(() => {
          handleApi({
            route: checkSession(),
            setResponse: (responseBody) => {
              setAuthStore('session', responseBody);
              if (responseBody.data) {
                signUpForm.checkProgress(responseBody.data);
              }
            },
          });
        }, 1000);
      }
    },
  };

  onBrowser(() => signUpForm.reset());

  createEffect(
    () =>
      authStore.session.data?.auth.loggedIn === 'iam' && !signupStep()
        ? authStore.session.data
        : undefined,
    (session) => {
      if (session) signUpForm.checkProgress(session);
    }
  );

  return (
    <DrawerModal close={props.onClose}>
      {authStore.session.data?.auth.loggedIn !== true && (
        <formheader
          class={css({
            display: 'block',
            position: 'sticky',
            top: 0,
            zIndex: 1003,
            background: '#EBEFF9',
            width: '100%',
            borderRadius: '20px 20px 0 0',
          })}
        >
          {signupStep() ? (
            <div class={css({ padding: '10px' })} />
          ) : (
            <Steps
              step={!appStore.state.loggedIn ? 0 : 1}
              labels={[
                t('app_signup.login_with_logify'),
                t('app_signup.signup'),
              ]}
            />
          )}

          {appStore.state.user && (
            <user
              class={css({
                display: 'block',
                overflow: 'hidden',
                padding: '0 0 16px',
                width: '100%',
                textAlign: 'center',
                pic: {
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '1px solid #dedede',
                  backgroundSize: 'contain',
                  margin: '0 5px',
                  display: 'inline-block',
                  verticalAlign: 'bottom',
                },
                name: {
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#000',
                  display: 'inline-block',
                  verticalAlign: 'bottom',
                  lineHeight: '40px',
                  span: {
                    color: '#1B8BEC',
                  },
                },
                reserved: { display: 'block' },
              })}
            >
              <pic
                style={{
                  'background-image': `url(${appStore.state.user?.pic[120]})`,
                }}
              />
              <name>
                <span>{t('app_signup.welcome')}</span>{' '}
                {appStore.state.user?.name}
              </name>
            </user>
          )}
        </formheader>
      )}
      {authStore.session.data?.auth.loggedIn === 'iam' && !signupStep() && (
        <signupform>
          <SignupForm
            validate={signUpForm.validate}
            understandsReward={understandsReward}
            setUnderstandsReward={setUnderstandsReward}
            understandsTasks={understandsTasks}
            setUnderstandsTasks={setUnderstandsTasks}
          />
          <button
            aria-label='signup'
            onClick={signUpForm.submit}
            disabled={authStore.form.signup.isRequestError}
            class={css({
              display: 'block',
              background: '#123859',
              borderRadius: '4px',
              color: '#fff',
              width: '90%',
              fontSize: '16px',
              cursor: 'pointer',
              padding: '6px',
              margin: '0 auto',
              transition: 'all 0.3s',
              '&:hover': { background: '#0F2D4A' },
              '&:disabled': { opacity: 0.5, cursor: 'not-allowed' },
              i: {
                fontSize: '12px',
              },
            })}
          >
            {authStore.form.signup.isReady ? (
              <>
                {t('app_signup.signup_cta')} <i class='fas fa-chevron-right' />
              </>
            ) : (
              <i class='fa fa-spin fa-spinner' />
            )}
          </button>
          <p />
        </signupform>
      )}
      {signupStep() && (
        <signupprogress class={css({ padding: '20px 25px', display: 'block' })}>
          <div
            class={css({
              fontWeight: 'bold',
              textAlign: 'center',
              margin: '0 20px 20px',
              fontSize: '14px',
              color: '#123859',
            })}
          >
            Signing up <i class='fa fa-spin fa-spinner' />
          </div>
          <ProgressRow
            step={1}
            currentstep={signupStep()}
            label={t('app_signup.progress.preparing_data')}
          />
          <ProgressRow
            step={2}
            currentstep={signupStep()}
            label={t('app_signup.progress.creating_profile')}
          />
          <ProgressRow
            step={3}
            currentstep={signupStep()}
            label={t('app_signup.progress.creating_account')}
          />
          <ProgressRow
            step={4}
            currentstep={signupStep()}
            label={t('app_signup.progress.completing_task')}
          />
          <ProgressRow
            step={5}
            currentstep={signupStep()}
            label={t('app_signup.progress.cleaning_task')}
          />
          <ProgressRow
            step={6}
            currentstep={signupStep()}
            label={t('app_signup.progress.completing_signup')}
          />
        </signupprogress>
      )}
    </DrawerModal>
  );
};

const ProgressRow: Component<{
  step: number;
  currentstep?: number;
  label: string;
}> = (props) => {
  return (
    <row
      class={css({
        display: 'block',
        padding: '3px 0',
        i: { marginRight: '10px' },
      })}
    >
      {props.step < (props.currentstep || 10) ? (
        <i class='fa fa-check-circle' style={{ color: '#494' }} />
      ) : props.step === props.currentstep ? (
        <i class='fa fa-spin fa-spinner' />
      ) : (
        <i class='fa fa-circle' style={{ color: '#ccc' }} />
      )}{' '}
      {props.label}
    </row>
  );
};
