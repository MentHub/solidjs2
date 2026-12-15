import { appLocales, DEFAULT_LANGUAGE, languagePath } from '@app/locale';
import { language } from '@config/i18n';
import {
  absoluteUrl,
  Component,
  For,
  Head,
  Link,
  Meta,
  Show,
  Title,
} from '@config/solidjs';

/**
 * A page's head tags for search engines and link previews: title,
 * description, canonical URL, one `hreflang` alternate per language
 * (`?l=<ln>`, the default language without it) and Open Graph / Twitter.
 *
 * Render it where the page's data is available. For SSR the data must be
 * read with `ssr: true` (`createHandleApiResource`) or `deferStream` so the
 * tags are in the initial `<head>`.
 */
export const SeoHead: Component<{
  title: string;
  description?: string;
  /** The page's path without a query string (`/near-me/canada/…`). */
  path: string;
  /** Languages the page exists in. Default: every app language. */
  languages?: readonly TLanguageISO[];
  /** Absolute image URL for link previews. */
  image?: string;
  type?: 'website' | 'article';
  /** Keep the page out of search results (private, thin or duplicate pages). */
  noindex?: boolean;
}> = (props) => {
  const href = (ln: TLanguageISO) => absoluteUrl(languagePath(props.path, ln));
  const languages = () => props.languages ?? appLocales;

  return (
    // one group: the alternates coexist, and the group replaces the root's tags
    <Head>
      <Title>{props.title}</Title>
      <Link rel='canonical' href={href(language())} />
      <Show when={languages().length > 1}>
        <For each={languages()}>
          {(ln) => <Link rel='alternate' hreflang={ln} href={href(ln)} />}
        </For>
        <Link
          rel='alternate'
          hreflang='x-default'
          href={href(DEFAULT_LANGUAGE)}
        />
      </Show>
      <Show when={props.description}>
        {(description) => (
          <>
            <Meta name='description' content={description()} />
            <Meta property='og:description' content={description()} />
          </>
        )}
      </Show>
      <Meta property='og:title' content={props.title} />
      <Meta property='og:url' content={href(language())} />
      <Meta property='og:type' content={props.type ?? 'website'} />
      <Meta property='og:locale' content={language()} />
      <Meta
        name='twitter:card'
        content={props.image ? 'summary_large_image' : 'summary'}
      />
      <Show when={props.image}>
        {(image) => <Meta property='og:image' content={image()} />}
      </Show>
      <Show when={props.noindex}>
        <Meta name='robots' content='noindex' />
      </Show>
    </Head>
  );
};
