import { Component, For, createMemo, css } from '@config/solidjs';
import { TActivityScheduleListSchema } from '@schema/resources/activity/schedule-list.resource';
import { TActivityScheduleSavedSchema } from '@schema/resources/activity/schedule-saved.resource';
import { ProgramCard } from '~activities/view/blocks/activities/ProgramCard';

export type TActivitySchedule =
  | TActivityScheduleListSchema
  | TActivityScheduleSavedSchema;

export type TActivityProgram = Pick<
  TActivityScheduleListSchema,
  | 'activity_type_id'
  | 'category_ids'
  | 'activity_type'
  | 'title'
  | 'location_id'
  | 'details'
  | 'timezone'
> & {
  key: string;
  distance: string;
  sessions: TActivitySchedule[];
};

const groupSchedules = (
  activities: TActivitySchedule[]
): TActivityProgram[] => {
  const map = new Map<string, TActivityProgram>();

  for (const activity of activities) {
    const key = `${activity.activity_type_id}:${activity.location_id}`;
    let program = map.get(key);

    if (!program) {
      program = {
        key,
        activity_type_id: activity.activity_type_id,
        category_ids: activity.category_ids,
        activity_type: activity.activity_type,
        title: activity.title,
        location_id: activity.location_id,
        timezone: activity.timezone,
        details: activity.details,
        distance: 'distance' in activity ? activity.distance : '',
        sessions: [],
      };
      map.set(key, program);
    }

    program.sessions.push(activity);
  }

  return [...map.values()]
    .map((program) => ({
      ...program,
      sessions: [...program.sessions].sort((a, b) => a.start_at - b.start_at),
    }))
    .sort(
      (a, b) =>
        (a.sessions[0]?.start_at ?? Number.POSITIVE_INFINITY) -
        (b.sessions[0]?.start_at ?? Number.POSITIVE_INFINITY)
    );
};

export const ProgramList: Component<{
  activities: TActivitySchedule[];
}> = (props) => {
  const programs = createMemo(() => groupSchedules(props.activities));

  return (
    <programlist
      class={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      })}
    >
      <For each={programs()}>
        {(program) => <ProgramCard program={program} />}
      </For>
    </programlist>
  );
};
