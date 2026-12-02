import { array, number, object, string, z } from '@schema/zod';

export const ZActivitySearchFilter = object({
  fixed: object({
    lat: number,
    lon: number,
    country: string,
    postal_code: string,
    distance: number,
    age: string,
  }).partial(),
  filters: object({
    query: string,
    start_date: string,
    end_date: string,
    category_ids: array(string),
    activity_type: array(string),
    min_price: number,
    max_price: number,
  }).partial(),
});
export type TActivitySearchFilter = z.infer<typeof ZActivitySearchFilter>;
