import { DrawerModal } from '@app/view/theme/DrawerModal';
import { Component, For, Show, css } from '@config/solidjs';
import { TScheduleSession } from '~activities/pages/ActivityDetail.page';

const ink = '#12233f';
const muted = '#5b6578';

const eventBar = '#12233f';
const pastBar = '#e3e7ee';
const hover = '#f8f9fb';

type TDayGroup = {
  key: string;
  monthKey: string;
  monthName: string;
  year: string;
  day: number;
  weekday: string;
  sessions: TScheduleSession[];
};

const groupByDay = (sessions: TScheduleSession[]): TDayGroup[] => {
  const groups: TDayGroup[] = [];
  for (const s of sessions) {
    const key = `${s.monthKey}-${s.day}`;
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.sessions.push(s);
    } else {
      groups.push({
        key,
        monthKey: s.monthKey,
        monthName: s.monthName,
        year: s.year,
        day: s.day,
        weekday: s.weekdayLong.slice(0, 3),
        sessions: [s],
      });
    }
  }
  return groups;
};

export const CalendarEventDrawer: Component<{
  open: boolean;
  onClose: () => void;
  sessions: TScheduleSession[];
  classLabel: (n: number) => string;
}> = (props) => {
  const groups = () => groupByDay(props.sessions);

  return (
    <Show when={props.open}>
      <DrawerModal close={props.onClose}>
        <div>
          <For each={groups()}>
            {(g, gi) => (
              <div class={css({ display: 'flex', flexDirection: 'column' })}>
                <Show
                  when={
                    gi() === 0 || groups()[gi() - 1].monthKey !== g.monthKey
                  }
                >
                  <div
                    class={css({
                      padding: '16px 20px 0',
                      fontSize: '0.8125rem',
                      fontWeight: '600',
                      color: '#1f2a44',
                      textTransform: 'uppercase',
                      letterSpacing: '0.8px',
                    })}
                  >
                    {g.monthName} {g.year}
                  </div>
                </Show>

                <div
                  class={css({
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '6px',
                    padding: '20px 20px 8px',
                  })}
                >
                  <span
                    class={css({
                      fontSize: '1.75rem',
                      fontWeight: '700',
                      lineHeight: '1',
                      color: ink,
                    })}
                  >
                    {g.day}
                  </span>
                  <span
                    class={css({
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      color: muted,
                    })}
                  >
                    {g.weekday}
                  </span>
                </div>

                <For each={g.sessions}>
                  {(s) => (
                    <div
                      class={css({
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        padding: '10px 20px',
                        cursor: 'pointer',
                        '&:hover': { background: hover },
                      })}
                    >
                      <span
                        class={css({
                          width: '44px',
                          flexShrink: '0',
                          fontSize: '0.875rem',
                          fontWeight: '500',
                          color: s.isPast ? muted : ink,
                        })}
                      >
                        {s.start}
                      </span>

                      <span
                        class={css({
                          width: '4px',
                          height: '28px',
                          borderRadius: '2px',
                          flexShrink: '0',
                          background: s.isPast ? pastBar : eventBar,
                        })}
                      />

                      <div
                        class={css({
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                          minWidth: '0',
                        })}
                      >
                        <span
                          class={css({
                            fontSize: '1rem',
                            color: s.isPast ? muted : ink,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          })}
                        >
                          {props.classLabel(s.n)}
                        </span>
                        <span
                          class={css({
                            fontSize: '0.75rem',
                            color: muted,
                          })}
                        >
                          {s.start} - {s.end}
                        </span>
                      </div>
                    </div>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>
      </DrawerModal>
    </Show>
  );
};
