import { t } from '@config/i18n';
import {
  Component,
  Portal,
  Show,
  createSignal,
  css,
  onBrowser,
} from '@config/solidjs';
import { ActivityStore } from '~activities/data/store/Activity.store';
import { PostalCodeDrawer } from '~activities/view/formFields/PostalCodeDrawer';

export const PostalCodeField: Component<{
  value?: string;
  onSaved: (postalCode: string) => void;
}> = (props) => {
  const { activityStore, setActivityStore } = ActivityStore;
  const [open, setOpen] = createSignal(false);

  const openDrawer = () => {
    setActivityStore('form', 'postalCheck', {
      isRequestError: false,
      isReady: true,
      request: {
        params: {
          countryId: activityStore.state.fixed.country ?? 'CA',
          postalCode: props.value ?? '',
        },
      },
    });
    setOpen(true);
  };

  onBrowser(() => {
    if (!props.value) openDrawer();
  });

  return (
    <div
      class={css({
        display: 'flex',
        flexDirection: 'column',
        flex: '0 0 auto',
      })}
    >
      <label
        class={css({
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.02em',
          color: '#8a92a3',
          marginBottom: '6px',
          paddingLeft: '2px',
        })}
      >
        {t('app.events.filters.postal_code')}
      </label>
      <button
        type='button'
        aria-label={t('app.events.filters.postal_code.change')}
        onClick={openDrawer}
        class={css({
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          gap: '8px',
          height: '36px',
          boxSizing: 'border-box',
          border: '1px solid #e3e7ee',
          borderRadius: '999px',
          padding: '0 12px 0 14px',
          fontSize: '13px',
          color: '#14213d',
          backgroundColor: 'white',
          whiteSpace: 'nowrap',
          cursor: 'pointer',
          '&:hover': { borderColor: '#14213d' },
        })}
      >
        {props.value ?? ''}
        <span
          class={css({
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#8a92a3',
            fontSize: '12px',
          })}
        >
          <i class='fa fa-pencil-alt' />
        </span>
      </button>

      {/* portal: iOS WebKit clips position:fixed inside the overflow-x filter row */}
      <Show when={open()}>
        <Portal>
          <PostalCodeDrawer
            initialValue={props.value}
            close={() => setOpen(false)}
            onSaved={props.onSaved}
          />
        </Portal>
      </Show>
    </div>
  );
};

export default PostalCodeField;