import { Card } from '@app/view/theme/Card';
import { ReadMoreText } from '@app/view/theme/ReadMoreText';
import { t } from '@config/i18n';
import { Component, Show, css } from '@config/solidjs';
import { screen } from '@config/style';
import { TActivityActivityGetActivity } from '@schema/activity';
import { ActivityBadges } from '~activities/view/ui/ActivityBadges';
import { ActivityDetailMeta } from './ActivityDetailMeta';

export const ActivityDetailHeader: Component<{
  activityId: string;
  activity: TActivityActivityGetActivity['res']['activity'];
}> = (props) => {
  return (
    <Card
      class={css({
        borderRadius: '20px',
        padding: '18px 22px',
      })}
      aria-label={t('activities.detail.aria.details')}
    >
      <headerrow
        class={css({
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gridTemplateAreas: '"title actions" "badge actions"',
          alignItems: 'start',
          gap: '6px 12px',
          marginBottom: '12px',
          [screen.mobile]: {
            gridTemplateAreas: '"title title" "badge actions"',
          },
        })}
      >
        <heading
          class={css({
            gridArea: 'title',
            display: 'block',
            margin: '0',
            fontSize: 'clamp(1.3rem, 4vw, 1.4rem)',
            fontWeight: '700',
            lineHeight: '1.25',
            letterSpacing: '-0.01em',
            color: '#12233f',
          })}
        >
          {props.activity.title}
        </heading>
        <badgearea
          class={css({
            gridArea: 'badge',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '6px',
            span: {
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: '600',
              padding: '3px 10px',
              borderRadius: '999px',
              border: '1px solid #e3e7ee',
              background: '#fff',
              color: '#12233f',
            },
          })}
        >
          <Show when={props.activity.details.source_activity_id}>
            <span>{props.activity.details.source_activity_id}</span>
          </Show>
          <ActivityBadges
            categoryIds={props.activity.category_ids}
            activityType={props.activity.activity_type}
          />
        </badgearea>
      </headerrow>

      <Show when={props.activity.description}>
        <ReadMoreText
          text={props.activity.description}
          maxLines={10}
          class={css({
            display: 'block',
            margin: '0 0 22px',
            color: '#5b6578',
            fontSize: '0.9rem',
            lineHeight: '1.6',
          })}
        />
      </Show>

      <ActivityDetailMeta
        activity={props.activity}
        timezone={props.activity.location?.timezone}
      />
    </Card>
  );
};
