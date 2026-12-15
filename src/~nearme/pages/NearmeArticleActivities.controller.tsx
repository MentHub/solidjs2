import { Loading } from '@app/view/theme/Loading';
import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';
import { createHandleApiResource } from '@config/axios';
import { t } from '@config/i18n';
import { localIsoDateString } from '@config/intl';
import {
  Component,
  css,
  Loading as LoadingBoundary,
  Show,
} from '@config/solidjs';
import { screen } from '@config/style';
// TODO(AGENTS.md §2): domain → domain import; move the program list
// (ProgramList, ProgramCard, ProgramSessionRow, SaveActivityButton) to @app
import { ProgramList } from '~activities/view/blocks/activities/ProgramList';
import { nearmeActivitySearch } from '~nearme/data/api/post';
import type { CityMatch } from '~nearme/data/city/get';
import { NearmeStore } from '~nearme/data/store/Nearme.store';
import type { NearmeQrArticle } from '~nearme/data/type/nearmeQr.type';

/** `"a, b ,c"` → `['a', 'b', 'c']` */
const idList = (value: string) =>
  value
    .split(',')
    .map((id) => id.replace(/\s+/g, ''))
    .filter(Boolean);

/**
 * Activities near the city that match an article (its search query,
 * categories and activity types). Part of the server-rendered page.
 */
export const NearmeArticleActivities: Component<{
  /** cache key: `<country>-<region>-<city>-<articleId>` */
  articlePath: string;
  city: CityMatch;
  search: NearmeQrArticle['m'];
}> = (props) => {
  const { nearmeStore, setNearmeStore } = NearmeStore;

  const activities = createHandleApiResource(() => props.articlePath, {
    route: () =>
      nearmeActivitySearch({
        body: {
          fixed: {
            country: props.city.country.code,
            lat: props.city.city.geo.lat,
            lon: props.city.city.geo.lng,
            distance: props.city.city.geo.radius,
          },
          filters: {
            query: props.search.search_query.trim(),
            category_ids: idList(props.search.category),
            activity_type: idList(props.search.activity_type),
            start_date: localIsoDateString(Date.now()),
          },
        },
      }),
    readCache: (articlePath) => nearmeStore.activities[articlePath],
    setResponse: (articlePath, response) =>
      setNearmeStore('activities', articlePath, response),
    hideErrorAlert: true,
    ssr: true,
  });

  return (
    <articleactivities
      class={css({
        display: 'block',
        padding: '40px 1rem',
        background: '#e9e5df',
        [screen.mobile]: { padding: '20px 1rem' },
        articleactivityresults: {
          display: 'block',
          maxWidth: '800px',
          margin: '0 auto',
        },
      })}
    >
      <articleactivityresults>
        <LoadingBoundary on={props.articlePath} fallback={<SkeletonBasic />}>
          <Loading
            parameter={activities()}
            isEmpty={activities().data?.activities.length === 0}
            emptyLabel={t('app.nearme.no_activities_found')}
          />
          <Show when={activities().data?.activities}>
            {(list) => <ProgramList activities={list()} />}
          </Show>
        </LoadingBoundary>
      </articleactivityresults>
    </articleactivities>
  );
};
