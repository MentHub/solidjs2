import { t } from '@config/i18n';
import { Component, For, Show, css } from '@config/solidjs';
import { screen } from '@config/style';
import { type CityRow } from '~nearme/data/city/city.list';
import { CityGroup } from './CityGroup';

type CityGroupData = { province: string; cities: CityRow[] };

export const CitiesBody: Component<{
  groups: CityGroupData[];
  total: number;
  query: string;
  searching: boolean;
}> = (props) => {
  return (
    <citiesbody
      class={css({
        display: 'block',
        width: '100%',
        maxWidth: '1320px',
        margin: '0 auto',
        padding: '0 32px 48px',
        boxSizing: 'border-box',
        h3: {
          margin: 0,
          marginBottom: '4px',
          fontSize: '24px',
          fontWeight: 700,
          color: '#123859',
          span: {
            display: 'block',
            overflowWrap: 'anywhere',
          },
        },
        citiessub: {
          display: 'block',
          margin: '6px 0 32px',
          fontSize: '15px',
          color: '#475569',
        },
        citiesempty: {
          display: 'block',
          padding: '24px 0',
          margin: 0,
          color: '#475569',
        },
        [screen.mobile]: {
          padding: '0 18px 28px',
        },
      })}
    >
      <h3>
        <span>{t('app.cities.explore_title')}</span>
      </h3>
      <citiessub>
        {t('app.cities.summary', { count: String(props.total) })}
      </citiessub>

      <Show when={props.groups.length === 0}>
        <citiesempty>
          {t('app.cities.no_results', { query: props.query })}
        </citiesempty>
      </Show>

      <For each={props.groups}>
        {(group) => (
          <CityGroup
            province={group.province}
            cities={group.cities}
            searching={props.searching}
          />
        )}
      </For>
    </citiesbody>
  );
};
