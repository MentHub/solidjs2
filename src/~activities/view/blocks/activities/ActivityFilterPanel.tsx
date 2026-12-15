import { t } from '@config/i18n';
import { Component, css, reconcile } from '@config/solidjs';
import { screen } from '@config/style';
import {
  TActivityTypeCategory,
  TActivityTypeType,
} from '@schema/resources/activity/type.resource';
import { ActivityStore } from '~activities/data/store/Activity.store';
import { ResultCount } from '~activities/view/blocks/shared/ResultCount';
import { FilterInput } from '~activities/view/formFields/FilterInput';
import { MonthYearPicker } from '~activities/view/formFields/MonthYearPicker';
import { MultiSelectFilter } from '~activities/view/formFields/MultiSelectFilter';
import { PostalCodeField } from '~activities/view/formFields/PostalCodeField';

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

export const ActivityFilterPanel: Component = () => {
  const { activityStore, setActivityStore } = ActivityStore;

  const results = () =>
    activityStore.form.search.data?.activities.length ??
    activityStore.suggestions.data?.activities.length ??
    0;

  const hasClearableFilters = () =>
    Boolean(
      activityStore.form.search.request?.body.filters.query ||
        activityStore.form.search.request?.body.fixed.age ||
        activityStore.form.search.request?.body.filters.category_ids?.length ||
        activityStore.form.search.request?.body.filters.activity_type?.length
    );

  const categoryOptions = () =>
    (Object.keys(categoryLabels) as TActivityTypeCategory[]).map((value) => ({
      value,
      label: categoryLabels[value](),
    }));

  const classificationOptions = () =>
    (Object.keys(classificationLabels) as TActivityTypeType[]).map((value) => ({
      value,
      label: classificationLabels[value](),
    }));

  // a multi-select emits a new array: merge it into the stored list in place,
  // so only the items that changed notify (IMMUTABLE_UPDATE_IN_STORE)
  const setListFilter = (
    key: 'category_ids' | 'activity_type',
    value: string[]
  ) =>
    setActivityStore((s) => {
      const filters = s.form.search.request?.body.filters as
        | Record<typeof key, string[] | undefined>
        | undefined;
      if (!filters) return;
      if (!value.length) filters[key] = undefined;
      else if (filters[key]) reconcile(value)(filters[key]);
      else filters[key] = value;
    });

  const clearSearchFilters = () => {
    const body = activityStore.form.search.request?.body;
    if (!body) return;

    setActivityStore('state', 'fixed', { age: undefined });
    setActivityStore('form', 'search', 'request', 'body', {
      fixed: activityStore.state.fixed,
      filters: {},
    });
  };

  return (
    <filterpanel
      class={css({
        display: 'block',
        backgroundColor: 'white',
        borderRadius: '16px',
        border: '1px solid #e6eaf0',
        padding: '18px',
        [screen.minTablet]: {
          padding: '20px',
        },
      })}
    >
      <searchinput
        class={css({
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          width: '100%',
          minHeight: '38px',
          paddingLeft: '18px',
          paddingRight: '18px',
          boxSizing: 'border-box',
          backgroundColor: '#f3f5f9',
          border: '1px solid #e3e7ee',
          borderRadius: '999px',
          fontSize: '14px',
          color: '#14213d',
          outline: 'none',
          '&:focus-within': {
            borderColor: '#14213d',
          },
        })}
      >
        <searchicon
          class={css({
            flex: 'none',
            color: '#8a92a3',
            fontSize: '14px',
            display: 'inline-flex',
            alignItems: 'center',
          })}
        >
          <i class='fa fa-search' />
        </searchicon>

        <input
          type='search'
          placeholder={t('activities.search.placeholder')}
          value={activityStore.form.search.request?.body.filters.query || ''}
          onInput={(e) =>
            setActivityStore(
              'form',
              'search',
              'request',
              'body',
              'filters',
              'query',
              e.currentTarget.value
            )
          }
          class={css({
            flex: '1',
            width: '100%',
            minWidth: 0,
            height: '36px',
            border: 'none',
            outline: 'none',
            backgroundColor: 'transparent',
            fontSize: '14px',
            color: '#14213d',
            appearance: 'none',
            '&::-webkit-search-cancel-button': { appearance: 'none' },
            '::placeholder': { color: '#8a92a3' },
          })}
        />
      </searchinput>

      <filtergrid
        class={css({
          display: 'flex',
          flexWrap: 'nowrap',
          alignItems: 'flex-end',
          gap: '12px',
          marginTop: '14px',
          minWidth: 0,
          overflowX: 'auto',
          overflowY: 'hidden',
          WebkitOverflowScrolling: 'touch',
          '&::-webkit-scrollbar': { height: '4px' },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#d5dae3',
            borderRadius: '999px',
          },
          '&::-webkit-scrollbar-track': { backgroundColor: 'transparent' },
        })}
      >
        <postalcode
          class={css({
            display: 'flex',
            flexDirection: 'column',
            flex: '0 0 100px',
            minWidth: 0,
          })}
        >
          <PostalCodeField
            value={activityStore.state.fixed.postal_code}
            onSaved={(postalCode) => {
              setActivityStore('state', 'fixed', 'postal_code', postalCode);
              setActivityStore(
                'form',
                'search',
                'request',
                'body',
                'fixed',
                'postal_code',
                postalCode
              );
            }}
          />
        </postalcode>

        <distance
          class={css({
            display: 'flex',
            flexDirection: 'column',
            flex: '0 0 84px',
            minWidth: 0,
          })}
        >
          <FilterInput
            label={t('activities.filters.distance')}
            type='number'
            width='100%'
            min='1'
            max='100'
            step='1'
            placeholder={t('activities.filters.km')}
            value={activityStore.form.search.request?.body.fixed.distance ?? ''}
            onInput={(value) => {
              const distance = Number(value) || 1;
              setActivityStore('state', 'fixed', 'distance', distance);
              setActivityStore(
                'form',
                'search',
                'request',
                'body',
                'fixed',
                'distance',
                distance
              );
            }}
          />
        </distance>

        <dob
          class={css({
            display: 'flex',
            flexDirection: 'column',
            flex: '0 0 auto',
          })}
        >
          <MonthYearPicker
            label={t('activities.filters.dob')}
            value={activityStore.form.search.request?.body.fixed.age}
            onInput={(value) =>
              setActivityStore(
                'form',
                'search',
                'request',
                'body',
                'fixed',
                'age',
                value
              )
            }
          />
        </dob>

        <MultiSelectFilter
          label={t('activities.filters.category')}
          options={categoryOptions()}
          value={activityStore.form.search.request?.body.filters.category_ids}
          onChange={(value) => setListFilter('category_ids', value)}
        />

        <MultiSelectFilter
          label={t('activities.filters.classification')}
          options={classificationOptions()}
          value={activityStore.form.search.request?.body.filters.activity_type}
          onChange={(value) => setListFilter('activity_type', value)}
        />

        <ResultCount count={results()} align='left' />
        {hasClearableFilters() && (
          <button
            type='button'
            onClick={clearSearchFilters}
            class={css({
              flex: 'none',
              alignSelf: 'flex-end',
              height: '36px',
              border: '1px solid #e3e7ee',
              borderRadius: '999px',
              padding: '0 12px',
              color: '#5b6578',
              backgroundColor: 'white',
              fontSize: '12px',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              '&:hover': {
                borderColor: '#14213d',
                color: '#14213d',
              },
            })}
          >
            {t('activities.filters.clear')}
          </button>
        )}
      </filtergrid>
    </filterpanel>
  );
};
