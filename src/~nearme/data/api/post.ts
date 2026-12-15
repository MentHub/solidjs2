import { publicApi, routeDef } from '@config/axios';
import { TActivitySearchActivitySearch } from '@schema/activity';

export const nearmeActivitySearch = (
  request: TActivitySearchActivitySearch['req']
) =>
  routeDef<TActivitySearchActivitySearch>({
    api: () => publicApi.post('/activity/search', request.body),
  });
