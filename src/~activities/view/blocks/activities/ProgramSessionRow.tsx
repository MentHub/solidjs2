import { LocationStore } from '@app/data/store/Location.store';
import { t } from '@config/i18n';
import { localDayDateShortString } from '@config/intl';
import { Component, Show, css } from '@config/solidjs';
import { screen } from '@config/style';
import type { TActivitySchedule } from '~activities/view/blocks/activities/ProgramList';
import { SaveActivityButton } from '~activities/view/ui/SaveActivityButton';

export const ProgramSessionRow: Component<{
  session: TActivitySchedule;
}> = (props) => {
  const { navigate } = LocationStore;
  const timezone = () => props.session.timezone;

  const dates = () => {
    if (!props.session.start_at || !props.session.end_at) return '';

    return `${localDayDateShortString(
      props.session.start_at,
      timezone()
    )} - ${localDayDateShortString(props.session.end_at, timezone())}`;
  };

  const sessionInfo = () =>
    props.session.details.sessions
      ? t('activities.list.sessions', { n: props.session.details.sessions })
      : '';

  const activityId = () =>
    `${props.session.location_id}-${props.session.activity_schedule_id}`;

  return (
    <sessionrow
      class={css({
        display: 'block',
        padding: '8px 0',
        '&:not(:first-of-type)': { borderTop: '1px solid #e8ecf2' },
      })}
    >
      <sessionmain
        class={css({
          display: 'block',
          minWidth: 0,
        })}
      >
        <sessionheader
          class={css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
          })}
        >
          <sessionlabel
            class={css({
              display: 'block',
              flex: '1',
              minWidth: 0,
              fontSize: '12px',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: '#a6a8ac',
              lineHeight: '30px',
            })}
          >
            {props.session.details.source_activity_id
              ? t('activities.list.course', {
                  n: props.session.details.source_activity_id,
                })
              : t('activities.list.when')}
          </sessionlabel>

          <sessionactions
            class={css({
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              flex: 'none',
            })}
          >
            <SaveActivityButton
              activityId={activityId()}
              class={css({
                width: '30px',
                height: '30px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: 'transparent',
                color: '#5b6578',
                fontSize: '12px',
                flex: 'none',
                cursor: 'pointer',
                transition: 'color 0.15s ease',
                '&:hover': {
                  color: '#14213d',
                },
                '&[aria-pressed="true"]': {
                  color: '#14213d',
                },
                '&:focus-visible': {
                  outline: '2px solid #14213d',
                  outlineOffset: '2px',
                },
              })}
            />

            <button
              type='button'
              aria-label={t('activities.list.view_details')}
              onClick={() => navigate(`/activities/${activityId()}`)}
              class={css({
                width: '30px',
                height: '30px',
                borderRadius: '999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backgroundColor: 'transparent',
                color: '#5b6578',
                border: 'none',
                fontSize: '12px',
                flex: 'none',
                transition: 'color 0.15s ease',
                '&:hover': {
                  color: '#14213d',
                },
                '&:focus-visible': {
                  outline: '2px solid #14213d',
                  outlineOffset: '2px',
                },
              })}
            >
              <i class='fa fa-chevron-right' aria-hidden='true' />
            </button>
          </sessionactions>
        </sessionheader>

        <schedulerow
          class={css({
            display: 'flex',
            flexWrap: 'wrap',
            gap: '18px 40px',
          })}
        >
          <Show when={dates()}>
            <scheduleitem
              class={css({
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                flex: '0 0 100%',
                minWidth: 0,
                [screen.minTablet]: {
                  flex: '1 1 0',
                },
              })}
            >
              <scheduleicon
                class={css({
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '16px',
                  flex: 'none',
                  color: '#5b6578',
                  fontSize: '13px',
                  marginTop: '2px',
                })}
              >
                <i class='fa fa-calendar-alt' aria-hidden='true' />
              </scheduleicon>
              <scheduletext
                class={css({
                  display: 'block',
                  flex: '1',
                  minWidth: 0,
                })}
              >
                <schedulevalue
                  class={css({
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 600,
                    lineHeight: '1.35',
                    color: '#14213d',
                  })}
                >
                  {dates()}
                </schedulevalue>
                <Show when={sessionInfo()}>
                  <schedulesub
                    class={css({
                      display: 'block',
                      fontSize: '12px',
                      lineHeight: '1.35',
                      color: '#6b7486',
                      marginTop: '2px',
                    })}
                  >
                    {sessionInfo()}
                  </schedulesub>
                </Show>
              </scheduletext>
            </scheduleitem>
          </Show>

          <Show when={props.session.details.time || props.session.details.day}>
            <scheduleitem
              class={css({
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                flex: '0 0 100%',
                minWidth: 0,
                [screen.minTablet]: {
                  flex: '1 1 0',
                },
              })}
            >
              <scheduleicon
                class={css({
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '16px',
                  flex: 'none',
                  color: '#5b6578',
                  fontSize: '13px',
                  marginTop: '2px',
                })}
              >
                <i class='fa fa-clock' aria-hidden='true' />
              </scheduleicon>
              <scheduletext
                class={css({
                  display: 'block',
                  flex: '1',
                  minWidth: 0,
                })}
              >
                <schedulevalue
                  class={css({
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 600,
                    lineHeight: '1.35',
                    color: '#14213d',
                  })}
                >
                  {props.session.details.time}
                </schedulevalue>
                <Show when={props.session.details.day}>
                  <schedulesub
                    class={css({
                      display: 'block',
                      fontSize: '12px',
                      lineHeight: '1.35',
                      color: '#6b7486',
                      marginTop: '2px',
                    })}
                  >
                    {props.session.details.day}
                  </schedulesub>
                </Show>
              </scheduletext>
            </scheduleitem>
          </Show>
        </schedulerow>
      </sessionmain>
    </sessionrow>
  );
};
