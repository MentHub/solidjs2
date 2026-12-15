import { t } from '@config/i18n';
import { Component, For, Show, createSignal, css } from '@config/solidjs';
import { screen } from '@config/style';
import {
  NearmeQrArticle,
  NearmeQrCategory,
} from '~nearme/data/type/nearmeQr.type';
import { CategoryTabs } from './CategoryTabs';
import { NearmeBlogCard } from './NearmeBlogCard';

type NearmeArticleWithTopic = NearmeQrArticle & { topic: string };

export const NearmeArticleList: Component<{
  topics: NearmeQrCategory[];
  path: string;
}> = (props) => {
  const [activeCategory, setActiveCategory] = createSignal('All');

  const categories = () => ['All', ...props.topics.map((topic) => topic.topic)];

  const articles = (): NearmeArticleWithTopic[] => {
    const selected =
      activeCategory() === 'All'
        ? props.topics.flatMap((topic) =>
            topic.qa.map((article) => ({
              ...article,
              topic: topic.topic,
            }))
          )
        : (props.topics.find((topic) => topic.topic === activeCategory())?.qa ??
          []).map((article) => ({
            ...article,
            topic: activeCategory(),
          }));

    return activeCategory() === 'All' ? selected.reverse() : selected;
  };

  return (
    <nearmearticles
      class={css({
        display: 'block',
        '--ink': '#14263d',
        '--ink-soft': '#46566a',
        '--line': '#e4e0d6',

        topicheader: {
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '24px',
          paddingBottom: '12px',
          borderBottom: '1px solid var(--line)',
          h2: {
            margin: 0,
            color: 'var(--ink)',
            fontSize: 'clamp(1.35rem, 2.4vw, 1.75rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          },
          span: {
            flexShrink: 0,
            color: 'var(--ink-soft)',
            fontSize: '14px',
          },
        },

        articlegrid: {
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '16px',
          [screen.minTablet]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '18px',
          },
          [screen.desktop]: {
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '20px',
          },
        },
      })}
    >
      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <Show when={activeCategory() !== 'All'}>
        <topicheader>
          <h2>{activeCategory()}</h2>
          <span>
            {articles().length === 1
              ? t('app.nearme.guide_count')
              : t('app.nearme.guides_count', {
                  n: String(articles().length),
                })}
          </span>
        </topicheader>
      </Show>

      <articlegrid>
        <For each={articles()}>
          {(article) => (
            <NearmeBlogCard
              article={article}
              href={`${props.path}/${article.url}-${article.id}`}
            />
          )}
        </For>
      </articlegrid>
    </nearmearticles>
  );
};
