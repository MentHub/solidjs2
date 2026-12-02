import { Component, css } from '@config/solidjs';
import type { TActivityActivityGetActivity } from '@schema/activity';

export const SampleActivityDetail: Component<{
  activity: TActivityActivityGetActivity['res']['activity'];
}> = (props) => (
  <activitydetail
    class={css({
      display: 'block',
      h1: { margin: '0 0 8px', fontSize: '24px', color: '#14213d' },
      activitymeta: { display: 'block', color: '#57565c' },
      p: { marginTop: '12px', lineHeight: '1.5' },
    })}
  >
    <h1>{props.activity.title}</h1>
    <activitymeta>
      {props.activity.details.day} · {props.activity.details.time} ·{' '}
      {props.activity.details.venue}
    </activitymeta>
    <p>{props.activity.description}</p>
  </activitydetail>
);
