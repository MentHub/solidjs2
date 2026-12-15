import { authdApi, routeDef } from '@config/axios';
import { TActivityActivityUnsaveActivity } from '@schema/activity';

export const unSaveActivity = (
  request: TActivityActivityUnsaveActivity['req']
) =>
  routeDef<TActivityActivityUnsaveActivity>({
    api: () =>
      authdApi.delete(`/activity/activity/${request.params.activityId}/save`),
  });
