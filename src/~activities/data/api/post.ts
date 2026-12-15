import { authdApi, publicApi, routeDef } from '@config/axios';
import {
  TActivityActivitySaveActivity,
  TActivitySearchActivitySearch,
} from '@schema/activity';

export const activitySearch = (request: TActivitySearchActivitySearch['req']) =>
  routeDef<TActivitySearchActivitySearch>({
    api: () => publicApi.post('/activity/search', request.body),
  });

export const saveActivity = (request: TActivityActivitySaveActivity['req']) =>
  routeDef<TActivityActivitySaveActivity>({
    api: () =>
      authdApi.post(`/activity/activity/${request.params.activityId}/save`),
  });
