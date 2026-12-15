import { t } from '@config/i18n';
import {
  Component,
  For,
  Show,
  createMemo,
  createSignal,
  css,
} from '@config/solidjs';
import { screen } from '@config/style';
import type { TScheduleSession } from '~activities/pages/ActivityDetail.page';

type MonthGroup = {
  key: string;
  name: string;
  year: string;
  monthIndex: number;
  items: TScheduleSession[];
};

export const ActivityDetailDates: Component<{
  sessions: TScheduleSession[];
  scheduleLabel: string;
  sessionLabel: string;
  classLabel: (n: number) => string;
  monthColors: string[];
  view?: 'list' | 'calendar';
  onViewChange?: (view: 'list' | 'calendar') => void;
}> = (props) => {
  const months = createMemo<MonthGroup[]>(() => {
    const groups: MonthGroup[] = [];
    props.sessions.forEach((session) => {
      let group = groups.find((g) => g.key === session.monthKey);
      if (!group) {
        group = {
          key: session.monthKey,
          name: session.monthName,
          year: session.year,
          monthIndex: session.monthIndex,
          items: [],
        };
        groups.push(group);
      }
      group.items.push(session);
    });
    return groups;
  });

  const monthCountLabel = (n: number) => {
    const key =
      n === 1
        ? 'activities.detail.dates.class_one'
        : 'activities.detail.dates.class_other';
    const v = t(key, { n: String(n) });
    return !v || v.startsWith('{') || v.trim() === ''
      ? `${n} ${n === 1 ? 'class' : 'classes'}`
      : v;
  };

  const monthColor = (monthIndex: number) =>
    props.monthColors[((monthIndex % 12) + 12) % 12];

  return (
    <monthgrid
      class={css({
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
      })}
    >
      <For each={months()}>
        {(m) => {
          const color = monthColor(m.monthIndex);
          const [expanded, setExpanded] = createSignal(false);
          const hasMore = () => m.items.length > 4;
          const visibleItems = () =>
            expanded() ? m.items : m.items.slice(0, 4);
          return (
            <section
              class={css({
                display: 'block',
                padding: '16px 18px 18px',
                borderBottom: '1px solid #e3e7ee',
                [screen.minTablet]: {
                  borderBottom: '0',
                  borderRight: '1px solid #e3e7ee',
                },
                '&:last-child': {
                  borderBottom: '0',
                  [screen.minTablet]: { borderRight: '0' },
                },
              })}
            >
              <heading
                class={css({
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  margin: '0 0 10px',
                  fontSize: '0.95rem',
                  fontWeight: '700',
                })}
                style={{ color: '#000' }}
              >
                {m.name} {m.year}
                <small
                  class={css({
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: '#5b6578',
                  })}
                >
                  {monthCountLabel(m.items.length)}
                </small>
              </heading>
              <ol
                class={
                  months().length === 1
                    ? css({
                        listStyle: 'none',
                        margin: '0',
                        padding: '0',
                        display: 'grid',
                        gap: '10px',
                        gridTemplateColumns:
                          'repeat(auto-fill, minmax(260px, 1fr))',
                      })
                    : css({
                        listStyle: 'none',
                        margin: '0',
                        padding: '0',
                        display: 'grid',
                        gap: '10px',
                      })
                }
              >
                <For each={visibleItems()}>
                  {(x) => (
                    <li
                      class={css({
                        display: 'grid',
                        gridTemplateColumns: '56px 1fr',
                        gap: '14px',
                        alignItems: 'center',
                        border: '1px solid #e3e7ee',
                        borderRadius: '14px',
                        padding: '10px 14px 10px 10px',
                        background: '#fff',
                      })}
                    >
                      <daybox
                        class={css({
                          display: 'grid',
                          width: '56px',
                          height: '56px',
                          borderRadius: '12px',
                          color: '#000',
                          placeItems: 'center',
                          textAlign: 'center',
                          lineHeight: '1',
                        })}
                        style={{ background: color }}
                      >
                        <daytext class={css({ display: 'block' })}>
                          <b
                            class={css({
                              display: 'block',
                              fontSize: '1.3rem',
                              fontWeight: '700',
                            })}
                          >
                            {x.day}
                          </b>
                          <span
                            class={css({
                              display: 'block',
                              marginTop: '2px',
                              fontSize: '0.6rem',
                              fontWeight: '700',
                              letterSpacing: '0.08em',
                              textTransform: 'uppercase',
                              opacity: '0.8',
                            })}
                          >
                            {m.name}
                          </span>
                        </daytext>
                      </daybox>
                      <sessioninfo
                        class={css({ display: 'block', minWidth: 0 })}
                      >
                        <sessiontitle
                          class={css({
                            display: 'block',
                            fontWeight: '700',
                            color: '#12233f',
                            fontSize: '0.875rem',
                            whiteSpace: 'nowrap',
                          })}
                        >
                          {x.weekdayLong}{' '}
                          <em
                            class={css({
                              fontWeight: '500',
                              color: '#5b6578',
                              fontSize: '0.75rem',
                              marginLeft: '6px',
                              fontStyle: 'normal',
                            })}
                          >
                            {props.classLabel(x.n)}
                          </em>
                        </sessiontitle>
                        <sessiontime
                          class={css({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            color: '#2f45c9',
                            fontWeight: '600',
                            fontSize: '0.8rem',
                            marginTop: '2px',
                            whiteSpace: 'nowrap',
                            flexWrap: 'nowrap',
                          })}
                        >
                          <i
                            class={`fa fa-clock ${css({
                              fontSize: '10px',
                            })}`}
                          />
                          <span
                            style={{
                              'white-space': 'nowrap',
                              'font-size': 'inherit',
                            }}
                          >
                            {x.start}{' '}
                            <span
                              class={css({ opacity: '0.55' })}
                              aria-label='to'
                            >
                              →
                            </span>{' '}
                            {x.end}
                          </span>
                        </sessiontime>
                      </sessioninfo>
                    </li>
                  )}
                </For>
              </ol>
              <Show when={hasMore()}>
                <div
                  class={css({
                    display: 'flex',
                    justifyContent: 'center',
                    marginTop: '10px',
                  })}
                >
                  <button
                    type='button'
                    onClick={() => setExpanded(!expanded())}
                    class={css({
                      display: 'inline-block',
                      minHeight: '36px',
                      paddingLeft: '14px',
                      paddingRight: '14px',
                      backgroundColor: 'white',
                      color: '#14213d',
                      border: '1.5px solid #d5dae3',
                      borderRadius: '999px',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      '&:focus-visible': {
                        outline: '2px solid #14213d',
                        outlineOffset: '2px',
                      },
                    })}
                  >
                    {expanded()
                      ? t('activities.list.view_less')
                      : t('activities.list.view_more', {
                          n: m.items.length - 4,
                        })}
                  </button>
                </div>
              </Show>
            </section>
          );
        }}
      </For>
    </monthgrid>
  );
};
