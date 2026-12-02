import { Component, css, For } from '@config/solidjs';
import type { TActivitySearchActivitySuggestions } from '@schema/activity';

export const SampleActivityList: Component<{
  activities: TActivitySearchActivitySuggestions['res']['activities'];
}> = (props) => (
  <activitylist
    class={css({
      display: 'grid',
      gap: '12px',
      activityitem: {
        display: 'block',
        padding: '12px 16px',
        border: '1px solid #e3e6ec',
        borderRadius: '12px',
      },
      a: { display: 'block', fontWeight: 'bold', color: '#14213d' },
      activitymeta: { display: 'block', marginTop: '4px', color: '#57565c' },
    })}
  >
    <For each={props.activities}>
      {(activity) => (
        <activityitem>
          <a
            href={`/sample/activity/${activity.location_id}-${activity.activity_schedule_id}`}
          >
            {activity.title}
          </a>
          <activitymeta>
            {activity.details.day} · {activity.details.time} ·{' '}
            {activity.distance}
          </activitymeta>
        </activityitem>
      )}
    </For>
  </activitylist>
);
