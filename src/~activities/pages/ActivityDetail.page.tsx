import { LocationStore } from '@app/data/store/Location.store';
import { SeoHead } from '@app/view/seo/SeoHead';
import { Loading } from '@app/view/theme/Loading';
import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';
import { createHandleApiResource } from '@config/axios';
import { language, t } from '@config/i18n';
import {
  localDayDateAbbrevString,
  localIsoDateString,
  localTimeString,
} from '@config/intl';
import {
  Component,
  Loading as LoadingBoundary,
  Show,
  createMemo,
  createSignal,
  css,
  onBrowser,
  useParams,
} from '@config/solidjs';
import { screen } from '@config/style';
import { getActivity } from '~activities/data/api/get';
import { ActivityStore } from '~activities/data/store/Activity.store';
import {
  ActivityDetailCalendar,
  ActivityDetailDates,
  ActivityDetailHeader,
  ActivityDetailPricing,
  ActivityDetailWeekSchedule,
  ScheduleHeader,
} from '~activities/view/blocks/activitydetail';
import { ActivityDetailTopbar } from '~activities/view/ui/ActivityDetail.topbar';
import { SaveActivityButton } from '~activities/view/ui/SaveActivityButton';

export type TScheduleSession = {
  n: number;
  start: string;
  end: string;
  date: Date;
  dayKey: string;
  day: number;
  weekdayLong: string;
  weekdayShort: string;
  monthKey: string;
  monthName: string;
  monthNameLong: string;
  monthIndex: number;
  year: string;
  isPast: boolean;
};

const monthColors = [
  '#F5E1C8', // Soft cream peach
  '#F3D5C4', // Pale apricot
  '#F1D0CE', // Blush pink
  '#EECBD4', // Dusty blush
  '#E8CDE0', // Soft rose
  '#E1D0EB', // Pale lavender
  '#D8D0EF', // Soft lilac
  '#D2D5F0', // Misty periwinkle
  '#D0DDF2', // Powder blue
  '#D9D8EF', // Blue lavender
  '#E4D6EB', // Muted lilac
  '#EBD7D9', // Soft dusty rose
];

export const ActivityDetailPage: Component = () => {
  const params = useParams<{ id: string }>();
  const { activityStore, setActivityStore } = ActivityStore;
  const { showUi } = LocationStore;
  const [view, setView] = createSignal<'list' | 'calendar'>('calendar');

  onBrowser(() => showUi('tabbar', false));

  const activitySlot = createHandleApiResource(() => params.id, {
    route: (activityId) => getActivity({ params: { activityId } }),
    readCache: (activityId) => activityStore.activity[activityId],
    setResponse: (activityId, response) =>
      setActivityStore('activity', activityId, response),
    ssr: true,
  });

  const activity = () => activitySlot()?.data?.activity;
  const timezone = () => activity()?.location.timezone;
  const isMembership = () => activity()?.schedule_type === 'recurring';
  const weekSchedule = () => activity()?.week_schedule ?? [];
  const formatPrice = (amount: number) => {
    const currency = activity()?.location?.currency_code;
    return currency
      ? new Intl.NumberFormat(language(), {
          style: 'currency',
          currency,
        }).format(amount)
      : new Intl.NumberFormat(language(), {
          maximumFractionDigits: 2,
        }).format(amount);
  };
  const priceLines = () => {
    const price = activity()?.price;
    if (price?.prices.length) {
      return price.prices.map((item) => ({
        description: item.description,
        amount: formatPrice(item.amount),
      }));
    }

    if (
      price &&
      Number.isFinite(price.min_amount) &&
      Number.isFinite(price.max_amount) &&
      (price.min_amount > 0 || price.max_amount > 0)
    ) {
      const min = formatPrice(price.min_amount);
      const max = formatPrice(price.max_amount);
      return [
        {
          description: '',
          amount: price.min_amount === price.max_amount ? min : `${min}–${max}`,
        },
      ];
    }

    return [];
  };
  const priceSummary = () => {
    const price = activity()?.price;
    if (!price) return '';

    const listedAmounts = price.prices
      .map((item) => item.amount)
      .filter((amount) => Number.isFinite(amount));
    const amounts = listedAmounts.length
      ? listedAmounts
      : [price.min_amount, price.max_amount].filter((amount) =>
          Number.isFinite(amount)
        );
    if (!amounts.length || amounts.every((amount) => amount === 0)) return '';

    const min = Math.min(...amounts);
    const max = Math.max(...amounts);
    return min === max
      ? formatPrice(min)
      : `${formatPrice(min)} - ${formatPrice(max)}`;
  };

  const sessions = createMemo<TScheduleSession[]>(() => {
    const data = activity();
    const tz = timezone();
    if (!data || !tz) return [];

    const now = Date.now();
    return (data.dates || [])
      .filter(
        (d) => d && typeof d.start === 'number' && typeof d.end === 'number'
      )
      .slice()
      .sort((a, b) => a.start - b.start)
      .map((d, i) => {
        const dt = new Date(d.start);
        return {
          n: i + 1,
          start: localTimeString(dt, tz),
          end: localTimeString(d.end, tz),
          date: dt,
          dayKey: localIsoDateString(dt, tz),
          day: Number(
            dt.toLocaleDateString('en-US', { day: 'numeric', timeZone: tz })
          ),
          weekdayLong: dt.toLocaleDateString(language(), {
            weekday: 'long',
            timeZone: tz,
          }),
          weekdayShort: dt.toLocaleDateString(language(), {
            weekday: 'short',
            timeZone: tz,
          }),
          monthKey: localIsoDateString(dt, tz).slice(0, 7),
          monthName: dt.toLocaleDateString(language(), {
            month: 'short',
            timeZone: tz,
          }),
          monthNameLong: dt.toLocaleDateString(language(), {
            month: 'long',
            timeZone: tz,
          }),
          monthIndex:
            Number(
              dt.toLocaleDateString('en-US', {
                month: 'numeric',
                timeZone: tz,
              })
            ) - 1,
          year: dt.toLocaleDateString('en-US', {
            year: 'numeric',
            timeZone: tz,
          }),
          isPast: d.end < now,
        };
      });
  });

  const weekdays = createMemo(() =>
    Array.from({ length: 7 }, (_, i) =>
      new Date(Date.UTC(2024, 0, 1 + i)).toLocaleDateString(language(), {
        weekday: 'narrow',
        timeZone: 'UTC',
      })
    )
  );

  const monthNamesLong = createMemo(() =>
    Array.from({ length: 12 }, (_, i) =>
      new Date(Date.UTC(2024, i, 1)).toLocaleDateString(language(), {
        month: 'long',
        timeZone: 'UTC',
      })
    )
  );

  const weekDayLabels = createMemo(() =>
    Array.from({ length: 7 }, (_, i) =>
      new Date(Date.UTC(2024, 0, 7 + i)).toLocaleDateString(language(), {
        weekday: 'long',
        timeZone: 'UTC',
      })
    )
  );

  const formatWeekTime = (minutes: number) =>
    new Date(
      Date.UTC(2024, 0, 1, Math.floor(minutes / 60), minutes % 60)
    ).toLocaleTimeString(language(), {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'UTC',
    });

  const todayKey = createMemo(() => {
    const tz = timezone();
    return tz ? localIsoDateString(Date.now(), tz) : '';
  });

  const weeklyScheduleLabel = () => {
    const value = t('activities.detail.week.title');
    return !value || value.startsWith('{') || value.trim() === ''
      ? 'Weekly Schedule'
      : value;
  };

  const closedLabel = () => {
    const value = t('activities.detail.week.closed');
    return !value || value.startsWith('{') || value.trim() === ''
      ? 'No classes'
      : value;
  };

  const scheduleLabel = () => {
    const v = t('activities.detail.dates.title');
    return !v || v.startsWith('{') || v.trim() === '' ? 'Schedule' : v;
  };

  const sessionLabel = () => {
    const n = String(sessions().length);
    const v = t('activities.detail.dates.sessions', { n });
    return !v || v.startsWith('{') || v.trim() === '' ? `${n} sessions` : v;
  };

  const classLabel = (n: number) => {
    const v = t('activities.detail.dates.class', { n: String(n) });
    return !v || v.startsWith('{') || v.trim() === '' ? `Class ${n}` : v;
  };

  const registrationState = () => {
    const raw = activity()?.booking_start_date;
    if (!raw) return 'open';
    return raw > Date.now() ? 'future' : 'past';
  };

  const registrationDateText = () => {
    const raw = activity()?.booking_start_date;
    if (!raw) return '';
    const dt = new Date(raw);
    const tz = timezone();
    return `${localDayDateAbbrevString(dt, tz)} · ${localTimeString(dt, tz)}`;
  };

  const registrationActivityId = () => {
    const a = activity();
    return a ? `${a.location_id}-${a.activity_schedule_id}` : '';
  };

  const bookingUrl = () => {
    const url = activity()?.booking_url;
    if (!url) return '';
    return url.includes('://') ? url : `https://${url}`;
  };

  const mobileActionClass = css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 'none',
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
    '&:hover': { background: '#12233f' },
  });

  return (
    <>
      <ActivityDetailTopbar />
      {/* own boundary, per activity: navigating here shows the skeleton at
          once instead of holding the previous page until the data lands */}
      <LoadingBoundary on={params.id} fallback={<SkeletonBasic />}>
        {/* keyed: each activity mounts its own view (the data store keeps
            identity across refreshes of the same activity) */}
        <Show when={params.id} keyed>
          {(_activityId) => (
            <>
              <Loading parameter={activitySlot() ?? {}} />
              {activitySlot()?.data && (
                <>
                  <SeoHead
                    title={activitySlot()!.data!.activity.title}
                    description={activitySlot()!.data!.activity.description}
                    path={`/activities/${params.id}`}
                  />
                  <main
                    class={css({
                      width: '100%',

                      color: '#12233f',
                      fontFamily: 'inherit',
                      lineHeight: '1.55',

                      display: 'grid',
                      gap: '12px',
                      alignContent: 'start',
                      [screen.mobile]: {
                        padding: '10px',
                      },
                    })}
                    aria-label={t('activities.detail.aria.details')}
                  >
                    <ActivityDetailHeader
                      activityId={params.id}
                      activity={activitySlot()!.data!.activity}
                    />
                    <ActivityDetailPricing
                      priceLines={priceLines()}
                      priceSummary={priceSummary()}
                      priceNote={activitySlot()!.data!.activity.price.note}
                    />

                    <Show
                      when={
                        isMembership()
                          ? weekSchedule().some((day) => day.length > 0)
                          : sessions().length > 0
                      }
                    >
                      <section
                        class={css({
                          display: 'block',
                          fontFamily: 'inherit',
                          borderRadius: '20px',
                          border: '1px solid #e8ecf2',
                          boxShadow: '0 2px 10px rgba(18,35,63,.06)',
                          background: '#fff',
                          overflow: 'hidden',
                          marginTop: '10px',
                        })}
                        aria-label={scheduleLabel()}
                      >
                        <div>
                          <ScheduleHeader
                            label={
                              isMembership()
                                ? weeklyScheduleLabel()
                                : scheduleLabel()
                            }
                            scheduleType={
                              activitySlot()!.data!.activity.schedule_type
                            }
                            sessions={
                              isMembership() ? undefined : sessionLabel()
                            }
                            view={view()}
                            onViewChange={isMembership() ? undefined : setView}
                          />
                        </div>

                        <Show
                          when={isMembership()}
                          fallback={
                            <>
                              <Show when={view() === 'calendar'}>
                                <ActivityDetailCalendar
                                  sessions={sessions()}
                                  todayKey={todayKey()}
                                  weekdays={weekdays()}
                                  monthNamesLong={monthNamesLong()}
                                  scheduleLabel={scheduleLabel()}
                                  sessionLabel={sessionLabel()}
                                  classLabel={classLabel}
                                  monthColors={monthColors}
                                  view={view()}
                                  onViewChange={setView}
                                />
                              </Show>
                              <Show when={view() === 'list'}>
                                <ActivityDetailDates
                                  sessions={sessions()}
                                  scheduleLabel={scheduleLabel()}
                                  sessionLabel={sessionLabel()}
                                  classLabel={classLabel}
                                  monthColors={monthColors}
                                  view={view()}
                                  onViewChange={setView}
                                />
                              </Show>
                            </>
                          }
                        >
                          <ActivityDetailWeekSchedule
                            weekSchedule={weekSchedule()}
                            dayLabels={weekDayLabels()}
                            formatTime={formatWeekTime}
                            closedLabel={closedLabel()}
                          />
                        </Show>
                      </section>
                    </Show>
                  </main>
                  <Show
                    when={
                      activity()?.booking_url ||
                      registrationState() === 'future'
                    }
                  >
                    <div
                      class={css({
                        display: 'none',
                        [screen.mobile]: {
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          flexWrap: 'wrap',
                          position: 'fixed',
                          left: '0px',
                          right: '0px',
                          bottom: '0px',
                          zIndex: 800,
                          padding: '12px 16px',
                          paddingBottom:
                            'calc(env(safe-area-inset-bottom, 0px) + 12px)',
                          background: '#fff',
                          boxShadow: '0 4px 16px rgba(18,35,63,.2)',
                        },
                      })}
                    >
                      <Show
                        when={registrationState() === 'open'}
                        fallback={
                          <div
                            class={css({
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '2px',
                              minWidth: '0',
                              flex: '1 1 auto',
                            })}
                          >
                            <span
                              class={css({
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
                        }
                      >
                        <span
                          class={css({
                            fontSize: '0.875rem',
                            fontWeight: '700',
                            color: '#12233f',
                            minWidth: '0',
                            flex: '1 1 auto',
                          })}
                        >
                          {t('activities.detail.registration.open')}
                        </span>
                      </Show>
                      <Show
                        when={registrationState() === 'future'}
                        fallback={
                          <a
                            class={mobileActionClass}
                            href={
                              activity()!.booking_url.includes('://')
                                ? activity()!.booking_url
                                : `https://${activity()!.booking_url}`
                            }
                            target='_blank'
                            rel='noopener'
                          >
                            {t('activities.detail.book_now')}
                          </a>
                        }
                      >
                        <div
                          class={css({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            flex: 'none',
                          })}
                        >
                          <SaveActivityButton
                            activityId={registrationActivityId()}
                            label={t('activities.detail.save')}
                            class={mobileActionClass}
                          />
                          <Show when={activity()!.booking_url}>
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
                              <i
                                class='fas fa-external-link-alt'
                                aria-hidden='true'
                              />
                            </a>
                          </Show>
                        </div>
                      </Show>
                    </div>
                    <div
                      class={css({
                        display: 'none',
                        [screen.mobile]: {
                          display: 'block',
                          height: '132px',
                        },
                      })}
                    />
                  </Show>
                </>
              )}
            </>
          )}
        </Show>
      </LoadingBoundary>
    </>
  );
};
