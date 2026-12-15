import { t } from '@config/i18n';
import { Component, For, css } from '@config/solidjs';
import { screen } from '@config/style';
import {
  TActivityTypeCategory,
  TActivityTypeType,
} from '@schema/resources/activity/type.resource';

type TBadgeVisual = {
  icon: string;
  color: string;
  backgroundColor: string;
};

const categoryLabels: Record<TActivityTypeCategory, () => string> = {
  sports: () => t('activities.filters.category.sports'),
  fitness: () => t('activities.filters.category.fitness'),
  arts: () => t('activities.filters.category.arts'),
  learning: () => t('activities.filters.category.learning'),
  recreation: () => t('activities.filters.category.recreation'),
  child_care: () => t('activities.filters.category.child_care'),
};

const classificationLabels: Record<TActivityTypeType, () => string> = {
  event: () => t('activities.filters.classification.event'),
  drop_in: () => t('activities.filters.classification.drop_in'),
  camp: () => t('activities.filters.classification.camp'),
  workshop: () => t('activities.filters.classification.workshop'),
  class: () => t('activities.filters.classification.class'),
};

const categoryVisuals: Record<TActivityTypeCategory, TBadgeVisual> = {
  sports: {
    icon: 'fa fa-futbol',
    color: '#0f5132',
    backgroundColor: '#d1f2e0',
  },
  fitness: {
    icon: 'fa fa-dumbbell',
    color: '#8a3d00',
    backgroundColor: '#ffe6cc',
  },
  arts: {
    icon: 'fa fa-palette',
    color: '#7a1fa2',
    backgroundColor: '#f3e0ff',
  },
  learning: {
    icon: 'fa fa-book',
    color: '#124a8a',
    backgroundColor: '#dbeafe',
  },
  recreation: {
    icon: 'fa fa-gamepad',
    color: '#0b6b6b',
    backgroundColor: '#d4f5f5',
  },
  child_care: {
    icon: 'fa fa-child',
    color: '#a13d63',
    backgroundColor: '#ffe0ec',
  },
};

const classificationVisuals: Record<TActivityTypeType, TBadgeVisual> = {
  event: {
    icon: 'fa fa-ticket-alt',
    color: '#8a1c3b',
    backgroundColor: '#ffe0e6',
  },
  drop_in: {
    icon: 'fa fa-door-open',
    color: '#0b6b6b',
    backgroundColor: '#d4f5f5',
  },
  camp: {
    icon: 'fa fa-campground',
    color: '#2f6b1f',
    backgroundColor: '#def5d4',
  },
  workshop: {
    icon: 'fa fa-tools',
    color: '#8a3d00',
    backgroundColor: '#ffe6cc',
  },
  class: {
    icon: 'fa fa-chalkboard-teacher',
    color: '#7a1fa2',
    backgroundColor: '#f3e0ff',
  },
};

export const ActivityBadges: Component<{
  categoryIds: TActivityTypeCategory[];
  activityType: TActivityTypeType;
  class?: string;
}> = (props) => {
  const activityType = () =>
    (props.activityType as string) === 'program' ? 'class' : props.activityType;

  return (
    <activitybadges
      class={[
        css({
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '6px',
          badge: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            paddingLeft: '8px',
            paddingRight: '8px',
            paddingTop: '3px',
            paddingBottom: '3px',
            borderRadius: '999px',
            fontSize: '11px',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            i: { fontSize: '10px' },
          },
          [screen.minTablet]: {
            badge: { fontSize: '12px', i: { fontSize: '11px' } },
          },
        }),
        props.class,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <badge
        style={{
          color: classificationVisuals[activityType()].color,
          'background-color':
            classificationVisuals[activityType()].backgroundColor,
        }}
      >
        <i
          class={classificationVisuals[activityType()].icon}
          aria-hidden='true'
        />
        {classificationLabels[activityType()]()}
      </badge>
      <For each={props.categoryIds}>
        {(category) => (
          <badge
            style={{
              color: categoryVisuals[category].color,
              'background-color': categoryVisuals[category].backgroundColor,
            }}
          >
            <i class={categoryVisuals[category].icon} aria-hidden='true' />
            {categoryLabels[category]()}
          </badge>
        )}
      </For>
    </activitybadges>
  );
};
