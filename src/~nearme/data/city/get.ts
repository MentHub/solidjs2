import { CITY_LIST, City, Country, Region } from '~nearme/data/city/city.list';

export type CityMatch = { country: Country; region: Region; city: City };

export const getCityByPath = (
  countrySlug: string,
  regionSlug: string,
  citySlug: string
): CityMatch | undefined => {
  const country = CITY_LIST.find((c) => c.slug === countrySlug);
  const region = country?.regions.find((r) => r.slug === regionSlug);
  const city = region?.cities.find((c) => c.slug === citySlug);
  return country && region && city ? { country, region, city } : undefined;
};
