import { t } from '@config/i18n';
import { localDayDateAbbrevString, localTimeString } from '@config/intl';
import { Component, Show, css } from '@config/solidjs';
import { screen } from '@config/style';
import { TActivityActivityGetActivity } from '@schema/activity';
import { SaveActivityButton } from '~activities/view/ui/SaveActivityButton';

export const ActivityDetailRegistration: Component<{
  activity: TActivityActivityGetActivity['res']['activity'];
  hasMetaRows: boolean;
}> = (props) => {
  const timezone = () => props.activity.location.timezone;

  const registrationDate = () => {
    const raw = props.activity.booking_start_date;
    if (!raw) return '';
    return localDayDateAbbrevString(raw, timezone());
  };

  const registrationTime = () => {
    const raw = props.activity.booking_start_date;
    if (!raw) return '';
    return localTimeString(raw, timezone());
  };

  const registrationState = () => {
    const raw = props.activity.booking_start_date;
    if (!raw) return 'open';
    return raw > Date.now() ? 'future' : 'past';
  };

  const registrationDateText = () =>
    [registrationDate(), registrationTime()].filter(Boolean).join(' · ');

  const bookingUrl = () =>
    props.activity.booking_url.includes('://')
      ? props.activity.booking_url
      : `https://${props.activity.booking_url}`;

  const actionClass = css({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '40px',
    padding: '9px 20px',
    border: '0',
    borderRadius: '999px',
    background: '#12233f',
    color: '#fff',
    fontFamily: 'inherit',
    fontSize: '0.875rem',
    fontWeight: '700',
    lineHeight: '1',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    '&:hover': { background: '#22396a' },
    '&:focus-visible': {
      outline: '3px solid #2d5fb4',
      outlineOffset: '2px',
    },
    [screen.mobile]: {
      width: '100%',
    },
  });

  return (
    <div
      class={css({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        flexWrap: 'wrap',
        margin: props.hasMetaRows ? '22px 0 0' : '0',
        background: '#fff',
        [screen.mobile]: {
          display: 'none',
        },
      })}
    >
      <div
        class={css({
          minWidth: '0',
          maxWidth: '100%',
          flex: '0 1 auto',
        })}
      >
        <Show
          when={registrationState() !== 'open'}
          fallback={
            <span
              class={css({
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '700',
                color: '#12233f',
              })}
            >
              {t('activities.detail.registration.open')}
            </span>
          }
        >
          <div
            class={css({
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            })}
          >
            <span
              class={css({
                display: 'block',
                fontSize: '0.8rem',
                fontWeight: '700',
                color: '#b8431a',
              })}
            >
              {t('activities.detail.registration.starts_label')}
            </span>
            <span
              class={css({
                fontSize: '0.8rem',
                fontWeight: '600',
                color: '#5b6578',
                lineHeight: '1.35',
              })}
            >
              {registrationDateText()}
            </span>
          </div>
        </Show>
      </div>

      <div
        class={css({
          display: 'flex',
          flex: 'none',
          alignItems: 'center',
          gap: '8px',
          [screen.mobile]: { display: 'none' },
        })}
      >
        <Show
          when={registrationState() === 'future'}
          fallback={
            <a
              class={actionClass}
              href={
                props.activity.booking_url.includes('://')
                  ? props.activity.booking_url
                  : `https://${props.activity.booking_url}`
              }
              target='_blank'
              rel='noopener'
            >
              {t('activities.detail.book_now')}
            </a>
          }
        >
          <>
            <SaveActivityButton
              activityId={`${props.activity.location_id}-${props.activity.activity_schedule_id}`}
              label={t('activities.detail.save')}
              class={actionClass}
            />
            <Show when={props.activity.booking_url}>
              <a
                href={bookingUrl()}
                target='_blank'
                rel='noopener'
                class={css({
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  color: '#12233f',
                  textDecoration: 'none',
                  '&:hover': { background: '#f1f4f8' },
                  '&:focus-visible': {
                    outline: '3px solid #2d5fb4',
                    outlineOffset: '2px',
                  },
                })}
              >
                <i class='fas fa-external-link-alt' aria-hidden='true' />
              </a>
            </Show>
          </>
        </Show>
      </div>
    </div>
  );
};
