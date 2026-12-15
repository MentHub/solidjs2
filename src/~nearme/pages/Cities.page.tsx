import { Component, createMemo, createSignal, css } from '@config/solidjs';
import { screen } from '@config/style';
import { CITY_LIST, type CityRow } from '~nearme/data/city/city.list';
import { CitiesBody } from '~nearme/view/blocks/CitiesBody';
import { CitiesHero } from '~nearme/view/blocks/CitiesHero';
import cityIconsPattern from '~nearme/view/media/city-icons-pattern.png';
import cityLandmarks from '~nearme/view/media/city-landmarks.svg';

const CITY_ROWS: CityRow[] = CITY_LIST.flatMap((country) =>
  country.regions.flatMap((province) =>
    province.cities.map((city) => ({
      ...city,
      country: country.name,
      countrySlug: country.slug,
      region: province.name,
      regionSlug: province.slug,
    }))
  )
);

const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export const CitiesPage: Component = () => {
  const [query, setQuery] = createSignal('');

  const groups = createMemo(() => {
    const map = new Map<string, CityRow[]>();
    for (const row of CITY_ROWS) {
      map.set(row.region, [...(map.get(row.region) ?? []), row]);
    }
    return [...map.entries()]
      .map(([province, rows]) => ({
        province,
        cities: [...rows].sort((a, b) => b.population - a.population),
      }))
      .sort((a, b) => b.cities[0].population - a.cities[0].population);
  });

  const searching = () => normalize(query().trim()).length > 0;

  const visible = createMemo(() => {
    const q = normalize(query().trim());
    return groups()
      .map((g) => ({
        ...g,
        cities: q
          ? g.cities.filter((c) =>
              [c.name, c.officialName ?? '', ...(c.communities ?? [])].some(
                (n) => n && normalize(n).includes(q)
              )
            )
          : g.cities,
      }))
      .filter((g) => g.cities.length > 0);
  });

  return (
    <section
      aria-labelledby='cities-title'
      class={css({
        display: 'block',
        width: '100%',
        background: '#f5f5ff',
        backgroundImage: `url(${cityIconsPattern})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '384px auto',
        backgroundPosition: 'center top',
        color: '#334155',
        fontFamily: 'Poppins, sans-serif',
        img: {
          display: 'block',
          width: '100%',
          height: 'auto',
          margin: '32px auto 24px',
          pointerEvents: 'none',
          userSelect: 'none',
        },
        [screen.mobile]: {
          img: { height: '120px', objectFit: 'cover' },
        },
      })}
    >
      <CitiesHero query={query()} onQueryChange={setQuery} />
      <CitiesBody
        groups={visible()}
        total={CITY_ROWS.length}
        query={query()}
        searching={searching()}
      />
      <img src={cityLandmarks} alt='' aria-hidden='true' />
    </section>
  );
};
