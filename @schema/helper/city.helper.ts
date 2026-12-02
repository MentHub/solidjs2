import { ft, string, z } from '@schema/zod';
import { ZIsoCountryHelper } from './iso-country.helper';

export const ZCityHelper = string.min(2, ft('schema.city_min_2char'));

export const ZCityCountryHelper = z.tuple([ZCityHelper, ZIsoCountryHelper]);
