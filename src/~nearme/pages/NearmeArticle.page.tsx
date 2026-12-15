import { NotFoundErrorScreen } from '@app/view/errorScreens/NotFoundErrorScreen';
import { SeoHead } from '@app/view/seo/SeoHead';
import { language, t } from '@config/i18n';
import {
  Component,
  createMemo,
  css,
  Loading,
  Redirect,
  Show,
  useLocation,
  useParams,
} from '@config/solidjs';
import { screen } from '@config/style';
import {
  getNearmeArticle,
  NEARME_ARTICLE_LANGUAGES,
  type NearmeArticle,
} from '~nearme/data/article/get';
import { getCityByPath } from '~nearme/data/city/get';
import { NearmeArticleActivities } from '~nearme/pages/NearmeArticleActivities.controller';
import { NearmeDownloadCTA } from '~nearme/view/blocks/NearmeDownloadCTA';

const PLAY_STORE_URL = import.meta.env.VITE_PLAY_STORE_URL as string;

export const NearmeArticlePage: Component = () => {
  const params = useParams<{
    countrySlug: string;
    regionSlug: string;
    citySlug: string;
    articleId: string;
  }>();
  const location = useLocation();

  // `<title-slug>-<id-part1>-<id-part2>` → `<id-part1>-<id-part2>`
  const articleId = () => params.articleId.split('-').slice(-2).join('-');
  const cityPath = () =>
    `/near-me/${params.countrySlug}/${params.regionSlug}/${params.citySlug}`;
  // NearmeStore key of the article's activities
  const articlePath = () =>
    `${params.countrySlug}-${params.regionSlug}-${
      params.citySlug
    }-${articleId()}`;

  // `<title-slug>-<id>`: the slug follows the (translated) question
  const canonicalSegment = (data: NearmeArticle) =>
    `${data.article.url}-${articleId()}`;

  const city = createMemo(() =>
    getCityByPath(params.countrySlug, params.regionSlug, params.citySlug)
  );

  // Async memo: SSR waits for it and serializes the result into the page;
  // hydration adopts it without fetching the files again. `deferStream`
  // holds the first flush so <Title>/<Meta> land in the initial <head>.
  // It re-reads on a language change; `undefined` (no file for the
  // language, or no such article) renders a 404.
  const article = createMemo(
    async () => {
      const ln = language();
      const id = articleId();
      const cityName = city()?.city.name;
      if (!cityName) return;
      return getNearmeArticle(ln, id, cityName);
    },
    { deferStream: true }
  );

  return (
    <nearmearticle
      class={css({
        display: 'block',
        width: '100%',
        boxSizing: 'border-box',
        marginTop: '20px',
        articlewrap: {
          display: 'block',
          maxWidth: '800px',
          margin: '0 auto',
          padding: '40px 1rem',
          [screen.mobile]: { padding: '20px 1rem' },
        },
        articleback: {
          display: 'block',
          marginBottom: '8px',
          a: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#123859',
            fontSize: '15px',
            textDecoration: 'none',
          },
          i: { fontSize: '15px' },
        },
        articlecategory: {
          display: 'inline-block',
          padding: 0,
          marginBottom: '4px',
          color: '#0891b2',
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        },
        articleheader: {
          display: 'block',
          marginBottom: '16px',
          h1: {
            margin: 0,
            color: '#123859',
            fontSize: '28px',
            fontWeight: 700,
            lineHeight: 1.3,
          },
        },
        articlebody: {
          display: 'block',
          color: '#1f2937',
          lineHeight: 1.6,
        },
        articleskeleton: {
          display: 'block',
          height: '320px',
          borderRadius: '12px',
          backgroundColor: '#eef0f4',
        },
        nearmedownload: { marginTop: 0, borderRadius: 0 },
      })}
    >
      <Loading
        on={params.articleId}
        fallback={
          <articlewrap>
            <articleskeleton />
          </articlewrap>
        }
      >
        {/* status codes need the head unsent: `article` defers the stream */}
        <Show when={article()} fallback={<NotFoundErrorScreen />}>
          {(data) => (
            <Show
              when={params.articleId === canonicalSegment(data())}
              fallback={
                // old or mistyped slug: one indexable URL per article
                <Redirect
                  status={301}
                  href={`${cityPath()}/${canonicalSegment(data())}${
                    location.search
                  }`}
                />
              }
            >
              <articlewrap>
                <SeoHead
                  title={data().article.q}
                  description={data().article.m.brief}
                  path={`${cityPath()}/${canonicalSegment(data())}`}
                  languages={NEARME_ARTICLE_LANGUAGES}
                  type='article'
                />
                <articleback>
                  <a href={cityPath()}>
                    <i class='fa fa-arrow-left' aria-hidden='true' />
                    {t('app.goback_cta')}
                  </a>
                </articleback>
                <articlecategory>{data().topic}</articlecategory>
                <articleheader>
                  <h1>{data().article.q}</h1>
                </articleheader>
                <articlebody
                  // first-party CMS HTML from `bun run getqr`
                  // eslint-disable-next-line solid/no-innerhtml
                  innerHTML={data().bodyHtml}
                />
              </articlewrap>
              <Show when={city()}>
                {(found) => (
                  <NearmeArticleActivities
                    articlePath={articlePath()}
                    city={found()}
                    search={data().article.m}
                  />
                )}
              </Show>
            </Show>
          )}
        </Show>
      </Loading>
      <NearmeDownloadCTA
        onDownload={() =>
          window.open(PLAY_STORE_URL, '_blank', 'noopener,noreferrer')
        }
      />
    </nearmearticle>
  );
};
