import { t } from '@config/i18n';
import {
  localDayDateAbbrevString,
  localIsoDateString,
  localTimeString,
} from '@config/intl';
import {
  Component,
  For,
  Show,
  createMemo,
  createSignal,
  css,
} from '@config/solidjs';
import { screen } from '@config/style';
import type { TActivityProgram } from '~activities/view/blocks/activities/ProgramList';
import { ProgramSessionRow } from '~activities/view/blocks/activities/ProgramSessionRow';
import { ActivityBadges } from '~activities/view/ui/ActivityBadges';

const INITIAL_VISIBLE = 2;

const stripCourseCode = (title: string) =>
  title.replace(/\s*#\s*\d+\s*$/, '').trim();

const stripAgeLabel = (age: string) => age.replace(/^age:\s*/i, '').trim();

type TRegistrationGroup = {
  key: string;
  label: string;
  sessions: TActivityProgram['sessions'];
};

const registrationOpensLabel = (
  bookingStartDate: number,
  timezone: TTimezoneISO
): string => {
  if (!bookingStartDate) return t('activities.detail.registration.open');

  const date = new Date(bookingStartDate);

  return `${t(
    'activities.list.registration_opens'
  )} - ${localDayDateAbbrevString(date, timezone)} · ${localTimeString(
    date,
    timezone
  )}`;
};

export const ProgramCard: Component<{
  program: TActivityProgram;
}> = (props) => {
  const [expandedGroups, setExpandedGroups] = createSignal<string[]>([]);
  const timezone = () => props.program.timezone;

  const sessions = createMemo(() =>
    [...props.program.sessions].sort((a, b) => a.start_at - b.start_at)
  );

  const registrationGroups = createMemo(() => {
    const groups: TRegistrationGroup[] = [];

    for (const session of sessions()) {
      const key = session.booking_start_date
        ? localIsoDateString(session.booking_start_date, timezone())
        : 'open';
      const label = registrationOpensLabel(
        session.booking_start_date,
        timezone()
      );

      let group = groups.find((item) => item.key === key);

      if (!group) {
        group = { key, label, sessions: [] };
        groups.push(group);
      }

      group.sessions.push(session);
    }

    return groups;
  });

  const isGroupExpanded = (key: string) => expandedGroups().includes(key);
  const toggleGroup = (key: string) =>
    setExpandedGroups((current) =>
      current.includes(key)
        ? current.filter((expandedKey) => expandedKey !== key)
        : [...current, key]
    );

  return (
    <programcard
      class={css({
        display: 'block',
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 16px rgba(20, 33, 61, 0.05)',
        padding: '16px 16px 8px',
      })}
    >
      <programheader class={css({ display: 'block' })}>
        <programtitlerow
          class={css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
          })}
        >
          <programtitle
            class={css({
              display: 'block',
              flex: '1',
              minWidth: 0,
              fontSize: '20px',
              fontWeight: 700,
              lineHeight: '1.25',
              letterSpacing: '-0.01em',
              color: '#14213d',
            })}
          >
            {stripCourseCode(props.program.title)}
          </programtitle>
        </programtitlerow>

        <Show when={props.program.details.age}>
          <programage
            class={css({
              float: 'right',
              marginTop: '11px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              flex: 'none',
              fontSize: '12px',
              fontWeight: 600,
              color: '#5b6578',
              whiteSpace: 'nowrap',
              [screen.minTablet]: {
                fontSize: '13px',
              },
            })}
          >
            <i
              class='fa fa-child'
              aria-hidden='true'
              style={{ 'font-size': '12px', color: '#5b6578' }}
            />
            {t('activities.list.age', {
              n: stripAgeLabel(props.program.details.age),
            })}
          </programage>
        </Show>

        <ActivityBadges
          categoryIds={props.program.category_ids}
          activityType={props.program.activity_type}
          class={css({ marginTop: '8px' })}
        />

        <Show when={props.program.distance || props.program.details.venue}>
          <programlocation
            class={css({
              display: 'block',
              marginTop: '12px',
              [screen.desktop]: {
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              },
            })}
          >
            <Show when={props.program.distance}>
              <programlocationline
                class={css({
                  display: 'flex',
                  alignItems: 'center',
                  width: '100%',
                  gap: '8px',
                  [screen.desktop]: {
                    display: 'contents',
                  },
                })}
              >
                <programdistance
                  class={css({
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    backgroundColor: '#eef2f8',
                    borderRadius: '999px',
                    paddingLeft: '8px',
                    paddingRight: '8px',
                    paddingTop: '3px',
                    paddingBottom: '3px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#4a5468',
                    whiteSpace: 'nowrap',
                  })}
                >
                  <i
                    class={`fa fa-map-marker-alt ${css({
                      display: 'none',
                      flex: 'none',
                      fontSize: '10px',
                      [screen.desktop]: {
                        display: 'inline-block',
                      },
                    })}`}
                    aria-hidden='true'
                  />
                  {t('activities.list.km', { n: props.program.distance })}
                </programdistance>
              </programlocationline>
            </Show>

            <Show when={props.program.details.venue}>
              <programvenuewrapper
                class={css({
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  marginTop: props.program.distance ? '6px' : '0',
                  [screen.desktop]: {
                    alignItems: 'center',
                    order: '1',
                    marginTop: '0',
                  },
                })}
              >
                <i
                  class={`fa fa-map-marker-alt ${css({
                    [screen.desktop]: {
                      display: 'none',
                    },
                  })}`}
                  aria-hidden='true'
                  style={{
                    flex: 'none',
                    'font-size': '15px',
                    color: '#5b6578',
                    'margin-top': '2px',
                  }}
                />
                <programvenue
                  class={css({
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 600,
                    lineHeight: '1.4',
                    color: '#33415c',
                  })}
                >
                  {props.program.details.venue}
                </programvenue>
              </programvenuewrapper>
            </Show>
          </programlocation>
        </Show>
      </programheader>

      <programsessions
        class={css({
          display: 'block',
          marginTop: '8px',
          borderTop: '1px solid #e8ecf2',
          registrationgroup: {
            display: 'block',
            '&:first-of-type': {
              programregistration: {
                marginTop: '8px',
              },
            },
            '&:not(:first-of-type)': {
              marginTop: '12px',
              paddingTop: '12px',
              borderTop: '1px solid #e8ecf2',
            },
            programregistration: {
              display: 'inline-block',
              maxWidth: '100%',
              marginBottom: '8px',
              backgroundColor: '#eef2f8',
              color: '#4a5468',
              fontSize: '11px',
              fontWeight: 600,
              lineHeight: '1.4',
              padding: '6px 10px',
              borderRadius: '999px',
              [screen.minTablet]: {
                fontSize: '12px',
              },
            },
          },
        })}
      >
        <For each={registrationGroups()}>
          {(group) => (
            <registrationgroup>
              <Show when={group.label}>
                <programregistration>{group.label}</programregistration>
              </Show>
              <For
                each={
                  isGroupExpanded(group.key)
                    ? group.sessions
                    : group.sessions.slice(0, INITIAL_VISIBLE)
                }
              >
                {(session) => <ProgramSessionRow session={session} />}
              </For>
              <Show when={group.sessions.length > INITIAL_VISIBLE}>
                <programmore
                  class={css({
                    display: 'block',
                    paddingTop: '6px',
                    paddingBottom: '8px',
                    textAlign: 'center',
                  })}
                >
                  <button
                    type='button'
                    aria-expanded={(isGroupExpanded(group.key)) ? 'true' : 'false'}
                    onClick={() => toggleGroup(group.key)}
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
                    {isGroupExpanded(group.key)
                      ? t('activities.list.view_less')
                      : t('activities.list.view_more', {
                          n: group.sessions.length - INITIAL_VISIBLE,
                        })}
                  </button>
                </programmore>
              </Show>
            </registrationgroup>
          )}
        </For>
      </programsessions>
    </programcard>
  );
};
