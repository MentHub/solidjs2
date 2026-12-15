import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';

export const ResultCount: Component<{
  count: number;
  align?: 'left' | 'right';
}> = (props) => {
  return (
    <resultcount
      class={css({
        display: 'inline-flex',
        alignItems: 'center',
        alignSelf: 'flex-end',
        flex: 'none',
        marginLeft: props.align === 'left' ? '0' : 'auto',
        height: '36px',
        paddingLeft: '12px',
        paddingRight: '12px',
        boxSizing: 'border-box',
        backgroundColor: '#eef2f8',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: 700,
        color: '#5b6578',
        whiteSpace: 'nowrap',
      })}
    >
      {t('activities.filters.results', { n: String(props.count) })}
    </resultcount>
  );
};
