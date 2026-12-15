import {
  Component,
  For,
  Show,
  createMemo,
  createSignal,
  css,
} from '@config/solidjs';
import { t } from '@config/i18n';
import { screen } from '@config/style';
import type { TScheduleSession } from '~activities/pages/ActivityDetail.page';
import { CalendarEventDrawer } from './CalendarEventDrawer';

const pastTint = '#f6f7fb';
const emptyDay = '#f8f9fc';

const ink = '#0f172a';
const muted = '#64748b';
const faint = '#a3acba';
const line = '#e8ecf2';

type DayCell = {
  day: number | null;
  isToday: boolean;
  sessions: TScheduleSession[];
};

const pad = (n: number) => String(n).padStart(2, '0');

export const ActivityDetailCalendar: Component<{
  sessions: TScheduleSession[];
  todayKey: string;
  weekdays: string[];
  monthNamesLong: string[];
  scheduleLabel: string;
  sessionLabel: string;
  classLabel: (n: number) => string;
  monthColors: string[];
  view?: 'list' | 'calendar';
  onViewChange?: (view: 'list' | 'calendar') => void;
}> = (props) => {
  const sessionsByDay = createMemo(() => {
    const map = new Map<string, TScheduleSession[]>();
    props.sessions.forEach((s) => {
      const list = map.get(s.dayKey);
      if (list) list.push(s);
      else map.set(s.dayKey, [s]);
    });
    return map;
  });

  const yearGroups = createMemo(() => {
    if (props.sessions.length === 0) return [];
    const map = new Map<string, TScheduleSession[]>();
    props.sessions.forEach((s) => {
      if (!map.has(s.year)) map.set(s.year, []);
      map.get(s.year)!.push(s);
    });
    const years = Array.from(map.keys()).sort((a, b) => Number(a) - Number(b));
    return years.map((y) => ({ year: y, sessions: map.get(y)! }));
  });

  const monthRange = createMemo(() => {
    if (props.sessions.length === 0) return [];
    const first = props.sessions[0];
    const last = props.sessions[props.sessions.length - 1];

    const months: { year: number; monthIndex: number }[] = [];
    let year = Number(first.year);
    let monthIndex = first.monthIndex;
    const endYear = Number(last.year);
    const endMonth = last.monthIndex;

    while (year < endYear || (year === endYear && monthIndex <= endMonth)) {
      months.push({ year, monthIndex });
      monthIndex += 1;
      if (monthIndex > 11) {
        monthIndex = 0;
        year += 1;
      }
    }
    return months;
  });

  const initialCursor = () => {
    const months = monthRange();
    if (months.length === 0) return 0;
    // undefined while the activity is still loading (CSR)
    const todayMonth = (props.todayKey ?? '').slice(0, 7);
    const exact = months.findIndex(
      (m) => `${m.year}-${pad(m.monthIndex + 1)}` === todayMonth
    );
    if (exact >= 0) return exact;
    const next = months.findIndex(
      (m) => `${m.year}-${pad(m.monthIndex + 1)}` >= todayMonth
    );
    return next >= 0 ? next : 0;
  };

  // follows the sessions (they may still be loading on first render)
  const cursor = createMemo(initialCursor);

  const currentMonth = () => {
    const months = monthRange();
    if (months.length === 0) return null;
    return months[Math.min(Math.max(cursor(), 0), months.length - 1)];
  };

  const [showDrawer, setShowDrawer] = createSignal(false);

  // The selected day: defaults to the month's day (today if it has a
  // session, else its first one) and resets to it when the month or the
  // sessions change; a click selects another day.
  const [selectedDay, setSelectedDay] = createSignal<string | null>(() => {
    const month = currentMonth();
    if (!month) return null;
    const prefix = `${month.year}-${pad(month.monthIndex + 1)}`;
    const monthSessions = props.sessions.filter((s) => s.monthKey === prefix);
    const todaySession = monthSessions.find(
      (s) => s.dayKey === props.todayKey
    );
    return todaySession?.dayKey ?? monthSessions[0]?.dayKey ?? null;
  });

  const selectedSessions = createMemo(() => {
    const key = selectedDay();
    return key ? (sessionsByDay().get(key) ?? []) : [];
  });

  const getMonthCells = (year: number, monthIndex: number) => {
    const daysInMonth = new Date(
      Date.UTC(year, monthIndex + 1, 0)
    ).getUTCDate();
    const offset =
      (new Date(Date.UTC(year, monthIndex, 1)).getUTCDay() + 6) % 7;
    const byDay = sessionsByDay();

    const cells: DayCell[] = [];
    for (let i = 0; i < offset; i++) {
      cells.push({ day: null, isToday: false, sessions: [] });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${pad(monthIndex + 1)}-${pad(d)}`;
      cells.push({
        day: d,
        isToday: key === props.todayKey,
        sessions: byDay.get(key) ?? [],
      });
    }
    while (cells.length < 42) {
      cells.push({ day: null, isToday: false, sessions: [] });
    }
    return cells;
  };

  const monthCard = (year: number, monthIndex: number, large = false) => {
    // memos: a month is built once per row, but follows prop changes
    const monthSessions = createMemo(() =>
      props.sessions.filter(
        (s) => Number(s.year) === year && s.monthIndex === monthIndex
      )
    );
    const cells = createMemo(() => getMonthCells(year, monthIndex));
    const count = () => monthSessions().length;
    const monthName = () =>
      monthSessions()[0]?.monthNameLong ??
      props.monthNamesLong[monthIndex] ??
      '';

    return (
      <div
        class={css({
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          border: `1px solid ${line}`,
          borderRadius: '14px',
          overflow: 'hidden',
          background: '#fff',
        })}
      >
        <div
          class={css({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 12px',
            background: '#f8fafc',
            borderBottom: `1px solid ${line}`,
          })}
        >
          <span
            class={css({
              fontFamily: 'inherit',
              fontWeight: '700',
              fontSize: '0.95rem',
              color: '#000',
            })}
          >
            {monthName()} {year}
          </span>
          <span
            class={css({
              fontFamily: 'inherit',
              fontSize: '0.75rem',
              fontWeight: '600',
              color: '#5b6578',
              background: 'rgba(255,255,255,0.55)',
              borderRadius: '999px',
              padding: '2px 8px',
              whiteSpace: 'nowrap',
            })}
          >
            {count()}{' '}
            {count() === 1
              ? t('activities.detail.dates.session')
              : t('activities.detail.dates.sessions_label')}
          </span>
        </div>

        <div
          class={css({
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: '4px',
            padding: '10px',
          })}
        >
          <For each={props.weekdays}>
            {(weekday) => (
              <div
                class={css({
                  textAlign: 'center',
                  fontSize: '0.66rem',
                  fontWeight: '700',
                  color: faint,
                  paddingBottom: '2px',
                })}
              >
                {weekday}
              </div>
            )}
          </For>

          <For each={cells()}>
            {(cell) => {
              const day = cell.day;
              if (day === null) return <div />;
              const has = cell.sessions.length > 0;
              const allPast = has && cell.sessions.every((s) => s.isPast);
              const key = `${year}-${pad(monthIndex + 1)}-${pad(day)}`;
              const cellClass = css({
                minHeight: '46px',
                [screen.minTablet]: {
                  minHeight: large ? '80px' : '46px',
                },
                [screen.mobile]: {
                  aspectRatio: large ? '1 / 1' : 'auto',
                },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '6px 0 5px',
                gap: '3px',
                borderRadius: '10px',
                cursor: has ? 'pointer' : 'default',
                background: has ? (allPast ? pastTint : '#fff') : emptyDay,
                color: has
                  ? allPast
                    ? faint
                    : '#000'
                  : cell.isToday
                    ? ink
                    : muted,
                boxShadow: cell.isToday
                  ? `inset 0 0 0 2px ${ink}`
                  : has
                    ? allPast
                      ? `inset 0 0 0 1px ${line}`
                      : 'inset 0 0 0 1px rgba(0,0,0,0.14)'
                    : 'none',
              });

              return (
                <div
                  tabindex={has ? 0 : undefined}
                  onClick={() => {
                    if (has) {
                      setSelectedDay(key);
                      setShowDrawer(true);
                    }
                  }}
                  title={cell.sessions
                    .map(
                      (s) => `${props.classLabel(s.n)} • ${s.start} - ${s.end}`
                    )
                    .join('\n')}
                  class={cellClass}
                >
                  <span
                    class={css({
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '100%',
                      flex: '1 1 auto',
                      textAlign: 'center',
                      fontSize: large ? '1.05rem' : has ? '0.85rem' : '0.74rem',
                      fontWeight: has || cell.isToday ? '800' : '500',
                      lineHeight: '1',
                    })}
                  >
                    {cell.day}
                  </span>
                  <Show when={has}>
                    <div
                      class={css({
                        display: 'flex',
                        flexDirection: 'column',
                        gap: large ? '3px' : '2px',
                        width: '100%',
                        padding: large ? '0 6px' : '0 4px',
                        marginTop: 'auto',
                      })}
                    >
                      <For each={cell.sessions}>
                        {() => (
                          <span
                            class={css({
                              display: 'block',
                              width: '100%',
                              height: large ? '6px' : '4px',
                              borderRadius: '999px',
                            background: allPast
                              ? '#cbd2dc'
                              : (() => {
                                  const y = Number(key.split('-')[0]);
                                  const m = Number(key.split('-')[1]);
                                  const i = y * 12 + (m - 1);
                                  return props.monthColors[i % props.monthColors.length];
                                })(),
                          })}
                        />
                        )}
                      </For>
                    </div>
                  </Show>
                </div>
              );
            }}
          </For>
        </div>
      </div>
    );
  };

  return (
    <>
      <div
        class={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          padding: '14px',
        })}
      >
        <For each={yearGroups()}>
          {(group) => (
            <section>
              <div
                class={css({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '10px',
                })}
              >
                <span
                  class={css({
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    color: muted,
                  })}
                >
                  {group.year}
                </span>
                <span
                  class={css({
                    flex: '1',
                    height: '1px',
                    background: line,
                  })}
                />
              </div>

              <div
                class={css({
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  gap: '12px',
                  alignItems: 'stretch',
                  [screen.minTablet]: {
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  },
                })}
              >
                <For each={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]}>
                  {(monthIndex) => (
                    <Show
                      when={group.sessions.some(
                        (s) => s.monthIndex === monthIndex
                      )}
                    >
                      {monthCard(Number(group.year), monthIndex)}
                    </Show>
                  )}
                </For>
              </div>
            </section>
          )}
        </For>
      </div>

      <CalendarEventDrawer
        open={showDrawer()}
        onClose={() => setShowDrawer(false)}
        sessions={selectedSessions()}
        classLabel={props.classLabel}
      />
    </>
  );
};
