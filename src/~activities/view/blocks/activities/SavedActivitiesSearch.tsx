import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';

export const SavedActivitiesSearch: Component<{
  value: string;
  onInput: (value: string) => void;
}> = (props) => {
  return (
    <savedsearch
      class={css({
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        width: '100%',
        minHeight: '44px',
        paddingLeft: '18px',
        paddingRight: '18px',
        boxSizing: 'border-box',
        backgroundColor: '#fff',
        border: '1px solid #e3e7ee',
        borderRadius: '999px',
        '&:focus-within': {
          borderColor: '#14213d',
        },
        searchicon: {
          flex: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          fontSize: '14px',
          color: '#8a92a3',
        },
        input: {
          flex: '1',
          width: '100%',
          minWidth: 0,
          height: '42px',
          border: 'none',
          outline: 'none',
          backgroundColor: 'transparent',
          fontSize: '14px',
          color: '#14213d',
          appearance: 'none',
          '&::-webkit-search-cancel-button': { appearance: 'none' },
          '::placeholder': { color: '#8a92a3' },
        },
      })}
    >
      <searchicon>
        <i class='fa fa-search' aria-hidden='true' />
      </searchicon>

      <input
        type='search'
        aria-label={t('activities.search.placeholder')}
        placeholder={t('activities.search.placeholder')}
        value={props.value}
        onInput={(e) => props.onInput(e.currentTarget.value)}
      />
    </savedsearch>
  );
};
