import { Component, Show, css } from '@config/solidjs';
import { TActivityScheduleType } from '@schema/resources/activity/schedule-admin.resource';
import { ScheduleViewToggle } from './calendar/ScheduleViewToggle';

export const ScheduleHeader: Component<{
  label: string;
  scheduleType: TActivityScheduleType;
  sessions?: string;
  view: 'list' | 'calendar';
  onViewChange?: (view: 'list' | 'calendar') => void;
}> = (props) => {
  return (
    <>
      <schedulehead
        class={css({
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          background: 'linear-gradient(90deg, #e9eeff 0%, #f9fafb 100%)',
          color: '#12233f',
          padding: '12px 18px',
          borderBottom: '1px solid #e3e7ee',
        })}
      >
        <schedulelabel
          class={css({
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: '700',
            fontSize: '0.8rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          })}
        >
          <span
            class={css({
              width: '32px',
              height: '32px',
              borderRadius: '9px',
              background: '#f3f4f6',
              display: 'grid',
              placeItems: 'center',
              fontStyle: 'normal',
              fontSize: '13px',
            })}
          >
            <i class='fa fa-calendar' style={{ color: '#4b5563' }} />
          </span>
          {props.label}
        </schedulelabel>
        <div
          class={css({
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
          })}
        >
          <Show when={props.sessions}>
            <span
              class={css({
                background: '#f3f4f6',
                color: '#374151',
                fontSize: '0.75rem',
                fontWeight: '600',
                borderRadius: '999px',
                padding: '4px 12px',
                whiteSpace: 'nowrap',
              })}
            >
              {props.sessions}
            </span>
          </Show>
        </div>
      </schedulehead>
      <Show when={props.onViewChange}>
        <div
          class={css({
            display: 'block',
            width: '100%',
            padding: '12px 18px',
          })}
        >
          <ScheduleViewToggle
            view={props.view}
            onChange={props.onViewChange!}
          />
        </div>
      </Show>
    </>
  );
};
