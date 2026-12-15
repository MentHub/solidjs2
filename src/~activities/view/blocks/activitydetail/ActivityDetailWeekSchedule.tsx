import { t } from '@config/i18n';
import { Component, For, Show, css } from '@config/solidjs';
import { TActivityActivityGetActivity } from '@schema/activity';

type TWeekSchedule =
  TActivityActivityGetActivity['res']['activity']['week_schedule'];

export const ActivityDetailWeekSchedule: Component<{
  weekSchedule: TWeekSchedule;
  dayLabels: string[];
  formatTime: (minutes: number) => string;
  closedLabel: string;
}> = (props) => {
  return (
    <weekschedule
      class={css({
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '10px',
        padding: '14px 18px 18px',

        weekday: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          minHeight: '0',
          padding: '12px',
          border: '1px solid #e3e7ee',
          borderRadius: '14px',
          background: '#fff',
        },
        '& > weekday.closed': {
          background: '#f8f9fc',
        },
        weekdayname: {
          display: 'block',
          fontSize: '0.75rem',
          fontWeight: '700',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: '#12233f',
        },
        weekslots: {
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'flex-end',
          gap: '6px',
        },
        weekslot: {
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '5px 10px',
          borderRadius: '999px',
          background: '#eef2ff',
          color: '#2f45c9',
          fontSize: '0.8rem',
          fontWeight: '600',
          whiteSpace: 'nowrap',
        },
        weekclosed: {
          display: 'block',
          fontSize: '0.8rem',
          color: '#8a92a3',
        },
      })}
      aria-label={t('activities.detail.week.aria')}
    >
      <For each={props.weekSchedule}>
        {(slots, dayIndex) => (
          <weekday class={{ closed: slots.length === 0 }}>
            <weekdayname>{props.dayLabels[dayIndex()]}</weekdayname>
            <Show
              when={slots.length > 0}
              fallback={<weekclosed>{props.closedLabel}</weekclosed>}
            >
              <weekslots>
                <For each={slots}>
                  {(slot) => (
                    <weekslot>
                      <i class='fa fa-clock' />
                      {props.formatTime(slot.start)} -{' '}
                      {props.formatTime(slot.end)}
                    </weekslot>
                  )}
                </For>
              </weekslots>
            </Show>
          </weekday>
        )}
      </For>
    </weekschedule>
  );
};
