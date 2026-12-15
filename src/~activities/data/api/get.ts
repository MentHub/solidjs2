import { authdApi, publicApi, routeDef } from '@config/axios';
import {
  TActivityActivityGetActivity,
  TActivityActivityListSavedActivities,
  TActivityPostalCheckPostalCode,
  TActivitySearchActivitySuggestions,
} from '@schema/activity';

export const getActivitySuggestions = () =>
  routeDef<TActivitySearchActivitySuggestions>({
    api: () => publicApi.get('/activity/search'),
  });

export const getActivity = (request: TActivityActivityGetActivity['req']) =>
  routeDef<TActivityActivityGetActivity>({
    api: () => publicApi.get(`/activity/activity/${request.params.activityId}`),
  });

export const getSavedActivities = () =>
  routeDef<TActivityActivityListSavedActivities>({
    api: () => authdApi.get('/activity/activity/saved'),
  });

export const checkPostalCode = (
  request: TActivityPostalCheckPostalCode['req']
) =>
  routeDef<TActivityPostalCheckPostalCode>({
    api: () =>
      publicApi.get(
        `/activity/postal-code/${request.params.countryId}/${request.params.postalCode}`
      ),
  });
