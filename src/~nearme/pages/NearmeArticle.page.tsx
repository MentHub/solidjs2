import { language, t } from '@config/i18n';
import {
  Component,
  createMemo,
  css,
  Loading,
  Meta,
  Show,
  Title,
  useParams,
} from '@config/solidjs';
import { screen } from '@config/style';
import { getNearmeArticle } from '~nearme/data/article/get';
import { getCityByPath } from '~nearme/data/city/get';

export const NearmeArticlePage: Component = () => {
  const params = useParams<{
    countrySlug: string;
    regionSlug: string;
    citySlug: string;
    articleId: string;
  }>();

  // `<title-slug>-<id-part1>-<id-part2>` → `<id-part1>-<id-part2>`
  const articleId = () => params.articleId.split('-').slice(-2).join('-');
  const cityPath = () =>
    `/near-me/${params.countrySlug}/${params.regionSlug}/${params.citySlug}`;

  const city = createMemo(() =>
    getCityByPath(params.countrySlug, params.regionSlug, params.citySlug)
  );

  // Async memo: SSR waits for it and serializes the result into the page;
  // hydration adopts it without fetching the files again. `deferStream`
  // holds the first flush so <Title>/<Meta> land in the initial <head>.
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
        articlenotfound: {
          display: 'block',
          textAlign: 'center',
        },
      })}
    >
      <articlewrap>
        <Loading on={params.articleId} fallback={<articleskeleton />}>
          <Show
            when={article()}
            fallback={
              <articlenotfound>{t('app.error.not_found')}</articlenotfound>
            }
          >
            {(data) => (
              <>
                <Title>{data().article.q}</Title>
                <Meta name='description' content={data().article.m.brief} />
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
              </>
            )}
          </Show>
        </Loading>
      </articlewrap>
    </nearmearticle>
  );
};
