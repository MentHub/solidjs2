import { t } from '@config/i18n';
import { Component, For, css } from '@config/solidjs';
import { type CityRow } from '~nearme/data/city/city.list';

export const CityGroup: Component<{
  province: string;
  cities: CityRow[];
  searching: boolean;
}> = (props) => {
  return (
    <citygroup
      class={css({
        display: 'block',
        marginBottom: '36px',
      })}
    >
      <citygrouphead
        class={css({
          display: 'flex',
          alignItems: 'baseline',
          gap: '12px',
          paddingBottom: '10px',
          marginBottom: '16px',
          borderBottom: '1px solid #c5cbfa',
          h4: {
            minWidth: 0,
            margin: 0,
            fontSize: '18px',
            fontWeight: 700,
            color: '#0f3d7a',
            overflowWrap: 'anywhere',
          },
          span: {
            display: 'inline-flex',
            alignItems: 'center',
            padding: '4px 10px',
            borderRadius: '999px',
            background: '#eeefff',
            fontSize: '12px',
            fontWeight: 600,
            color: '#5555d4',
          },
        })}
      >
        <h4>{props.province}</h4>
        <span>
          {props.cities.length}{' '}
          {props.cities.length === 1
            ? t('app.cities.city')
            : t('app.cities.cities')}
        </span>
      </citygrouphead>

      <ul
        class={css({
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          justifyContent: 'flex-start',
          margin: 0,
          padding: 0,
          listStyle: 'none',
          li: { flex: '0 0 auto', maxWidth: '100%' },
          a: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '34px',
            padding: '6px 12px',
            boxSizing: 'border-box',
            color: 'inherit',
            textDecoration: 'none',
            background: '#fff',
            border: '1px solid #e6e9ff',
            borderRadius: '10px',
            transition: 'background 0.15s, border-color 0.15s, transform 0.15s',
            '&:hover': {
              background: '#fafaff',
              borderColor: '#5555d4',
              transform: 'translateY(-1px)',
            },
            '&:focus-visible': {
              outline: '3px solid #5555d4',
              outlineOffset: '3px',
              borderRadius: '10px',
            },
            tilename: {
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: '#2b2a4c',
              textAlign: 'center',
              whiteSpace: 'nowrap',
            },
          },
        })}
      >
        <For each={props.cities}>
          {(c) => (
            <li>
              <a href={`/near-me/${c.countrySlug}/${c.regionSlug}/${c.slug}`}>
                <tilename>{c.name}</tilename>
              </a>
            </li>
          )}
        </For>
      </ul>
    </citygroup>
  );
};
