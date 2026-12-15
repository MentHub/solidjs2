import { NotFoundErrorScreen } from '@app/view/errorScreens/NotFoundErrorScreen';
import { SeoHead } from '@app/view/seo/SeoHead';
import { language, t } from '@config/i18n';
import {
  Component,
  createMemo,
  css,
  Loading,
  Show,
  useParams,
} from '@config/solidjs';
import { screen } from '@config/style';
import {
  getNearmeCityTopics,
  NEARME_ARTICLE_LANGUAGES,
} from '~nearme/data/article/get';
import { getCityByPath } from '~nearme/data/city/get';
import { NearmeArticleList } from '~nearme/view/blocks/NearmeArticleList';

export const NearmeCityPage: Component = () => {
  const params = useParams<{
    countrySlug: string;
    regionSlug: string;
    citySlug: string;
  }>();
  const city = createMemo(() =>
    getCityByPath(params.countrySlug, params.regionSlug, params.citySlug)
  );
  const cityPath = () =>
    `/near-me/${params.countrySlug}/${params.regionSlug}/${params.citySlug}`;

  // Async memo: SSR waits for it and serializes the topics into the page;
  // hydration adopts them without reading the files again. It re-reads on a
  // language change; `undefined` (no file for the language) renders a 404.
  const topics = createMemo(
    async () => {
      const cityName = city()?.city.name;
      if (!cityName) return;
      return getNearmeCityTopics(language(), cityName);
    },
    { deferStream: true }
  );

  return (
    <nearmecity
      class={css({
        display: 'block',
        width: '100%',
        padding: '24px 4rem 48px',
        boxSizing: 'border-box',
        [screen.tablet]: { paddingLeft: '2rem', paddingRight: '2rem' },
        [screen.mobile]: { padding: '16px 1rem 32px' },
        cityheader: {
          display: 'block',
          marginBottom: '20px',
          h1: {
            margin: 0,
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            fontWeight: 700,
            color: '#123859',
          },
        },
      })}
    >
      <Show when={city()} fallback={<NotFoundErrorScreen />}>
        {(found) => (
          <Loading>
            {/* status codes need the head unsent: `topics` defers the stream */}
            <Show when={topics()} fallback={<NotFoundErrorScreen />}>
              {(list) => (
                <>
                  <SeoHead
                    title={t('app.nearme.city.activities_in', {
                      city: found().city.name,
                    })}
                    path={cityPath()}
                    languages={NEARME_ARTICLE_LANGUAGES}
                  />
                  <cityheader>
                    <h1>
                      {t('app.nearme.city.activities_in', {
                        city: found().city.name,
                      })}
                    </h1>
                  </cityheader>
                  <NearmeArticleList topics={list()} path={cityPath()} />
                </>
              )}
            </Show>
          </Loading>
        )}
      </Show>
    </nearmecity>
  );
};
