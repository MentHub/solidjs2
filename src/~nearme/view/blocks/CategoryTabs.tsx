import { Component, For, css } from '@config/solidjs';

type CategoryTabsProps = {
  categories: () => string[];
  activeCategory: () => string;
  setActiveCategory: (category: string) => void;
};

export const CategoryTabs: Component<CategoryTabsProps> = (props) => (
  <categorytabs
    aria-label='Filter articles by topic'
    class={css({
      display: 'flex',
      gap: '0.5rem',
      marginBottom: '2rem',
      overflowX: 'auto',
      paddingBottom: '0.5rem',
      button: {
        flex: 'none',
        padding: '8px 16px',
        borderRadius: '20px',
        border: 'none',
        fontSize: '14px',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        transition: 'all 0.2s',
        '&:hover': { background: '#e0e0e0' },
        '&:focus-visible': {
          outline: '3px solid #2f5bd9',
          outlineOffset: '3px',
        },
      },
    })}
  >
    <For each={props.categories()}>
      {(category) => (
        <button
          type='button'
          aria-pressed={(props.activeCategory() === category) ? 'true' : 'false'}
          style={{
            'font-weight': props.activeCategory() === category ? '600' : '400',
            background:
              props.activeCategory() === category ? '#123859' : '#f0f0f0',
            color: props.activeCategory() === category ? '#fff' : '#666',
          }}
          onClick={() => props.setActiveCategory(category)}
        >
          {category}
        </button>
      )}
    </For>
  </categorytabs>
);
